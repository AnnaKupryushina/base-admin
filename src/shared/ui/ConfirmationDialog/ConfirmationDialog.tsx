import { confirmable } from 'react-confirm';

import { Dialog } from './Dialog';

import './ConfirmationDialog.scss';

interface ConfirmationDialog {
    confirmationText: string;
    title?: string;
    isOpen: boolean;
    onProceed: () => void;
    onCancel: () => void;
}

function ConfirmationDialog({
    title = '',
    confirmationText,
    ...rest
}: ConfirmationDialog) {
    return (
        <Dialog
            {...rest}
            title={title}
            content={<span className='content'>{confirmationText}</span>}
            doneButtonLabel='Yes'
            cancelButtonLabel='No'
        />
    );
}

const EnhancedConfiramtionDialog = confirmable(ConfirmationDialog);

export { EnhancedConfiramtionDialog as ConfirmationDialog };
