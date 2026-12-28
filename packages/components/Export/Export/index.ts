import { IInputs, IOutputs } from './generated/ManifestTypes';
import * as React from 'react';
import { InputEventChannel } from '../../../core/inputEvent';
import { downloadBlob } from '../../../core/download';
import { SizeTracker, withSizeReporting } from '../../../core/size';
import { InputEvents } from './ManifestConstants';
import { ExportView } from './Export';
import { ExportColumn, ExportRow, buildDocx, buildPdf, buildPptx, buildXlsx } from './exporters';

type Format = 'xlsx' | 'docx' | 'pdf' | 'pptx';
type DataSet = ComponentFramework.PropertyTypes.DataSet;

const EXTENSIONS: Record<Format, string> = { xlsx: 'xlsx', docx: 'docx', pdf: 'pdf', pptx: 'pptx' };
const DEFAULT_LABELS: Record<Format, string> = {
    xlsx: 'Export to Excel',
    docx: 'Export to Word',
    pdf: 'Export to PDF',
    pptx: 'Export to PowerPoint',
};

function isFormat(v: string): v is Format {
    return v === 'xlsx' || v === 'docx' || v === 'pdf' || v === 'pptx';
}

function pickFormat(raw: string | null | undefined, fallback: Format): Format {
    return raw && isFormat(raw) ? raw : fallback;
}

function readColumns(dataset: DataSet | undefined): ExportColumn[] {
    if (!dataset || dataset.loading) return [];
    return dataset.sortedRecordIds.map((id) => {
        const record = dataset.records[id];
        const header = record.getFormattedValue('ColDisplayName') || id;
        const widthRaw = record.getValue('ColWidth');
        const width = typeof widthRaw === 'number' && widthRaw > 0 ? widthRaw : undefined;
        return { field: id, header, width };
    });
}

function readRows(dataset: DataSet | undefined, columns: ExportColumn[]): ExportRow[] {
    if (!dataset || dataset.loading) return [];
    return dataset.sortedRecordIds.map((id) => {
        const record = dataset.records[id];
        const values: ExportRow = {};
        columns.forEach((c) => {
            values[c.field] = record.getFormattedValue(c.field);
        });
        return values;
    });
}

export class Export implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private eventName = '';
    private errorMessage = '';
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private readonly channel = new InputEventChannel({
        [InputEvents.Export]: (arg) => {
            void this.runExport(arg || undefined);
        },
    });

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        this.size.attach(context);
    }

    private async runExport(formatOverride?: string): Promise<void> {
        if (this.context.parameters.Disabled.raw === true || this.context.mode.isControlDisabled) return;
        const p = this.context.parameters;
        const format = pickFormat(formatOverride, pickFormat(p.Format.raw, 'xlsx'));
        const fileName = (p.FileName.raw ?? '').trim() || 'export';
        const title = (p.Title.raw ?? '').trim() || fileName;
        const rowsPerSlide = Math.max(1, p.RowsPerSlide.raw ?? 15);
        const columns = readColumns(p.Columns);
        const rows = readRows(p.Records, columns);

        try {
            let blob: Blob;
            switch (format) {
                case 'xlsx':
                    blob = await buildXlsx(title, columns, rows);
                    break;
                case 'docx':
                    blob = await buildDocx(title, columns, rows);
                    break;
                case 'pdf':
                    blob = await buildPdf(title, columns, rows);
                    break;
                case 'pptx':
                    blob = await buildPptx(title, columns, rows, rowsPerSlide);
                    break;
            }
            downloadBlob(blob, `${fileName}.${EXTENSIONS[format]}`);
            this.eventName = 'Exported';
            this.errorMessage = '';
            this.notifyOutputChanged();
            this.context.events.OnExport();
        } catch (err) {
            this.eventName = 'Error';
            this.errorMessage = err instanceof Error ? err.message : String(err);
            this.notifyOutputChanged();
            this.context.events.OnError();
        }
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.channel.process(context.parameters.InputEvent.raw);

        const format = pickFormat(context.parameters.Format.raw, 'xlsx');
        const disabled = context.parameters.Disabled.raw === true || context.mode.isControlDisabled;

        return withSizeReporting(
            this.size,
            React.createElement(ExportView, {
                visible: context.parameters.ShowButton.raw !== false,
                label: context.parameters.Label.raw ?? DEFAULT_LABELS[format],
                appearance: context.parameters.Appearance.raw ?? 'secondary',
                disabled,
                extension: EXTENSIONS[format],
                onClick: () => {
                    void this.runExport();
                },
            }),
        );
    }

    public getOutputs(): IOutputs {
        return { EventName: this.eventName, ErrorMessage: this.errorMessage, ...this.size.outputs() };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
