#!/usr/bin/env node
// Surgically extracts the public API surface of every installed @fluentui-copilot/*
// package from its bundled `.d.ts` file (no TypeScript parser — line/brace scanning
// only) and writes a single categorized catalog to docs/fluentui-copilot-exports.json.
// Re-run after bumping @fluentui-copilot/* versions to refresh the catalog.
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const scopeDir = join(repoRoot, 'node_modules', '@fluentui-copilot');
const outputPath = join(repoRoot, 'docs', 'fluentui-copilot-exports.json');

const DECLARE_RE =
  /^export declare (const|function|class|type|interface|enum|namespace)\s+([A-Za-z0-9_$]+)/;
const REEXPORT_LINE_RE = /^export\s*\{([^}]*)\}\s*;?\s*$/;

function findEntryFile(pkgDir) {
  for (const candidate of ['dist/index.d.ts', 'lib/index.d.ts', 'index.d.ts']) {
    const full = join(pkgDir, candidate);
    if (existsSync(full)) return full;
  }
  return null;
}

function readPackageVersion(pkgDir) {
  const pkgJsonPath = join(pkgDir, 'package.json');
  if (!existsSync(pkgJsonPath)) return null;
  try {
    return JSON.parse(readFileSync(pkgJsonPath, 'utf8')).version ?? null;
  } catch {
    return null;
  }
}

// Depth across (), {}, <>, [] — used to find the top-level terminating `;` of a
// declaration that may itself contain nested braces/generics spanning many lines.
function depthDelta(line) {
  // Strip arrow-function tokens first: the `>` in `=>` is not a closing angle
  // bracket and would otherwise be miscounted as one, truncating capture of any
  // multi-line object type that has a callback-typed field before its real end.
  const sanitized = line.replace(/=>/g, '  ');
  let delta = 0;
  for (const ch of sanitized) {
    if (ch === '(' || ch === '{' || ch === '<' || ch === '[') delta += 1;
    else if (ch === ')' || ch === '}' || ch === '>' || ch === ']') delta -= 1;
  }
  return delta;
}

function precedingDoc(lines, startIndex) {
  let end = startIndex - 1;
  while (end >= 0 && lines[end].trim() === '') end -= 1;
  if (end < 0 || !lines[end].trim().endsWith('*/')) return null;
  let start = end;
  while (start >= 0 && !lines[start].trim().startsWith('/**')) start -= 1;
  if (start < 0) return null;
  return lines
    .slice(start, end + 1)
    .join('\n')
    .trim();
}

// Like precedingDoc, but also records the raw doc text into `usedDocs` so a later
// full-file scan can tell which /** ... */ blocks were already surfaced on an export
// or field, versus ones attached to something this extractor doesn't otherwise walk
// (a non-exported helper type, a union-member field, an overload branch, ...).
function capturePrecedingDoc(lines, startIndex, usedDocs) {
  const doc = precedingDoc(lines, startIndex);
  if (doc) usedDocs.add(doc);
  return doc;
}

// Finds every /** ... */ block in the raw file text, regardless of what (if anything)
// it documents, so nothing written as a comment gets silently dropped.
function extractAllDocBlocks(text) {
  const blocks = [];
  const re = /\/\*\*[\s\S]*?\*\//g;
  let match;
  while ((match = re.exec(text)) !== null) {
    const doc = match[0];
    const line = text.slice(0, match.index).split('\n').length;
    const after = text.slice(re.lastIndex).split('\n');
    let context = '';
    for (const candidate of after) {
      const trimmed = candidate.trim();
      if (trimmed) {
        context = trimmed.replace(/\{$/, '').trim();
        break;
      }
    }
    blocks.push({ line, doc, context });
  }
  return blocks;
}

// Splits a /** ... */ block into its free-text description plus recognized @tags
// (@default, @deprecated). Other tags (@param, @returns, etc.) are dropped from the
// description since they describe nested callback signatures, not the member itself.
function parseDoc(doc) {
  if (!doc) return {};
  const body = doc
    .replace(/^\/\*\*/, '')
    .replace(/\*\/$/, '')
    .split('\n')
    .map((line) => line.replace(/^\s*\*\s?/, ''));

  const descriptionLines = [];
  const result = {};
  for (const raw of body) {
    const line = raw.trim();
    const tagMatch = line.match(/^@(\w+)\s*(.*)$/);
    if (!tagMatch) {
      if (line) descriptionLines.push(line);
      continue;
    }
    const [, tag, rest] = tagMatch;
    if (tag === 'default' && rest) result.default = rest.trim();
    else if (tag === 'deprecated') result.deprecated = rest.trim() || true;
  }
  if (descriptionLines.length) result.description = descriptionLines.join(' ').trim();
  return result;
}

// Finds every top-level `{ ... }` object-literal body inside a signature (there can be
// more than one in an intersection type like `A & B & { ... }`).
function extractObjectBlocks(text) {
  const blocks = [];
  let depth = 0;
  let start = -1;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '{') {
      if (depth === 0) start = i + 1;
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0 && start !== -1) {
        blocks.push(text.slice(start, i));
        start = -1;
      }
    }
  }
  return blocks;
}

