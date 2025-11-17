import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../../types';

interface ToastProps {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}

const icons = {
  success: <CheckCircle className="text-success" />,
  error: <XCircle className="text-danger" />,
  info: <Info className="text-blue-500" />,
};

const Toast: React.FC<ToastProps> = ({ toast, onRemove }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -50, scale: 0.3 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.5 }}
      transition={{ duration: 0.3 }}
      className="flex items-center w-full max-w-sm p-4 mb-4 text-text-primary bg-dark-tertiary rounded-lg shadow-lg"
    >
      <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-lg">
        {icons[toast.type]}
      </div>
      <div className="ml-3 text-sm font-normal">{toast.message}</div>
      <button
        onClick={() => onRemove(toast.id)}
        className="ml-auto -mx-1.5 -my-1.5 bg-dark-tertiary text-text-secondary hover:text-text-primary rounded-lg p-1.5 inline-flex h-8 w-8"
        aria-label="Close"
      >
        <span className="sr-only">Close</span>
        <X size={20} />
      </button>
    </motion.div>
  );
};

export default Toast;
