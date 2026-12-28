// Shared helpers for the listbox-based controls (Dropdown, Combobox): comma-joined key handling and the
// dataset -> Option/OptionGroup/Divider mapping. Platform (9.46.2) Fluent only; bundled controls do not use it.
import * as React from "react";
import { Divider, Option, OptionGroup, tokens } from "@fluentui/react-components";
import { DatasetItem } from "./dataset";

export function parseKeys(raw: string | null | undefined): string[] {
    if (!raw) return [];
    const keys = raw
        .split(",")
        .map((k) => k.trim())
        .filter((k) => k !== "");
    return keys.filter((k, i) => keys.indexOf(k) === i);
}

export function joinKeys(keys: string[]): string {
    return keys.join(",");
}

/** Single-select keeps only the first key. */
export function normaliseSelection(keys: string[], multiselect: boolean): string[] {
    return multiselect ? keys : keys.slice(0, 1);
}

export function textsForKeys(keys: string[], items: DatasetItem[]): string[] {
    return keys.map((k) => items.find((i) => i.key === k)?.text ?? k);
}

export function matchesQuery(item: DatasetItem, query: string): boolean {
    const q = query.trim().toLowerCase();
    return item.text.toLowerCase().includes(q) || (item.secondaryText ?? "").toLowerCase().includes(q);
}

function isStructural(item: DatasetItem): boolean {
    return item.itemType === "header" || item.itemType === "divider";
}

function renderOption(item: DatasetItem): React.ReactElement {
    return React.createElement(
        Option,
        { key: `opt-${item.key}`, value: item.key, text: item.text, disabled: item.disabled },
        item.secondaryText
            ? React.createElement(
                  "span",
                  { style: { display: "flex", flexDirection: "column" } },
                  React.createElement("span", null, item.text),
                  React.createElement("span", { style: { color: tokens.colorNeutralForeground3, fontSize: tokens.fontSizeBase200 } }, item.secondaryText),
              )
            : item.text,
    );
}

/** ItemType 'header' opens an OptionGroup (until the next header/divider), 'divider' renders a Divider. */
export function renderOptions(items: DatasetItem[]): React.ReactElement[] {
    const nodes: React.ReactElement[] = [];
    let group: { label: string; key: string; children: React.ReactElement[] } | undefined;
    const closeGroup = () => {
        if (group) {
            nodes.push(React.createElement(OptionGroup, { key: group.key, label: group.label }, group.children));
            group = undefined;
        }
    };
    items.forEach((item) => {
        if (item.itemType === "header") {
            closeGroup();
            group = { label: item.text, key: `group-${item.key}`, children: [] };
        } else if (item.itemType === "divider") {
            closeGroup();
            nodes.push(React.createElement(Divider, { key: `divider-${item.key}` }));
        } else if (group) {
            group.children.push(renderOption(item));
        } else {
            nodes.push(renderOption(item));
        }
    });
    closeGroup();
    return nodes;
}

export function selectableItems(items: DatasetItem[]): DatasetItem[] {
    return items.filter((i) => !isStructural(i));
}
