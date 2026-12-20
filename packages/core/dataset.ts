// Shared dataset-item mapping for the dataset-template controls (Nav, Menu, Tree, Toolbar,
// Breadcrumb, AvatarGroup, List, Drawer, PeoplePicker). Every one of them declares the same
// metadata property-sets, so the mapping lives here once instead of per control.

export interface DatasetItem {
  key: string;
  text: string;
  iconName?: string;
  disabled: boolean;
  disabledFocusable: boolean;
  parentKey?: string;
  itemType: string;
  checked: boolean;
  value?: string;
  secondaryText?: string;
  href?: string;
}

type DataSet = ComponentFramework.PropertyTypes.DataSet;
type Record_ = ComponentFramework.PropertyHelper.DataSetApi.EntityRecord;

function text(record: Record_, field: string): string | undefined {
  const raw = record.getValue(field);
  if (raw === null || raw === undefined || raw === '') return undefined;
  return typeof raw === 'string' ? raw : record.getFormattedValue(field);
}

function flag(record: Record_, field: string): boolean {
  const raw = record.getValue(field);
  return raw === true || raw === 1 || raw === 'true' || raw === '1';
}

/** Reads the shared ItemKey/ItemText/... property-sets. Unmapped fields come back undefined. */
export function readDatasetItems(dataset: DataSet | undefined): DatasetItem[] {
  if (!dataset || dataset.loading) return [];
  return dataset.sortedRecordIds.map((id) => {
    const r = dataset.records[id];
    return {
      key: text(r, 'ItemKey') ?? id,
      text: text(r, 'ItemText') ?? text(r, 'ItemKey') ?? id,
      iconName: text(r, 'ItemIconName'),
      disabled: flag(r, 'ItemDisabled'),
      disabledFocusable: flag(r, 'ItemDisabledFocusable'),
      parentKey: text(r, 'ItemParentKey'),
      itemType: text(r, 'ItemType') ?? 'item',
      checked: flag(r, 'ItemChecked'),
      value: text(r, 'ItemValue'),
      secondaryText: text(r, 'ItemSecondaryText'),
      href: text(r, 'ItemHref'),
    };
  });
}

export interface ItemTreeNode {
  item: DatasetItem;
  children: ItemTreeNode[];
}

/** Builds a forest from ParentKey metadata. Orphans (unknown parent) and cycles become roots. */
export function buildItemTree(items: DatasetItem[]): ItemTreeNode[] {
  const nodes = new Map<string, ItemTreeNode>();
  items.forEach((item) => nodes.set(item.key, { item, children: [] }));
  const roots: ItemTreeNode[] = [];
  const reachesSelf = (start: DatasetItem): boolean => {
    const seen = new Set<string>([start.key]);
    let parent = start.parentKey;
    while (parent !== undefined) {
      if (seen.has(parent)) return true;
      seen.add(parent);
      parent = nodes.get(parent)?.item.parentKey;
    }
    return false;
  };
  items.forEach((item) => {
    const node = nodes.get(item.key) as ItemTreeNode;
    const parent = item.parentKey !== undefined ? nodes.get(item.parentKey) : undefined;
    if (parent && parent !== node && !reachesSelf(item)) parent.children.push(node);
    else roots.push(node);
  });
  return roots;
}
