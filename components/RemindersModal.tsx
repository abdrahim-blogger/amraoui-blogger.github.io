import React from 'react';
import { Reservation } from '../types';
import Modal from './Modal';
import { BellIcon } from './icons/BellIcon';
import { PhoneIcon } from './icons/PhoneIcon';

interface RemindersModalProps {
  isOpen: boolean;
  onClose: () => void;
  reminders: Reservation[];
}

const getDaysUntil = (dateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(dateStr);
    targetDate.setHours(0, 0, 0, 0);
    const diffTime = targetDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const ReminderCard: React.FC<{ reservation: Reservation }> = ({ reservation }) => {
    const daysUntil = getDaysUntil(reservation.weddingDate);
    let remainingText;
    let textColor = 'text-amber-300';

    if (daysUntil === 0) {
        remainingText = 'اليوم';
        textColor = 'text-red-400 font-bold';
    } else if (daysUntil === 1) {
        remainingText = 'غداً';
        textColor = 'text-amber-400 font-semibold';
    } else {
        remainingText = `خلال ${daysUntil} أيام`;
    }

    return (
        <div className="bg-slate-700/50 p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <p className="font-bold text-white">{reservation.customerName}</p>
                <p className="text-sm text-slate-300">{reservation.suitType} - قياس {reservation.size}</p>
                <p className="text-sm text-slate-300">تاريخ العرس: {reservation.weddingDate} (<span className={textColor}>{remainingText}</span>)</p>
                <p className="text-sm text-slate-400" dir="ltr">هاتف: {reservation.phoneNumber}</p>
            </div>
            <a 
                href={`tel:${reservation.phoneNumber}`}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-md transition-colors text-sm font-semibold w-full sm:w-auto justify-center"
            >
                <PhoneIcon />
                <span>اتصال</span>
            </a>
        </div>
    );
};

const ReminderSection: React.FC<{ title: string; reminders: Reservation[]; color: string }> = ({ title, reminders, color }) => {
    if (reminders.length === 0) return null;

    return (
        <div>
            <h3 className={`text-lg font-semibold ${color} mb-3 pb-2 border-b-2 border-slate-700`}>{title}</h3>
            <div className="space-y-3">
                {reminders.map(r => <ReminderCard key={r.id} reservation={r} />)}
            </div>
        </div>
    );
};


const RemindersModal: React.FC<RemindersModalProps> = ({ isOpen, onClose, reminders }) => {
  if (!isOpen) return null;

  const todayReminders = reminders.filter(r => getDaysUntil(r.weddingDate) === 0);
  const tomorrowReminders = reminders.filter(r => getDaysUntil(r.weddingDate) === 1);
  const upcomingReminders = reminders.filter(r => getDaysUntil(r.weddingDate) > 1);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
        <div className="space-y-6 text-right">
            <h2 className="text-2xl font-bold text-center text-white mb-4 flex items-center justify-center gap-2">
                <BellIcon className="h-7 w-7 text-amber-300"/>
                التذكيرات النشطة
            </h2>
            
            <div className="space-y-6 max-h-[60vh] overflow-y-auto p-2">
                {reminders.length === 0 ? (
                    <p className="text-slate-400 text-center py-8">لا توجد تذكيرات نشطة حالياً.</p>
                ) : (
                    <>
                        <ReminderSection title="اليوم" reminders={todayReminders} color="text-red-400" />
                        <ReminderSection title="غداً" reminders={tomorrowReminders} color="text-amber-400" />
                        <ReminderSection title="قادمة" reminders={upcomingReminders} color="text-cyan-400" />
                    </>
                )}
            </div>
            
            <div className="flex justify-center pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-8 py-2 bg-slate-600 hover:bg-slate-500 rounded-md transition-colors"
              >
                إغلاق
              </button>
            </div>
        </div>
    </Modal>
  );
};

export default RemindersModal;