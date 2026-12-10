#!/usr/bin/env node
// Renders docs/fluentui-copilot-exports.json (produced by
// extract-fluentui-copilot-exports.mjs) into docs/fluentui-copilot-exports/ — one
// Markdown file per package, each with a table of its exports (kind, signature,
// description, deprecation notice) plus a field-detail table for every Props/Slots/
// State/class export, listing each member's name, type, optionality, default and
// description. docs/fluentui-copilot-exports/README.md indexes all of them.
import { existsSync, readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const inputPath = join(repoRoot, 'docs', 'fluentui-copilot-exports.json');
const outputDir = join(repoRoot, 'docs', 'fluentui-copilot-exports');

const KIND_LABEL = {
  component: 'React component',
  hook: 'React hook',
  plugin: 'Plugin',
  props: 'Props type',
  slots: 'Slots type',
  state: 'State type',
  style: 'Style / class names',
  token: 'Design token / theme',
  type: 'Type',
  function: 'Function',
  class: 'Class',
  other: 'Export',
};

function escapeCell(text) {
  return text.replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim();
}

function code(text) {
  return `\`${text}\``;
}

function baseName(name) {
  return name.replace(/(Props|Slots|State|ClassNames)$/, '') || name;
}

function fileNameFor(pkgName) {
  return `${pkgName.replace('@fluentui-copilot/', '')}.md`;
}

// Strips /** ... */ / leading `*` markers, drops @tag lines, collapses to one line.
function descriptionFromDoc(doc) {
  const body = doc
    .replace(/^\/\*\*/, '')
    .replace(/\*\/$/, '')
    .split('\n')
    .map((line) => line.replace(/^\s*\*\s?/, ''))
    .filter((line) => !line.trim().startsWith('@'))
    .join(' ')
    .trim();
  return body || null;
}

function fallbackDescription(exp, pkgLabel) {
  const label = KIND_LABEL[exp.kind] ?? 'Export';
  switch (exp.kind) {
    case 'component':
    case 'hook':
    case 'class':
      return `${label} exported by ${pkgLabel}.`;
    case 'plugin':
      return `${label} for composing with ${pkgLabel} inputs/editors.`;
    case 'props':
      return `${label} for the ${code(baseName(exp.name))} component.`;
    case 'slots':
      return `${label} describing the slots of ${code(baseName(exp.name))}.`;
    case 'state':
      return `${label} for the internal state of ${code(baseName(exp.name))}.`;
    case 'style':
      return `${label} for ${code(baseName(exp.name))}.`;
    case 'token':
      return `${label} value used by ${pkgLabel}.`;
    case 'function':
      return `${label} utility exported by ${pkgLabel}.`;
    default:
      return `${label} from ${pkgLabel}.`;
  }
}

function describe(exp, pkgLabel) {
  const fromDoc = exp.doc ? descriptionFromDoc(exp.doc) : null;
  let text = fromDoc || fallbackDescription(exp, pkgLabel);
  if (exp.deprecated) {
    const reason = typeof exp.deprecated === 'string' ? exp.deprecated : '';
    text = `**Deprecated${reason ? ` — ${reason}` : ''}.** ${text}`;
  }
  return escapeCell(text);
}

// Condenses a (possibly multi-line) .d.ts signature into a single readable line for
// the table's Signature column, since full object-literal bodies are shown separately
// in the field-detail table instead of inline.
function signaturePreview(signature, hasFields) {
  const oneLine = signature
    .replace(/\/\*\*[\s\S]*?\*\//g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const braceIndex = oneLine.indexOf('{');
  let preview = oneLine;
  if (hasFields && braceIndex !== -1) {
    preview = `${oneLine.slice(0, braceIndex).trim()} { … }`;
  }

  const maxLength = 160;
  if (preview.length > maxLength) preview = `${preview.slice(0, maxLength - 1)}…`;
  return escapeCell(preview).replace(/`/g, "'");
}

function renderFieldsTable(exp) {
  const lines = [
    `#### ${code(exp.name)} fields`,
    '',
    '| Field | Type | Optional | Default | Description |',
    '| --- | --- | --- | --- | --- |',
  ];
  for (const field of exp.fields) {
    const desc = field.deprecated
      ? `**Deprecated${typeof field.deprecated === 'string' ? ` — ${field.deprecated}` : ''}.** ${field.description ?? ''}`
      : (field.description ?? '');
    lines.push(
      `| ${code(field.name)} | ${escapeCell(field.type).replace(/`/g, "'")} | ${field.optional ? 'Yes' : 'No'} | ${field.default ? code(field.default) : ''} | ${escapeCell(desc)} |`,
    );
  }
  lines.push('');
  return lines.join('\n');
}

function renderPackage(pkgName, pkg) {
  const version = pkg.version ? ` ${code(`v${pkg.version}`)}` : '';
  const lines = [
    `# ${pkgName}${version}`,
    '',
    '[← Back to index](./README.md)',
    '',
    `Source: ${code(pkg.sourcePath)}`,
    '',
  ];

  if (pkg.exports) {
    lines.push('| Export | Kind | Description | Signature |', '| --- | --- | --- | --- |');
    for (const exp of pkg.exports) {
      lines.push(
        `| ${code(exp.name)} | ${KIND_LABEL[exp.kind] ?? exp.kind} | ${describe(exp, pkgName)} | ${code(signaturePreview(exp.signature, Boolean(exp.fields?.length)))} |`,
      );
    }

    const withFields = pkg.exports.filter((exp) => exp.fields?.length);
    if (withFields.length) {
      lines.push('', '## Field details', '');
      for (const exp of withFields) {
        lines.push(renderFieldsTable(exp));
      }
    }

    if (pkg.additionalDocs?.length) {
      lines.push(
        '',
        '## Additional documented internals',
        '',
        "_JSDoc comments found in the file that aren't attached to an exported member above — " +
          'non-exported helper types, union-member fields, overload branches, etc._',
        '',
        '| Line | Declares | Description |',
        '| --- | --- | --- |',
      );
      for (const entry of pkg.additionalDocs) {
        const desc = entry.deprecated
          ? `**Deprecated${typeof entry.deprecated === 'string' ? ` — ${entry.deprecated}` : ''}.** ${entry.description ?? ''}`
          : (entry.description ?? '');
        const defaultSuffix = entry.default ? ` (default: ${code(entry.default)})` : '';
        lines.push(
          `| ${entry.line} | ${code(escapeCell(entry.context).replace(/`/g, "'"))} | ${escapeCell(desc + defaultSuffix)} |`,
        );
      }
      lines.push('');
    }
  } else if (pkg.reExportsFrom) {
    lines.push(
      '_Barrel package — re-exports symbols declared in other `@fluentui-copilot/*` packages (or in dependencies such as `lexical` outside this scope)._',
      '',
      '| Export | Re-exported from |',
      '| --- | --- |',
    );
    for (const [name, source] of Object.entries(pkg.reExportsFrom)) {
      lines.push(
        `| ${code(name)} | ${source ? code(source) : '_external (outside @fluentui-copilot)_'} |`,
      );
    }
  }

  lines.push('');
  return lines.join('\n').trimEnd() + '\n';
}

function renderIndex(generatedAt, pkgNames, packages) {
  const lines = [
    '# @fluentui-copilot/* export reference',
    '',
    `Generated from \`docs/fluentui-copilot-exports.json\` (extracted ${generatedAt}). Regenerate with:`,
    '',
    '```sh',
    'npm run extract:copilot-exports',
    'npm run render:copilot-exports-md',
    '```',
    '',
    '| Package | Version | Exports | Fields documented |',
    '| --- | --- | --- | --- |',
  ];

  for (const pkgName of pkgNames) {
    const pkg = packages[pkgName];
    const exportCount = pkg.exports ? pkg.exports.length : Object.keys(pkg.reExportsFrom).length;
    const fieldCount = pkg.exports
      ? pkg.exports.reduce((sum, exp) => sum + (exp.fields?.length ?? 0), 0)
      : 0;
    const version = pkg.version ? `v${pkg.version}` : '—';
    lines.push(
      `| [${pkgName}](./${fileNameFor(pkgName)}) | ${version} | ${exportCount} | ${fieldCount || '—'} |`,
    );
  }

  lines.push('');
  return lines.join('\n');
}

function main() {
  if (!existsSync(inputPath)) {
    console.error(`Missing ${inputPath} — run "npm run extract:copilot-exports" first.`);
    process.exit(1);
  }

  const { generatedAt, packages } = JSON.parse(readFileSync(inputPath, 'utf8'));
  const pkgNames = Object.keys(packages).sort();

  if (existsSync(outputDir)) {
    for (const entry of readdirSync(outputDir)) {
      if (entry.endsWith('.md')) rmSync(join(outputDir, entry));
    }
  }
  mkdirSync(outputDir, { recursive: true });

  for (const pkgName of pkgNames) {
    writeFileSync(join(outputDir, fileNameFor(pkgName)), renderPackage(pkgName, packages[pkgName]));
  }
  writeFileSync(join(outputDir, 'README.md'), renderIndex(generatedAt, pkgNames, packages));

  console.log(`Wrote ${pkgNames.length} package files + README.md to ${outputDir}`);
}

main();
