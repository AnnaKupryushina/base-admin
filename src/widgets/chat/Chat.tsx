import { useState } from 'react';

import { MessageInput } from './MessageInput';
import { Messages } from './Messages';
import { Message } from './type';

const initial: Message[] = [
  {
    id: 1,
    userId: 1,
    userName: 'Alice',
    text: 'Hello!',
    timestamp: '2023-10-01 10:00:00',
  },
  {
    id: 2,
    userId: 2,
    userName: 'Bob',
    text: 'Hi Alice!',
    timestamp: '2023-10-01 10:01:00',
  },
  {
    id: 3,
    userId: 1,
    userName: 'Alice',
    text: 'How are you?',
    timestamp: '2023-10-01 10:02:00',
  },
  {
    id: 4,
    userId: 2,
    userName: 'Bob',
    text: 'I am good, thanks!',
    timestamp: '2023-10-01 10:03:00',
  },
];

export const Chat = () => {
  const [messages, setState] = useState<Message[]>(initial);

  const onSubmit = (text: string) => {
    const newMessage: Message = {
      id: messages.length + 1,
      userId: 1,
      userName: 'Alice',
      text,
      timestamp: new Date().toISOString(),
    };

    const newMessages = JSON.parse(JSON.stringify(messages));

    setState([...newMessages, newMessage]);
  };

  return (
    <div className="chat-container">
      <Messages currentUserId={1} messages={messages} />
      <MessageInput onSubmit={onSubmit} />
    </div>
  );
};
