// import { useCallback } from "react";
// import { useChat } from "./useChat";

// export const ChatList = () => {
//     const { messages, sendMessage, isSending, isFetching, fetchMessages } = useChat();

//     const onSendMessage = useCallback((message: string) => {
//         sendMessage(message);
//     }, [sendMessage]);

//     const onFetchMessages = useCallback(() => {
//         fetchMessages();
//     }, [fetchMessages]);

//     return (
//         <div>
//             <div>
//                 {messages.map(message => (
//                     <div key={message.id}>
//                         <div>{message.text}</div>
//                         <div>{message.date}</div>
//                     </div>
//                 ))}
//             </div>
//             <div>
//                 <input type="text" />
//                 <button onClick={onSendMessage} disabled={isSending}>Send</button>
//                 <button onClick={onFetchMessages} disabled={isFetching}>Fetch</button>
//             </div>
//         </div>
//     );
// }
