import React from 'react';
import { Check, CheckCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: string;
  timestamp: string;
  isSent: boolean;
  isDelivered?: boolean;
  isRead?: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  timestamp,
  isSent,
  isDelivered = true,
  isRead = false
}) => {
  return (
    <div className={`flex w-full mb-3 ${isSent ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
        isSent 
          ? 'bg-blue-500 text-white rounded-br-md' 
          : 'bg-gray-200 text-gray-800 rounded-bl-md'
      }`}>
        <p className="text-sm leading-relaxed">{message}</p>
        <div className={`flex items-center justify-end mt-1 ${
          isSent ? 'text-blue-100' : 'text-gray-500'
        }`}>
          <span className="text-xs">{timestamp}</span>
          {isSent && (
            <div className="ml-1">
              {isRead ? (
                <CheckCheck className="w-3 h-3 text-blue-200" />
              ) : isDelivered ? (
                <CheckCheck className="w-3 h-3 text-blue-300" />
              ) : (
                <Check className="w-3 h-3 text-blue-300" />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};