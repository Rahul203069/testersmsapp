import { useState, useEffect, useCallback } from 'react';
import { twilioService } from '../services/twilioService';
import { Contact, Message } from '../types/twilio';

export const useTwilioMessages = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [messagesByContact, setMessagesByContact] = useState<Record<string, Message[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const messages = await twilioService.fetchMessages();
      console.log('Processing messages:', messages.length);
      const { contacts: processedContacts, messagesByContact: processedMessages } = 
        twilioService.processMessagesIntoConversations(messages);
      
      console.log('Processed contacts:', processedContacts.length);
      setContacts(processedContacts);
      setMessagesByContact(processedMessages);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch messages';
      console.error('Error in fetchMessages:', errorMessage);
      setError(`${errorMessage}. Using demo data for now.`);
      console.error('Error fetching Twilio messages:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const sendMessage = useCallback(async (to: string, body: string): Promise<boolean> => {
    try {
      const success = await twilioService.sendMessage(to, body);
      if (success) {
        // Refresh messages after sending
        await fetchMessages();
      }
      return success;
    } catch (err) {
      console.error('Error sending message:', err);
      return false;
    }
  }, [fetchMessages]);

  const refreshMessages = useCallback(() => {
    fetchMessages();
  }, [fetchMessages]);

  useEffect(() => {
    fetchMessages();
    
    // Set up polling for new messages every 30 seconds
    const interval = setInterval(fetchMessages, 60000);
    
    return () => clearInterval(interval);
  }, [fetchMessages]);

  return {
    contacts,
    messagesByContact,
    loading,
    error,
    sendMessage,
    refreshMessages,
  };
};