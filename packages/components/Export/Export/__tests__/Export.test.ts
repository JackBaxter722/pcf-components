import { Export } from '../index';
import { mockContext, mockDataset, render, act } from '../../../../core/testing';

const columns = [
    { id: 'name', ColDisplayName: 'Asset' },
    { id: 'status', ColDisplayName: 'Status' },
];
const records = [
    { id: 'r1', name: 'Pump P-101', status: 'Overdue' },
    { id: 'r2', name: 'Valve V-7', status: 'OK' },
];

function baseParams(extra: Record<string, unknown> = {}) {
    return { Columns: mockDataset(columns), Records: mockDataset(records), ...extra };
}

function setup(params: Record<string, unknown> = {}) {
    const control = new Export();
    const notify = jest.fn();
    const ctx = mockContext<never>(baseParams(params));
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    const rerender = (extra: Record<string, unknown> = {}) => {
        const nextCtx = mockContext<never>(baseParams({ ...params, ...extra }));
        Object.assign(nextCtx.events, ctx.events);
        view.rerender(control.updateView(nextCtx as never));
        return nextCtx;
    };
    return { control, ctx, view, rerender, notify };
}

beforeAll(() => {
    // jsdom has no createObjectURL/revokeObjectURL implementation.
    (URL as unknown as { createObjectURL: () => string }).createObjectURL = jest.fn(() => 'blob:mock');
    (URL as unknown as { revokeObjectURL: () => void }).revokeObjectURL = jest.fn();
    jest.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
});

afterEach(() => {
    (URL.createObjectURL as jest.Mock).mockReset().mockImplementation(() => 'blob:mock');
});

describe('Export', () => {
    it('renders a button labeled for the default format', () => {
        const { view } = setup();
        expect(view.container.querySelector('button')?.textContent).toBe('Export to Excel');
    });

    it('uses a custom label and derives the label from Format when none is given', () => {
        const { view, rerender } = setup({ Format: 'pdf' });
        expect(view.container.querySelector('button')?.textContent).toBe('Export to PDF');
        rerender({ Label: 'Download report' });
        expect(view.container.querySelector('button')?.textContent).toBe('Download report');
    });

    it('shows a branded file-type icon matching the selected Format', () => {
        const { view, rerender } = setup({ Format: 'docx' });
        expect((view.container.querySelector('button img') as HTMLImageElement).src).toContain('/docx.svg');
        rerender({ Format: 'pptx' });
        expect((view.container.querySelector('button img') as HTMLImageElement).src).toContain('/pptx.svg');
    });

    it('hides the button when ShowButton is false', () => {
        const { view } = setup({ ShowButton: false });
        expect(view.container.querySelector('button')).toBeNull();
    });

    it('generates and downloads an xlsx file on click, then raises OnExport', async () => {
        const { control, view, ctx } = setup({ Format: 'xlsx', FileName: 'inspections' });
        const button = view.container.querySelector('button') as HTMLButtonElement;
        await act(async () => {
            button.click();
            await Promise.resolve();
            await Promise.resolve();
        });
        expect(ctx.events.OnExport).toHaveBeenCalledTimes(1);
        expect(ctx.events.OnError).not.toHaveBeenCalled();
        expect(control.getOutputs().EventName).toBe('Exported');
        expect(URL.createObjectURL).toHaveBeenCalled();
        const blob = (URL.createObjectURL as jest.Mock).mock.calls[0][0] as Blob;
        expect(blob.type).toBe('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    });

    it('InputEvent Export:<format> overrides the Format property for a one-off export', async () => {
        const { view, rerender, ctx } = setup({ Format: 'xlsx' });
        let nextCtx = ctx;
        await act(async () => {
            nextCtx = rerender({ InputEvent: 'Export:pdf' });
            await Promise.resolve();
            await Promise.resolve();
            await Promise.resolve();
        });
        void view;
        expect(nextCtx.events.OnExport).toHaveBeenCalledTimes(1);
        const blob = (URL.createObjectURL as jest.Mock).mock.calls.slice(-1)[0][0] as Blob;
        expect(blob.type).toBe('application/pdf');
    });

    it('does not export when Disabled is true', async () => {
        const { view, ctx } = setup({ Disabled: true });
        const button = view.container.querySelector('button') as HTMLButtonElement;
        expect(button.disabled).toBe(true);
        await act(async () => {
            button.click();
            await Promise.resolve();
        });
        expect(ctx.events.OnExport).not.toHaveBeenCalled();
    });

    it('raises OnError with a message when generation throws', async () => {
        const { control, view, ctx } = setup({ Format: 'xlsx' });
        (URL.createObjectURL as jest.Mock).mockImplementationOnce(() => {
            throw new Error('boom');
        });
        const button = view.container.querySelector('button') as HTMLButtonElement;
        await act(async () => {
            button.click();
            await Promise.resolve();
            await Promise.resolve();
        });
        expect(ctx.events.OnError).toHaveBeenCalledTimes(1);
        expect(ctx.events.OnExport).not.toHaveBeenCalled();
        expect(control.getOutputs().EventName).toBe('Error');
        expect(control.getOutputs().ErrorMessage).toBe('boom');
    });
});