const FIELD_RE =
  /^\s*(?:readonly\s+)?(?:'([^']+)'|"([^"]+)"|([A-Za-z_$][A-Za-z0-9_$]*))(\?)?\s*:\s*(.+)$/;

// Surgically pulls member fields (name, optional flag, type, doc) out of an object
// type-literal body — e.g. the props/slots/state shape of a component, or a class's
// declared properties. Method signatures (`foo(): X;`) don't match FIELD_RE and are
// skipped; this only targets `name: Type;` / `name?: Type;` members.
function extractFields(blockText, usedDocs) {
  const lines = blockText.split('\n');
  const fields = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    const trimmed = line.trim();
    if (
      !trimmed ||
      trimmed.startsWith('*') ||
      trimmed.startsWith('/**') ||
      trimmed.startsWith('//')
    ) {
      continue;
    }

    const match = line.match(FIELD_RE);
    if (!match) continue;

    const name = match[1] || match[2] || match[3];
    const optional = Boolean(match[4]);
    let depth = depthDelta(match[5]);
    const typeParts = [match[5]];
    let j = i;
    while (depth > 0 && j + 1 < lines.length) {
      j += 1;
      typeParts.push(lines[j]);
      depth += depthDelta(lines[j]);
    }
    const type = typeParts.join(' ').replace(/\s+/g, ' ').trim().replace(/;$/, '').trim();
    const parsed = parseDoc(capturePrecedingDoc(lines, i, usedDocs));

    fields.push({
      name,
      optional,
      type,
      ...(parsed.description ? { description: parsed.description } : {}),
      ...(parsed.default ? { default: parsed.default } : {}),
      ...(parsed.deprecated ? { deprecated: parsed.deprecated } : {}),
    });

    i = j;
  }

  return fields;
}

function classify(name, keyword, signature, pkgName) {
  if (pkgName === 'tokens' || pkgName === 'react-copilot-theme') return 'token';
  if (/Theme|Token/.test(name)) return 'token';
  if (name.startsWith('use')) return 'hook';
  if (/Plugin/.test(name)) return 'plugin';
  if (name.endsWith('Props')) return 'props';
  if (name.endsWith('Slots')) return 'slots';
  if (name.endsWith('State')) return 'state';
  if (name.endsWith('ClassNames') || /SlotClassNames/.test(signature)) return 'style';
  if (
    keyword === 'const' &&
    /ForwardRefComponent|ForwardRefExoticComponent/.test(signature) &&
    /^[A-Z]/.test(name)
  ) {
    return 'component';
  }
  if (keyword === 'function' && /JSXElement|null\)/.test(signature) && /^[A-Z]/.test(name)) {
    return 'component';
  }
  if (keyword === 'type' || keyword === 'interface' || keyword === 'enum') return 'type';
  if (keyword === 'function') return 'function';
  if (keyword === 'class') return 'class';
  return 'other';
}

