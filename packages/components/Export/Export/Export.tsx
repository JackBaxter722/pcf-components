import * as React from 'react';
import { Button, ButtonProps } from '@fluentui/react-components';
import { fileTypeIconElement } from '../../../core/fileTypeIcon';

export interface ExportViewProps {
  visible: boolean;
  label: string;
  appearance: ButtonProps['appearance'];
  disabled: boolean;
  extension: string;
  onClick: () => void;
}

export const ExportView = ({ visible, label, appearance, disabled, extension, onClick }: ExportViewProps): React.ReactElement | null => {
  if (!visible) return null;
  return (
    <Button appearance={appearance} disabled={disabled} icon={fileTypeIconElement({ extension, size: 20 })} onClick={onClick}>
      {label}
    </Button>
  );
};
