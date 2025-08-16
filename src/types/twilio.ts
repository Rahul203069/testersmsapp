export interface TwilioMessage {
  sid: string;
  from: string;
  to: string;
  body: string;
  dateCreated: string;
  dateSent: string;
  direction: 'inbound' | 'outbound-api' | 'outbound-call' | 'outbound-reply';
  status: 'queued' | 'sending' | 'sent' | 'failed' | 'delivered' | 'undelivered' | 'receiving' | 'received';
}

export interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

export interface Message {
  id: string;
  message: string;
  timestamp: string;
  isSent: boolean;
  isDelivered?: boolean;
  isRead?: boolean;
  status?: string;
}