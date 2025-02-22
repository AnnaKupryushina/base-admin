import { ReactNode } from 'react';
import cn from 'classnames';

import { Button, ButtonVariant } from 'shared/ui/Button';
import { Modal } from 'shared/ui/Modal/Modal';

import cls from './Dialog.scss';

interface DialogProps {
    isOpen: boolean;
    title: string;
    content: ReactNode | string;
    className?: string;
    doneButtonLabel?: string;
    cancelButtonLabel?: string;
    onProceed: () => void;
    onCancel: () => void;
}

export function Dialog({
    isOpen, 
    title, 
    content, 
    className,
    doneButtonLabel = 'Done',
    cancelButtonLabel = 'Cancel',
    onProceed, 
    onCancel,
}: DialogProps) {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onCancel}
            className={cn(cls.dialog, className)}
        >
            <div>
                {title}
            </div>
            <div>
                {content}
            </div>
            <div>
                <Button
                    variant={ButtonVariant.Outlined}
                    onClick={onCancel}
                >
                    {cancelButtonLabel}
                </Button>
                <Button
                    variant={ButtonVariant.Contained}
                    onClick={onProceed}
                >
                    {doneButtonLabel}
                </Button>
            </div>
        </Modal>
    );
}
