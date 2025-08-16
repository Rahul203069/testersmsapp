import React from 'react';
import { RefreshCw } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  phoneNumber: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

interface ConversationListProps {
  contacts: Contact[];
  activeContactId: string;
  onContactSelect: (contactId: string) => void;
  onRefresh?: () => void;
  loading?: boolean;
}

export const ConversationList: React.FC<ConversationListProps> = ({
  contacts,
  activeContactId,
  onContactSelect,
  onRefresh,
  loading = false
}) => {
  return (
    <div className="w-full lg:w-1/3 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">Messages</h2>
            <p className="text-sm text-gray-500">+1 (620) 591-4389</p>
          </div>
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={loading}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          )}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        {contacts.length === 0 && !loading && (
          <div className="p-8 text-center text-gray-500">
            <p>No conversations yet</p>
            <p className="text-sm mt-1">Messages will appear here when you receive them</p>
          </div>
        )}
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className={`p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${
              activeContactId === contact.id ? 'bg-blue-50 border-r-2 border-r-blue-500' : ''
            }`}
            onClick={() => onContactSelect(contact.id)}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-medium text-sm">
                    {contact.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{contact.name}</h3>
                  <p className="text-xs text-gray-500">{contact.phoneNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{contact.timestamp}</p>
                {contact.unreadCount > 0 && (
                  <span className="inline-block mt-1 bg-blue-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                    {contact.unreadCount}
                  </span>
                )}
              </div>
            </div>
            <p className="text-sm text-gray-600 truncate">{contact.lastMessage}</p>
          </div>
        ))}
      </div>
    </div>
  );
};