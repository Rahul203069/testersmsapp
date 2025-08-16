import React, { useState } from 'react';
import { ConversationList } from './components/ConversationList';
import { ChatWindow } from './components/ChatWindow';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useTwilioMessages } from './hooks/useTwilioMessages';
import { ArrowLeft } from "lucide-react"; // back icon

function App() {
  const { 
    contacts, 
    messagesByContact, 
    loading, 
    error, 
    sendMessage, 
    refreshMessages 
  } = useTwilioMessages();
  
  const [activeContactId, setActiveContactId] = useState<string>('');
  const [showMobileChat, setShowMobileChat] = useState<boolean>(false); // Add mobile state

  // pick first contact automatically if none is selected
  React.useEffect(() => {
    if (contacts.length > 0 && !activeContactId) {
      setActiveContactId(contacts[0].id);
    }
  }, [contacts, activeContactId]);

  const activeContact = contacts.find(c => c.id === activeContactId);
  const activeMessages = messagesByContact[activeContactId] || [];

  const handleSendMessage = async (messageText: string) => {
    if (activeContact) {
      await sendMessage(activeContact.phoneNumber, messageText);
    }
  };

  // Handle mobile contact selection
  const handleMobileContactSelect = (contactId: string) => {
    setActiveContactId(contactId);
    setShowMobileChat(true); // Show chat on mobile
  };

  // Handle back to contact list on mobile
  const handleBackToContacts = () => {
    setShowMobileChat(false); // Just hide chat, keep activeContactId
  };

  // ---- Error state ----
  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="max-w-md w-full">
          <ErrorMessage 
            message={error} 
            onRetry={refreshMessages}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto bg-white shadow-lg">
        <div className="flex h-screen">

          {/* ---------------- DESKTOP (split view) ---------------- */}
          <div className="hidden md:flex w-full">
            <div className="w-80 border-r border-gray-200">
              <ConversationList
                contacts={contacts}
                activeContactId={activeContactId}
                onContactSelect={setActiveContactId}
                onRefresh={refreshMessages}
                loading={loading}
              />
            </div>

            <div className="flex-1 flex flex-col">
              {loading && !activeContact ? (
                <div className="flex-1 flex items-center justify-center">
                  <LoadingSpinner />
                </div>
              ) : activeContact ? (
                <ChatWindow
                  contactName={activeContact.name}
                  contactPhone={activeContact.phoneNumber}
                  messages={activeMessages}
                  onSendMessage={handleSendMessage}
                />
              ) : (
                <div className="flex-1 flex items-center justify-center bg-gray-50">
                  <div className="text-center text-gray-500">
                    <p className="text-lg mb-2">Welcome to your Twilio SMS</p>
                    <p>Select a conversation to start messaging</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ---------------- MOBILE (either list OR chat) ---------------- */}
          <div className="flex md:hidden w-full">
            {!showMobileChat ? (
              // Show contact list
              <div className="w-full">
                <ConversationList
                  contacts={contacts}
                  activeContactId={activeContactId}
                  onContactSelect={handleMobileContactSelect} // Use mobile handler
                  onRefresh={refreshMessages}
                  loading={loading}
                />
              </div>
            ) : (
              // Show chat with back button
              <div className="flex-1 flex flex-col w-full">
                <div className="fixed top-0 left-0 right-0 z-50 flex items-center p-4 bg-white border-b border-gray-200 shadow-sm">
                  <button
                    type="button"
                    onClick={handleBackToContacts} // Use back handler
                    className="p-2 rounded-md hover:bg-gray-100"
                  >
                    <ArrowLeft className="w-6 h-6 text-gray-700" />
                  </button>
                  <h2 className="ml-3 text-lg font-semibold text-gray-800">
                    {activeContact?.name}
                  </h2>
                </div>
                
                {/* Add padding top to account for fixed header */}
                <div className="pt-16"></div>

                {loading ? (
                  <div className="flex-1 flex items-center justify-center">
                    <LoadingSpinner />
                  </div>
                ) : activeContact ? (
                  <ChatWindow
                    contactName={activeContact.name}
                    contactPhone={activeContact.phoneNumber}
                    messages={activeMessages}
                    onSendMessage={handleSendMessage}
                  />
                ) : null}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;