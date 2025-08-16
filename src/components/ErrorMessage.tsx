import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center p-6">
      <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">Setup Required</h3>
      <p className="text-gray-600 mb-4 max-w-md">{message}</p>
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4 text-left">
        <h4 className="font-medium text-yellow-800 mb-2">To connect to Twilio:</h4>
        <ol className="text-sm text-yellow-700 space-y-1">
          <li>1. Get your Account SID and Auth Token from Twilio Console</li>
          <li>2. Add them to the .env file</li>
          <li>3. Refresh the page</li>
        </ol>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
};