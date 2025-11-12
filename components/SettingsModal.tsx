import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { AppSettings } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSettings: AppSettings;
  onSave: (newSettings: AppSettings) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, currentSettings, onSave }) => {
  const [settings, setSettings] = useState<AppSettings>(currentSettings);

  useEffect(() => {
    setSettings(currentSettings);
  }, [currentSettings, isOpen]);

  const handleSave = () => {
    onSave(settings);
    onClose();
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({
        ...prev,
        [name]: parseInt(value, 10)
    }));
  }

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="space-y-6 text-right">
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          الإعدادات
        </h2>
        
        <div className="space-y-4 p-2">
            <div>
                <label htmlFor="defaultReminderDays" className="block text-sm font-medium text-slate-300 mb-2">
                    أيام التذكير الافتراضية للحجوزات الجديدة
                </label>
                <select
                  id="defaultReminderDays"
                  name="defaultReminderDays"
                  value={settings.defaultReminderDays}
                  onChange={handleChange}
                  className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                >
                  <option value="0">بدون تذكير</option>
                  <option value="1">يوم واحد</option>
                  <option value="3">3 أيام</option>
                  <option value="7">7 أيام</option>
                </select>
                <p className="text-xs text-slate-400 mt-2">
                    سيتم تطبيق هذا الإعداد على الحجوزات الجديدة فقط. يمكنك تغييره لكل حجز على حدة.
                </p>
            </div>
        </div>

        <div className="flex justify-center gap-4 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 bg-slate-600 hover:bg-slate-500 rounded-md transition-colors"
          >
            إلغاء
          </button>
           <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-md transition-colors"
          >
            حفظ الإعدادات
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default SettingsModal;
