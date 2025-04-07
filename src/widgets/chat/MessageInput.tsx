import { useState } from 'react';

type Props = {
  onSubmit: (text: string) => void;
};

export const MessageInput = ({ onSubmit }: Props) => {
  const [text, setText] = useState('');

  return (
    <div className="message-input">
      <input
        type="text"
        placeholder="Type a message..."
        value={text}
        onChange={event => {
          setText(event.target.value);
        }}
      />
      <button
        onClick={() => {
          onSubmit(text);
          setText('');
        }}>
        Send
      </button>
    </div>
  );
};
