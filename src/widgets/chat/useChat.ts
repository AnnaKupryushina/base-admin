// import { useCallback, useState } from "react";
// import { Message } from "./type";

// export const useChat = () => {
//     const [messages, setMessages] = useState<Message[]>([]);
//     const [isSending, setIsSending] = useState(false);
//     const [isFetching, setIsFetching] = useState(false);

//     const sendMessage = useCallback((message: string) => {
//         setIsSending(true);
//         setTimeout(() => {
//             setMessages(prevMessages => [
//                 ...prevMessages,
//                 {
//                     id: Date.now(),
//                     text: message,
//                     date: new Date().toISOString(),
//                 }
//             ]);
//             setIsSending(false);
//         }
//         , 1000);
//     }
//     , []);

//     const fetchMessages = useCallback(() => {
//         setIsFetching(true);
//         setTimeout(() => {
//             setMessages([
//                 {
//                     id: Date.now(),
//                     text: "Hello!",
//                     date: new Date().toISOString(),
//                 },
//                 {
//                     id: Date.now() + 1,
//                     text: "How are you?",
//                     date: new Date().toISOString(),
//                 },
//             ]);
//             setIsFetching(false);
//         }
//         , 1000);
//     } , []);

//     return {
//         messages,
//         sendMessage,
//         isSending,
//         isFetching,
//         fetchMessages,
//     };
// }
