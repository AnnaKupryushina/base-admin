export type Chat = {
  id: number;
  text: string;
  date: string;
};

export type Message = {
  id: number;
  userId: number;
  userName: string;
  text: string;
  timestamp: string;
};
