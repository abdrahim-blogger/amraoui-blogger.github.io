import React, { useState } from 'react';
import { Transaction } from '../types';
import Modal from './Modal';

interface FinancialsModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
    transactions: Transaction[];
}

const FinancialsModal: React.FC<FinancialsModalProps> = ({ isOpen, onClose, onAddTransaction, transactions }) => {
    const [type, setType] = useState<'income' | 'expense'>('expense');
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState<number | ''>('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [error, setError] = useState('');
    
    const sortedTransactions = [...transactions].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!description.trim() || !amount || amount <= 0) {
            setError('الرجاء تعبئة جميع الحقول بمبلغ صحيح.');
            return;
        }

        onAddTransaction({ type, description, amount, date });
        
        // Reset form
        setDescription('');
        setAmount('');
        setError('');
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <div className="space-y-6 text-right">
                <h2 className="text-2xl font-bold text-center text-white mb-6">
                    الإدارة المالية
                </h2>

                <form onSubmit={handleSubmit} className="p-4 bg-slate-700/50 rounded-lg space-y-4">
                    <h3 className="text-lg font-semibold text-cyan-400">إضافة حركة مالية جديدة</h3>
                    {error && <p className="text-red-400 text-sm">{error}</p>}
                    <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="type" value="income" checked={type === 'income'} onChange={() => setType('income')} className="form-radio text-green-500 bg-slate-600 border-slate-500 focus:ring-green-500" />
                            <span className="text-green-400">دخل</span>
                        </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                            <input type="radio" name="type" value="expense" checked={type === 'expense'} onChange={() => setType('expense')} className="form-radio text-red-500 bg-slate-600 border-slate-500 focus:ring-red-500" />
                            <span className="text-red-400">مصروف</span>
                        </label>
                    </div>
                     <div>
                        <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-2">الوصف</label>
                        <input
                            type="text"
                            id="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                        />
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label htmlFor="amount" className="block text-sm font-medium text-slate-300 mb-2">المبلغ</label>
                            <input
                                type="number"
                                id="amount"
                                value={amount}
                                min="0"
                                onChange={(e) => setAmount(e.target.value === '' ? '' : parseFloat(e.target.value))}
                                className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-slate-300 mb-2">التاريخ</label>
                            <input
                                type="date"
                                id="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                            />
                        </div>
                    </div>
                    <button type="submit" className="w-full px-4 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-md transition-colors">
                        إضافة
                    </button>
                </form>

                <div>
                    <h3 className="text-lg font-semibold text-cyan-400 mb-2">آخر الحركات المالية</h3>
                    <ul className="space-y-2 max-h-48 overflow-y-auto pr-2 bg-slate-900/50 p-2 rounded-md">
                        {sortedTransactions.length === 0 ? (
                            <li className="text-slate-500 text-center p-4">لا توجد حركات مالية مسجلة.</li>
                        ) : (
                            sortedTransactions.map(t => (
                                <li key={t.id} className="flex justify-between items-center bg-slate-700 p-2 rounded-md text-sm">
                                    <div>
                                        <p className="text-slate-200">{t.description}</p>
                                        <p className="text-xs text-slate-400">{t.date}</p>
                                    </div>
                                    <span className={t.type === 'income' ? 'text-green-400' : 'text-red-400'}>
                                        {t.type === 'income' ? '+' : '-'} {t.amount.toLocaleString()} درهم
                                    </span>
                                </li>
                            ))
                        )}
                    </ul>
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

export default FinancialsModal;