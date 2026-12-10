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
