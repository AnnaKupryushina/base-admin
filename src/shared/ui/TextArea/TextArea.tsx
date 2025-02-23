import { ChangeEvent, RefObject, TextareaHTMLAttributes, forwardRef, useRef } from 'react';
import cn from 'classnames';

import { useAutosizeTextArea } from 'shared/lib/hooks/useAutoSize';
import { useCallbackByOutsideClick } from 'shared/lib/hooks/useCallbackByOutsideClick';

import { Error } from '../Error/Error';

import cls from './TextArea.module.scss';

export interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
  className?: string;
  label?: string;
  error?: string;
  value?: string;
  onChange?: (value: string) => void;
  hideBorder?: boolean;
}

export const TextArea = forwardRef(
  (
    { className, label, error, name = '', hidden, value, onChange, hideBorder = true, ...otherProps }: TextAreaProps,
    ref: RefObject<HTMLTextAreaElement>,
  ) => {
    const textAreaRef = useRef<HTMLTextAreaElement>(null);

    const customRef = ref ?? textAreaRef;

    useAutosizeTextArea(customRef.current, value);

    useCallbackByOutsideClick(customRef, () => customRef.current.blur());

    const onChangeHandler = (event: ChangeEvent<HTMLTextAreaElement>) => {
      onChange?.(event.target.value);
    };

    return (
      <div className={className}>
        {label && !hidden && (
          <label htmlFor={`${name}-textarea`} className={cls.label}>
            {label}
          </label>
        )}
        <textarea
          {...otherProps}
          ref={customRef}
          className={cn(cls.textarea, { [cls.hideBorders]: hideBorder })}
          id={`${name}-textarea`}
          name={name}
          hidden={hidden}
          value={value ?? ''}
          onChange={onChangeHandler}
        />
        {!hidden && <Error error={error} />}
      </div>
    );
  },
);
