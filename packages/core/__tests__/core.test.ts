import { buildItemTree, readDatasetItems, InputEventChannel } from '../index';
import { mockDataset } from '../testing';

describe('readDatasetItems', () => {
  it('falls back to the record id and text defaults', () => {
    const items = readDatasetItems(
      mockDataset([{ id: 'r1' }, { id: 'r2', ItemKey: 'k', ItemText: 'T', ItemDisabled: true }]),
    );
    expect(items[0]).toMatchObject({ key: 'r1', text: 'r1', disabled: false, itemType: 'item' });
    expect(items[1]).toMatchObject({ key: 'k', text: 'T', disabled: true });
  });
});

describe('buildItemTree', () => {
  it('nests by ParentKey and demotes orphans and cycles to roots', () => {
    const mk = (key: string, parentKey?: string) => ({
      key,
      text: key,
      parentKey,
      disabled: false,
      itemType: 'item',
      checked: false,
    });
    const tree = buildItemTree([
      mk('a'),
      mk('b', 'a'),
      mk('c', 'missing'),
      mk('x', 'y'),
      mk('y', 'x'),
    ]);
    expect(tree.map((n) => n.item.key)).toEqual(['a', 'c', 'x', 'y']);
    expect(tree[0].children.map((n) => n.item.key)).toEqual(['b']);
  });
});

describe('InputEventChannel', () => {
  it('parses prefix/arg and dedups repeated values', () => {
    const open = jest.fn();
    const ch = new InputEventChannel({ Open: open });
    expect(ch.process('Open:abc')).toBe(true);
    expect(ch.process('Open:abc')).toBe(false);
    expect(ch.process('Unknown')).toBe(false);
    ch.process('Open');
    expect(open.mock.calls).toEqual([['abc'], ['']]);
  });
});

import { evalCondition, parseFormDef, pruneHidden, validateForm, visibleFields } from '../forms';

describe('forms engine', () => {
  const def = parseFormDef(
    JSON.stringify({
      sections: [
        {
          fields: [
            { key: 'status', type: 'dropdown', options: ['ok', 'defect'], required: true },
            { key: 'defect', type: 'textarea', label: 'Defect', requiredWhen: { field: 'status', op: 'eq', value: 'defect' }, visibleWhen: { field: 'status', value: 'defect' } },
            { key: 'readings', type: 'number', min: 0, max: 10 },
            { key: 'status', type: 'text' },
          ],
        },
      ],
    }),
  );

  it('drops duplicate keys and tolerates bad JSON', () => {
    expect(def.sections[0].fields.map((f) => f.key)).toEqual(['status', 'defect', 'readings']);
    expect(parseFormDef('{nope').sections).toEqual([]);
    expect(parseFormDef('[{"key":"a"}]').sections[0].fields).toHaveLength(1);
  });

  it('evaluates all/any/not and list operators', () => {
    const v = { a: 'x', tags: ['p', 'q'], n: 5 };
    expect(evalCondition({ all: [{ field: 'a', value: 'x' }, { field: 'n', op: 'gt', value: 3 }] }, v)).toBe(true);
    expect(evalCondition({ any: [{ field: 'a', value: 'y' }, { field: 'tags', op: 'contains', value: 'q' }] }, v)).toBe(true);
    expect(evalCondition({ not: { field: 'a', op: 'in', value: ['x', 'z'] } }, v)).toBe(false);
    expect(evalCondition(undefined, v)).toBe(true);
  });

  it('only validates visible fields and honours requiredWhen', () => {
    expect(validateForm(def, {})).toEqual({ status: 'status is required' });
    expect(validateForm(def, { status: 'defect' })).toEqual({ defect: 'Defect is required' });
    expect(validateForm(def, { status: 'ok', readings: 11 }).readings).toMatch(/at most 10/);
    expect(visibleFields(def, { status: 'ok' }).map((f) => f.key)).toEqual(['status', 'readings']);
  });

  it('prunes answers of hidden fields', () => {
    expect(pruneHidden(def, { status: 'ok', defect: 'stale', extra: 1 })).toEqual({ status: 'ok', extra: 1 });
  });
});

import { sectionStatus } from '../forms';

describe('sectionStatus', () => {
  const section = { fields: [{ key: 'a', required: true }, { key: 'b' }] };
  it('derives step state from answers and shown errors', () => {
    expect(sectionStatus(section, {}, { a: 'req' }, {})).toBe('notStarted');
    expect(sectionStatus(section, { b: 'x' }, { a: 'req' }, {})).toBe('inProgress');
    expect(sectionStatus(section, { b: 'x' }, { a: 'req' }, { a: 'req' })).toBe('error');
    expect(sectionStatus(section, { a: 'x' }, {}, {})).toBe('complete');
  });
});
