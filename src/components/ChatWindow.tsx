//@ts-nocheck
import React, { useState, useRef, useEffect } from 'react';
import { Send, Phone, MoreVertical } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
// const sendMessage = async (from, to, message, accountSid, authToken, options = {}) => {
//   const {
//     endpoint = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
//     method = 'POST',
//     headers = {},
//     onSuccess,
//     onError,
//   } = options;

//   try {
//     // Create basic auth header
//     const basicAuth = btoa(`${accountSid}:${authToken}`);
    
//     // Prepare form data for Twilio API
//     const formData = new URLSearchParams();
//     formData.append('From', from);
//     formData.append('To', to);
//     formData.append('Body', message);

//     const response = await fetch(endpoint, {
//       method,
//       headers: {
//         'Authorization': `Basic ${basicAuth}`,
//         'Content-Type': 'application/x-www-form-urlencoded',
//         ...headers,
//       },
//       body: formData,
//     });

//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }

//     const data = await response.json();
    
//     if (onSuccess) {
//       onSuccess(data);
//     }
    
//     return data;
//   } catch (error) {
//     console.error('Error sending message:', error);
    
//     if (onError) {
//       onError(error);
//     }
    
//     throw error;
//   }
// };
interface Message {
  id: string;
  message: string;
  timestamp: string;
  isSent: boolean;
  isDelivered?: boolean;
  isRead?: boolean;
}

interface ChatWindowProps {
  contactName: string;
  contactPhone: string;
  messages: Message[];
  onSendMessage: (message: string) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  contactName,
  contactPhone,
  messages,
  onSendMessage
}) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
    
  }, [messages]);

  const handleSendMessage = async() => {



    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Header */}
      
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-medium text-sm">
                {contactName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{contactName}</h3>
              <p className="text-sm text-gray-500">{contactPhone}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}



      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-1">




        {messages.map((message) => {
          if(message.status==='undelivered'){return}
          if((!message.isDelivered&&(message.status==='failed'))){return}
          return(
          <MessageBubble
            key={message.id}
            message={message.message}
            timestamp={message.timestamp}
            isSent={message.isSent}
            isDelivered={message.isDelivered}
            isRead={message.isRead}
          />)}
        )}

        <div ref={messagesEndRef} />

      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="w-full px-4 py-3 border border-gray-300 rounded-full resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
              rows={1}
              style={{ minHeight: '44px', maxHeight: '100px' }}
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};