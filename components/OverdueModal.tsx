import React from 'react';
import { Reservation } from '../types';
import Modal from './Modal';
import { ReturnIcon } from './icons/ReturnIcon';
import { PhoneIcon } from './icons/PhoneIcon';

interface OverdueModalProps {
  isOpen: boolean;
  onClose: () => void;
  overdueReturns: Reservation[];
  onUpdateReservation: (reservation: Reservation) => void;
}

const getDaysOverdue = (dateStr: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(dateStr);
    targetDate.setHours(0, 0, 0, 0);
    const diffTime = today.getTime() - targetDate.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
};

const OverdueCard: React.FC<{ reservation: Reservation; onMarkAsReturned: (id: string) => void }> = ({ reservation, onMarkAsReturned }) => {
    const daysOverdue = getDaysOverdue(reservation.weddingDate);

    return (
        <div className="bg-slate-700/50 p-4 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <p className="font-bold text-white">{reservation.customerName}</p>
                <p className="text-sm text-slate-300">{reservation.suitType} - قياس {reservation.size}</p>
                <p className="text-sm text-slate-300">تاريخ العرس: {reservation.weddingDate} (<span className="font-bold text-red-400">متأخر {daysOverdue} يوم</span>)</p>
                <p className="text-sm text-slate-400" dir="ltr">هاتف: {reservation.phoneNumber}</p>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
                 <button
                    onClick={() => onMarkAsReturned(reservation.id)}
                    className="flex-1 px-4 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-md transition-colors text-sm font-semibold"
                >
                    تحديد كـ مرجع
                </button>
                <a 
                    href={`tel:${reservation.phoneNumber}`}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-md transition-colors text-sm font-semibold"
                >
                    <PhoneIcon />
                    <span>اتصال</span>
                </a>
            </div>
        </div>
    );
};


const OverdueModal: React.FC<OverdueModalProps> = ({ isOpen, onClose, overdueReturns, onUpdateReservation }) => {
  if (!isOpen) return null;

  const handleMarkAsReturned = (id: string) => {
    const reservationToUpdate = overdueReturns.find(r => r.id === id);
    if(reservationToUpdate) {
        onUpdateReservation({ ...reservationToUpdate, returned: true });
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
        <div className="space-y-6 text-right">
            <h2 className="text-2xl font-bold text-center text-white mb-4 flex items-center justify-center gap-2">
                <ReturnIcon className="h-7 w-7 text-red-400"/>
                متابعة البدلات غير المرجعة
            </h2>
            
            <div className="space-y-4 max-h-[60vh] overflow-y-auto p-2">
                {overdueReturns.length === 0 ? (
                    <p className="text-slate-400 text-center py-8">لا توجد بدلات متأخرة حالياً.</p>
                ) : (
                   overdueReturns.map(r => <OverdueCard key={r.id} reservation={r} onMarkAsReturned={handleMarkAsReturned}/>)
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

export default OverdueModal;