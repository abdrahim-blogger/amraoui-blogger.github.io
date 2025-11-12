import React from 'react';
import Modal from './Modal';
import { ExclamationIcon } from './icons/ExclamationIcon';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  children: React.ReactNode;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, children }) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
        <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-900/50 mb-4">
                <ExclamationIcon />
            </div>
            <h3 className="text-lg leading-6 font-medium text-white" id="modal-title">
                {title}
            </h3>
            <div className="mt-2 px-4 py-3">
                <div className="text-sm text-slate-400">
                    {children}
                </div>
            </div>
            <div className="items-center px-4 py-3 flex justify-center gap-4">
                <button
                    type="button"
                    className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 focus:ring-offset-slate-800 transition-colors w-24"
                    onClick={onConfirm}
                >
                    حذف
                </button>
                <button
                    type="button"
                    className="px-6 py-2 bg-slate-600 text-white rounded-md hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-slate-800 transition-colors w-24"
                    onClick={onClose}
                >
                    إلغاء
                </button>
            </div>
        </div>
    </Modal>
  );
};

export default ConfirmationModal;
