import * as React from "react";
import { Button, typographyStyles } from "@fluentui/react-components";
import { iconElement } from "../../../core/icons";

export interface Row {
    key: string;
    label: string;
    value: string;
}

export interface KeyValueListViewProps {
    rows: Row[];
    vertical: boolean;
    showCopyButtons: boolean;
    copyButtonLabel: string;
    copiedLabel: string;
    onCopy: (key: string, value: string) => void;
}

function CopyButton({
    value,
    copyButtonLabel,
    copiedLabel,
    onCopy,
}: {
    value: string;
    copyButtonLabel: string;
    copiedLabel: string;
    onCopy: () => void;
}): React.ReactElement {
    const [copied, setCopied] = React.useState(false);
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout>>();
    React.useEffect(() => () => clearTimeout(timeoutRef.current), []);

    return (
        <Button
            appearance="subtle"
            icon={iconElement(copied ? "Checkmark" : "Copy")}
            aria-label={copied ? copiedLabel : copyButtonLabel}
            onClick={() => {
                void navigator.clipboard?.writeText(value);
                setCopied(true);
                clearTimeout(timeoutRef.current);
                timeoutRef.current = setTimeout(() => setCopied(false), 1500);
                onCopy();
            }}
        />
    );
}

export const KeyValueListView = ({
    rows,
    vertical,
    showCopyButtons,
    copyButtonLabel,
    copiedLabel,
    onCopy,
}: KeyValueListViewProps): React.ReactElement => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {rows.map((row) => (
            <div
                key={row.key}
                style={{
                    display: "flex",
                    flexDirection: vertical ? "column" : "row",
                    alignItems: vertical ? "flex-start" : "center",
                    justifyContent: "space-between",
                    gap: vertical ? 2 : 12,
                }}
            >
                <span style={{ ...typographyStyles.caption1, opacity: 0.75, flexShrink: 0 }}>{row.label}</span>
                <span style={{ ...typographyStyles.body1, flex: 1, minWidth: 0, textAlign: vertical ? "left" : "right", wordBreak: "break-word" }}>
                    {row.value}
                </span>
                {showCopyButtons ? (
                    <CopyButton
                        value={row.value}
                        copyButtonLabel={copyButtonLabel}
                        copiedLabel={copiedLabel}
                        onCopy={() => onCopy(row.key, row.value)}
                    />
                ) : null}
            </div>
        ))}
    </div>
);