function extractExports(filePath, pkgName) {
  const text = readFileSync(filePath, 'utf8');
  const lines = text.split('\n');
  const exports = [];
  const reExportNames = [];
  const usedDocs = new Set();

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];

    const reExportMatch = line.match(REEXPORT_LINE_RE);
    if (reExportMatch) {
      for (const part of reExportMatch[1].split(',')) {
        const trimmed = part.trim();
        if (trimmed) reExportNames.push(trimmed.split(/\s+as\s+/)[0].trim());
      }
      continue;
    }

    const match = line.match(DECLARE_RE);
    if (!match) continue;

    const [, keyword, name] = match;
    let depth = depthDelta(line);
    const sigLines = [line];
    let j = i;
    while (depth > 0 && j + 1 < lines.length) {
      j += 1;
      sigLines.push(lines[j]);
      depth += depthDelta(lines[j]);
    }
    const signature = sigLines.join('\n').trim();
    const doc = capturePrecedingDoc(lines, i, usedDocs);
    const parsedDoc = parseDoc(doc);

    const fieldsByName = new Map();
    for (const block of extractObjectBlocks(signature)) {
      for (const field of extractFields(block, usedDocs)) fieldsByName.set(field.name, field);
    }
    const fields = [...fieldsByName.values()];

    exports.push({
      name,
      kind: classify(name, keyword, signature, pkgName),
      signature,
      ...(doc ? { doc } : {}),
      ...(parsedDoc.deprecated ? { deprecated: parsedDoc.deprecated } : {}),
      ...(fields.length ? { fields } : {}),
    });

    i = j;
  }

  // Anything documented with a /** ... */ block that wasn't consumed above — JSDoc on
  // a non-exported helper type, an overload branch, a union-member field, etc. Surfaced
  // separately so no comment text in the file goes uncaptured.
  const additionalDocs = extractAllDocBlocks(text)
    .filter((block) => !usedDocs.has(block.doc))
    .map((block) => {
      const parsed = parseDoc(block.doc);
      return {
        line: block.line,
        context: block.context,
        ...(parsed.description ? { description: parsed.description } : {}),
        ...(parsed.default ? { default: parsed.default } : {}),
        ...(parsed.deprecated ? { deprecated: parsed.deprecated } : {}),
      };
    })
    .filter((entry) => entry.description || entry.default || entry.deprecated);

  return { exports, reExportNames, additionalDocs };
}

function main() {
  if (!existsSync(scopeDir)) {
    console.error(`No @fluentui-copilot packages found at ${scopeDir}`);
    process.exit(1);
  }

  const pkgNames = readdirSync(scopeDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  const catalog = {};
  const nameToPackage = new Map(); // exported symbol name -> "@fluentui-copilot/<pkg>"
  const barrels = [];
  const kindTotals = {};

  for (const pkgName of pkgNames) {
    const pkgDir = join(scopeDir, pkgName);
    if (!statSync(pkgDir).isDirectory()) continue;

    const entryFile = findEntryFile(pkgDir);
    const fullName = `@fluentui-copilot/${pkgName}`;
    if (!entryFile) {
      console.warn(`  skip ${fullName}: no .d.ts entry file found`);
      continue;
    }

    const { exports, reExportNames, additionalDocs } = extractExports(entryFile, pkgName);
    const sourcePath = `node_modules/@fluentui-copilot/${pkgName}/${entryFile.slice(pkgDir.length + 1)}`;

    if (exports.length === 0 && reExportNames.length > 0) {
      // Pure barrel package (e.g. react-copilot): resolve later once every other
      // package's declarations are known.
      barrels.push({ fullName, pkgName, sourcePath, reExportNames });
      continue;
    }

    for (const exp of exports) {
      nameToPackage.set(exp.name, fullName);
      kindTotals[exp.kind] = (kindTotals[exp.kind] ?? 0) + 1;
    }

    catalog[fullName] = {
      version: readPackageVersion(pkgDir),
      sourcePath,
      exports,
      ...(additionalDocs.length ? { additionalDocs } : {}),
    };
  }

  for (const { fullName, sourcePath, reExportNames } of barrels) {
    const reExportsFrom = {};
    for (const name of reExportNames) {
      reExportsFrom[name] = nameToPackage.get(name) ?? null;
    }
    catalog[fullName] = {
      version: readPackageVersion(join(scopeDir, fullName.split('/')[1])),
      sourcePath,
      reExportsFrom,
    };
  }

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(
    outputPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        packages: catalog,
      },
      null,
      2,
    ) + '\n',
  );

  const totalExports = Object.values(kindTotals).reduce((sum, n) => sum + n, 0);
  const totalAdditionalDocs = Object.values(catalog).reduce(
    (sum, pkg) => sum + (pkg.additionalDocs?.length ?? 0),
    0,
  );
  console.log(
    `Extracted ${Object.keys(catalog).length} packages, ${totalExports} declared exports, ${totalAdditionalDocs} additional documented internals.`,
  );
  console.log('By kind:', kindTotals);
  console.log(`Wrote ${outputPath}`);
}

main();
