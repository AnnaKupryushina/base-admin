import React from 'react';

import { Message } from './type';

import './Chat.css';

interface Props {
  currentUserId: number;
  messages: Message[];
}

export const Messages: React.FC<Props> = ({ currentUserId = 1, messages }) => {
  return (
    <div className="chat-container">
      {messages.map(message => (
        <div
          key={message.id}
          className={`message ${message.userId === currentUserId ? 'message-right' : 'message-left'}`}>
          <div className="message-text">{message.text}</div>
          <div className="message-info">
            <span className="message-user">{message.userName}</span>
            <span className="message-timestamp">{message.timestamp}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
