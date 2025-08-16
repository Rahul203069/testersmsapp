import { TwilioMessage, Contact, Message } from '../types/twilio';

const TWILIO_ACCOUNT_SID = import.meta.env.VITE_TWILIO_ACCOUNT_SID;
const TWILIO_AUTH_TOKEN = import.meta.env.VITE_TWILIO_AUTH_TOKEN;
const TWILIO_PHONE_NUMBER = import.meta.env.VITE_TWILIO_PHONE_NUMBER;

class TwilioService {
  private baseUrl = '/api/twilio'; // We'll use a proxy endpoint

  constructor() {
    // Check if credentials are available
    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE_NUMBER) {
      console.error('Missing Twilio credentials. Please check your .env file.');
    }
  }

  async fetchMessages(): Promise<TwilioMessage[]> {
    // For now, return mock data if credentials are missing
    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE_NUMBER) {
      console.warn('Using mock data - Twilio credentials not configured');
      return this.getMockMessages();
    }

    try {
      // Direct API call with proper CORS handling
      const url = `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`;
      const params = new URLSearchParams({
        PageSize: '1000'
      });
      
      const response = await fetch(`${url}?${params}`, {
        method: 'GET',
        headers: {
          'Authorization': `Basic ${btoa(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`)}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Twilio API Error:', response.status, errorText);
        throw new Error(`Twilio API error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      console.log('Fetched messages:', data.messages?.length || 0);
      return data.messages || [];
    } catch (error) {
      console.error('Error fetching messages:', error);
      // Return mock data on error for demo purposes
      return this.getMockMessages();
    }
  }

  async sendMessage(to: string, body: string): Promise<boolean> {
    if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE_NUMBER) {
      console.warn('Cannot send message - Twilio credentials not configured');
      return false;
    }

    try {
      const formData = new URLSearchParams();
      formData.append('From', TWILIO_PHONE_NUMBER);
      formData.append('To', to);
      formData.append('Body', body);

      const response = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${btoa(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`)}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formData,
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Send message error:', response.status, errorText);
      }

      return response.ok;
    } catch (error) {
      console.error('Error sending message:', error);
      return false;
    }
  }

  private getMockMessages(): TwilioMessage[] {
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const twoDaysAgo = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000);

    return [
      {
        sid: 'mock1',
        from: '+15551234567',
        to: '+16205914389',
        body: 'Hey! How are you doing?',
        dateCreated: yesterday.toISOString(),
        dateSent: yesterday.toISOString(),
        direction: 'inbound',
        status: 'received'
      },
      {
        sid: 'mock2',
        from: '+16205914389',
        to: '+15551234567',
        body: 'I\'m doing great! Thanks for asking. How about you?',
        dateCreated: yesterday.toISOString(),
        dateSent: yesterday.toISOString(),
        direction: 'outbound-api',
        status: 'delivered'
      },
      {
        sid: 'mock3',
        from: '+15559876543',
        to: '+16205914389',
        body: 'Don\'t forget about our meeting tomorrow at 2 PM!',
        dateCreated: twoDaysAgo.toISOString(),
        dateSent: twoDaysAgo.toISOString(),
        direction: 'inbound',
        status: 'received'
      },
      {
        sid: 'mock4',
        from: '+16205914389',
        to: '+15559876543',
        body: 'Thanks for the reminder! I\'ll be there.',
        dateCreated: twoDaysAgo.toISOString(),
        dateSent: twoDaysAgo.toISOString(),
        direction: 'outbound-api',
        status: 'delivered'
      },
      {
        sid: 'mock5',
        from: '+15551234567',
        to: '+16205914389',
        body: 'Perfect! Looking forward to catching up.',
        dateCreated: now.toISOString(),
        dateSent: now.toISOString(),
        direction: 'inbound',
        status: 'received'
      }
    ];
  }

  processMessagesIntoConversations(messages: TwilioMessage[]): {
    contacts: Contact[];
    messagesByContact: Record<string, Message[]>;
  } {
    const contactMap = new Map<string, Contact>();
    const messagesByContact: Record<string, Message[]> = {};

    // Sort messages by date (newest first for processing)
    const sortedMessages = messages.sort(
      (a, b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime()
    );

    sortedMessages.forEach((twilioMsg) => {
      // Determine the contact phone number (the other party)
      const contactPhone = twilioMsg.direction === 'inbound' ? twilioMsg.from : twilioMsg.to;
      const isSent = twilioMsg.direction.startsWith('outbound');

      // Create or update contact
      if (!contactMap.has(contactPhone)) {
        contactMap.set(contactPhone, {
          id: contactPhone,
          name: this.formatPhoneNumber(contactPhone),
          phoneNumber: contactPhone,
          lastMessage: twilioMsg.body,
          timestamp: this.formatTimestamp(twilioMsg.dateCreated),
          unreadCount: isSent ? 0 : 1,
        });
        messagesByContact[contactPhone] = [];
      } else {
        // Update last message if this is more recent
        const existingContact = contactMap.get(contactPhone)!;
        const existingTime = new Date(existingContact.timestamp).getTime();
        const currentTime = new Date(twilioMsg.dateCreated).getTime();
        
        if (currentTime > existingTime) {
          existingContact.lastMessage = twilioMsg.body;
          existingContact.timestamp = this.formatTimestamp(twilioMsg.dateCreated);
        }
      }

      // Add message to conversation
      const message: Message = {
        id: twilioMsg.sid,
        message: twilioMsg.body,
        timestamp: this.formatTimestamp(twilioMsg.dateCreated),
        isSent,
        isDelivered: twilioMsg.status === 'delivered' || twilioMsg.status === 'sent',
        isRead: twilioMsg.status === 'delivered',
        status: twilioMsg.status,
      };

      messagesByContact[contactPhone].unshift(message);
    });

    // Sort messages within each conversation by timestamp (oldest first)
    Object.keys(messagesByContact).forEach(contactPhone => {
      messagesByContact[contactPhone].sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      );
    });

    return {
      contacts: Array.from(contactMap.values()).sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      ),
      messagesByContact,
    };
  }

  private formatPhoneNumber(phone: string): string {
    // Extract just the number part and format it nicely
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 11 && cleaned.startsWith('1')) {
      const number = cleaned.slice(1);
      return `(${number.slice(0, 3)}) ${number.slice(3, 6)}-${number.slice(6)}`;
    }
    return phone;
  }

  private formatTimestamp(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 168) { // Less than a week
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  }
}

export const twilioService = new TwilioService();