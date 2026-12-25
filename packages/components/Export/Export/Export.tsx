import * as React from 'react';
import { Button, ButtonProps } from '@fluentui/react-components';

export interface ExportViewProps {
  visible: boolean;
  label: string;
  appearance: ButtonProps['appearance'];
  disabled: boolean;
  onClick: () => void;
}

export const ExportView = ({ visible, label, appearance, disabled, onClick }: ExportViewProps): React.ReactElement | null => {
  if (!visible) return null;
  return (
    <Button appearance={appearance} disabled={disabled} onClick={onClick}>
      {label}
    </Button>
  );
};
