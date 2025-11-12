import React from 'react';
import { Reservation } from '../types';
import { PencilIcon } from './icons/PencilIcon';
import { TrashIcon } from './icons/TrashIcon';
import { BellIcon } from './icons/BellIcon';
import { CloudOffIcon } from './icons/CloudOffIcon';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { ExclamationCircleIcon } from './icons/ExclamationCircleIcon';

interface ReservationItemProps {
  reservation: Reservation;
  onEdit: (reservation: Reservation) => void;
  onDelete: (id: string) => void;
  isTableView: boolean;
  highlightedCol: 'weddingDate' | 'suitType' | 'shoeSize' | null;
}

const ReservationItem: React.FC<ReservationItemProps> = ({ reservation, onEdit, onDelete, isTableView, highlightedCol }) => {
  const { id, customerName, weddingDate, suitType, size, shoeSize, phoneNumber, downPayment, remainingAmount, notes, reminderDays, isPending, returned } = reservation;

  const today = new Date();
  today.setHours(0,0,0,0);
  const isOverdue = !returned && weddingDate && new Date(weddingDate) < today;

  const reminderIndicator = isPending ? (
    <div className="flex justify-center items-center" title="الحجز لم تتم مزامنته بعد">
        <CloudOffIcon className="h-5 w-5 text-slate-500" />
    </div>
  ) : reminderDays ? (
    <div className="flex justify-center items-center" title={`تذكير قبل ${reminderDays} يوم`}>
      <BellIcon className="h-5 w-5 text-amber-400" />
    </div>
  ) : (
    <span className="text-slate-500">—</span>
  );
  
  const returnStatusIndicator = returned ? (
     <div className="flex justify-center items-center" title="تم إرجاع البدلة">
        <CheckCircleIcon />
    </div>
  ) : isOverdue ? (
      <div className="flex justify-center items-center" title="متأخر">
        <ExclamationCircleIcon />
    </div>
  ) : (
    <span className="text-slate-500 text-center">—</span>
  );


  if (isTableView) {
    return (
      <tr className={`hover:bg-slate-700/50 transition-colors duration-200 ${isPending ? 'opacity-70' : ''} ${isOverdue ? 'bg-red-900/20' : ''}`}>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{customerName}</td>
        <td className={`px-6 py-4 whitespace-nowrap text-sm text-slate-300 ${highlightedCol === 'weddingDate' ? 'animate-highlight' : ''}`}>{weddingDate}</td>
        <td className={`px-6 py-4 whitespace-nowrap text-sm text-slate-300 ${highlightedCol === 'suitType' ? 'animate-highlight' : ''}`}>{suitType}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{size}</td>
        <td className={`px-6 py-4 whitespace-nowrap text-sm text-slate-300 ${highlightedCol === 'shoeSize' ? 'animate-highlight' : ''}`}>{shoeSize || '—'}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300" dir="ltr">{phoneNumber}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm">{returnStatusIndicator}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-amber-400">{remainingAmount.toLocaleString()} درهم</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400 max-w-xs truncate" title={notes}>{notes || '—'}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">{reminderIndicator}</td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
          <div className="flex items-center gap-4">
            <button onClick={() => onEdit(reservation)} className="text-blue-400 hover:text-blue-300 transition-colors">
              <PencilIcon />
            </button>
            <button onClick={() => onDelete(id)} className="text-red-500 hover:text-red-400 transition-colors">
              <TrashIcon />
            </button>
          </div>
        </td>
      </tr>
    );
  }

  // Card view for mobile screens
  return (
    <div className={`bg-slate-900/70 rounded-lg shadow-lg flex flex-col transition-all duration-300 hover:shadow-cyan-500/10 ${isPending ? 'opacity-70' : ''} ${isOverdue ? 'border border-red-800/50' : ''}`}>
      <div className="p-4">
        <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-lg text-white">{customerName}</h3>
              <p className="text-sm text-slate-300 mt-1">{suitType} - قياس {size}</p>
            </div>
             <div className="flex items-center gap-3">
                 {returnStatusIndicator}
                {isPending ? (
                  <div title="الحجز لم تتم مزامنته بعد">
                    <CloudOffIcon className="h-5 w-5 text-slate-400" />
                  </div>
                ) : reminderDays && (
                  <div title={`تذكير قبل ${reminderDays} يوم`}>
                    <BellIcon className="h-5 w-5 text-amber-400" />
                  </div>
                )}
            </div>
        </div>
        <p className="text-sm text-cyan-400 mt-2">{weddingDate}</p>
      </div>

      <div className="px-4 pb-4 space-y-3">
        <div className="border-t border-slate-700/50 pt-3 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 text-sm">
            <div className="text-slate-400">رقم الهاتف:</div>
            <div className="text-white font-mono" dir="ltr">{phoneNumber}</div>
            
            <div className="text-slate-400">قياس الحذاء:</div>
            <div className="text-white">{shoeSize || '—'}</div>
            
            <div className="text-slate-400">المبلغ المسبق:</div>
            <div className="text-green-400 font-semibold">{downPayment.toLocaleString()} درهم</div>
            
            <div className="text-slate-400">المبلغ الباقي:</div>
            <div className="text-amber-400 font-semibold">{remainingAmount.toLocaleString()} درهم</div>
        </div>

        {notes && (
          <div className="border-t border-slate-700/50 pt-3">
              <p className="text-sm text-slate-300"><strong className="text-slate-400 font-medium">ملاحظات:</strong> {notes}</p>
          </div>
        )}
      </div>

      <div className="mt-auto p-2 bg-slate-800/50 rounded-b-lg flex justify-end gap-2 sm:justify-start">
        <button onClick={() => onEdit(reservation)} className="flex items-center gap-1 px-3 py-1 text-sm bg-slate-700 hover:bg-slate-600 rounded-md transition-colors text-blue-300">
          <PencilIcon />
          <span>تعديل</span>
        </button>
        <button onClick={() => onDelete(id)} className="flex items-center gap-1 px-3 py-1 text-sm bg-slate-700 hover:bg-slate-600 rounded-md transition-colors text-red-400">
          <TrashIcon />
          <span>حذف</span>
        </button>
      </div>
    </div>
  );
};

export default ReservationItem;