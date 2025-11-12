
import React, { useState, useEffect } from 'react';
import { Reservation } from '../types';

interface ReservationFormProps {
  onSubmit: (reservation: Omit<Reservation, 'id'> & { id?: string }) => void;
  onCancel: () => void;
  initialData: Reservation | null;
  suitTypes: string[];
  suitSizes: string[];
  shoeSizes: string[];
  defaultReminderDays: number;
}

const ReservationForm: React.FC<ReservationFormProps> = ({ onSubmit, onCancel, initialData, suitTypes, suitSizes, shoeSizes, defaultReminderDays }) => {
  const defaultFormData = {
    customerName: '',
    weddingDate: '',
    suitType: suitTypes[0] || '',
    size: suitSizes[0] || '',
    phoneNumber: '',
    downPayment: 0,
    remainingAmount: 0,
    notes: '',
    shoeSize: '',
    reminderDays: defaultReminderDays,
    returned: false,
  };
  
  const [formData, setFormData] = useState<Omit<Reservation, 'id'>>(() => initialData || defaultFormData);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const newFormData: Omit<Reservation, 'id'> = initialData ? { ...initialData } : { ...defaultFormData };
    if (!suitTypes.includes(newFormData.suitType)) {
      newFormData.suitType = suitTypes[0] || '';
    }
    if (!suitSizes.includes(newFormData.size)) {
      newFormData.size = suitSizes[0] || '';
    }
     if (newFormData.shoeSize && !shoeSizes.includes(newFormData.shoeSize)) {
      newFormData.shoeSize = '';
    }
    setFormData(newFormData);
    setValidationErrors({}); // Clear errors when form data changes
  }, [initialData, suitTypes, suitSizes, shoeSizes, defaultReminderDays]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) newErrors.customerName = "اسم الزبون مطلوب.";
    if (!formData.weddingDate.trim()) newErrors.weddingDate = "تاريخ العرس مطلوب.";
    if (!formData.phoneNumber.trim()) {
        newErrors.phoneNumber = "رقم الهاتف مطلوب.";
    } else if (!/^\d{10,}$/.test(formData.phoneNumber)) {
        newErrors.phoneNumber = "الرجاء إدخال رقم هاتف صالح (10 أرقام على الأقل).";
    }
    if (formData.downPayment < 0) newErrors.downPayment = "المبلغ لا يمكن أن يكون سالباً.";
    if (formData.remainingAmount < 0) newErrors.remainingAmount = "المبلغ لا يمكن أن يكون سالباً.";
    if (!formData.suitType) newErrors.suitType = "الرجاء اختيار نوع البدلة.";
    if (!formData.size) newErrors.size = "الرجاء اختيار قياس البدلة.";

    setValidationErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    let processedValue: string | number | boolean | undefined = value;
    
    if (type === 'checkbox') {
        processedValue = (e.target as HTMLInputElement).checked;
    } else if (type === 'number' || name === 'reminderDays') {
      processedValue = parseInt(value, 10) || 0;
    }

    setFormData({
      ...formData,
      [name]: processedValue,
    });

    // Clear error for the field being edited
    if (validationErrors[name]) {
        setValidationErrors(prev => {
            const newErrors = {...prev};
            delete newErrors[name];
            return newErrors;
        });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-right">
      <h2 className="text-2xl font-bold text-center text-cyan-400 mb-6">
        {initialData ? 'تعديل الحجز' : 'إضافة حجز جديد'}
      </h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="customerName" className="block text-sm font-medium text-slate-300 mb-2">اسم الزبون</label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            className={`w-full bg-slate-700 border ${validationErrors.customerName ? 'border-red-500' : 'border-slate-600'} rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none`}
          />
          {validationErrors.customerName && <p className="text-red-400 text-sm mt-1">{validationErrors.customerName}</p>}
        </div>
        <div>
          <label htmlFor="phoneNumber" className="block text-sm font-medium text-slate-300 mb-2">رقم الهاتف</label>
          <input
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            className={`w-full bg-slate-700 border ${validationErrors.phoneNumber ? 'border-red-500' : 'border-slate-600'} rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none`}
            dir="ltr"
          />
          {validationErrors.phoneNumber && <p className="text-red-400 text-sm mt-1">{validationErrors.phoneNumber}</p>}
        </div>
        <div>
          <label htmlFor="weddingDate" className="block text-sm font-medium text-slate-300 mb-2">تاريخ العرس</label>
          <input
            type="date"
            id="weddingDate"
            name="weddingDate"
            value={formData.weddingDate}
            onChange={handleChange}
            className={`w-full bg-slate-700 border ${validationErrors.weddingDate ? 'border-red-500' : 'border-slate-600'} rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none`}
          />
          {validationErrors.weddingDate && <p className="text-red-400 text-sm mt-1">{validationErrors.weddingDate}</p>}
        </div>
        
        <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="suitType" className="block text-sm font-medium text-slate-300 mb-2">نوع البدلة</label>
              <select
                id="suitType"
                name="suitType"
                value={formData.suitType}
                onChange={handleChange}
                className={`w-full bg-slate-700 border ${validationErrors.suitType ? 'border-red-500' : 'border-slate-600'} rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none`}
              >
                {suitTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
               {validationErrors.suitType && <p className="text-red-400 text-sm mt-1">{validationErrors.suitType}</p>}
            </div>
            <div>
              <label htmlFor="size" className="block text-sm font-medium text-slate-300 mb-2">القياس</label>
              <select
                id="size"
                name="size"
                value={formData.size}
                onChange={handleChange}
                className={`w-full bg-slate-700 border ${validationErrors.size ? 'border-red-500' : 'border-slate-600'} rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none`}
              >
                {suitSizes.map(size => <option key={size} value={size}>{size}</option>)}
              </select>
              {validationErrors.size && <p className="text-red-400 text-sm mt-1">{validationErrors.size}</p>}
            </div>
        </div>

        <div>
          <label htmlFor="shoeSize" className="block text-sm font-medium text-slate-300 mb-2">قياس الحذاء (اختياري)</label>
          <select
            id="shoeSize"
            name="shoeSize"
            value={formData.shoeSize || ''}
            onChange={handleChange}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
          >
            <option value="">-- لا يوجد --</option>
            {shoeSizes.map(size => <option key={size} value={size}>{size}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="downPayment" className="block text-sm font-medium text-slate-300 mb-2">المبلغ المسبق</label>
              <input
                type="number"
                id="downPayment"
                name="downPayment"
                value={formData.downPayment}
                onChange={handleChange}
                min="0"
                className={`w-full bg-slate-700 border ${validationErrors.downPayment ? 'border-red-500' : 'border-slate-600'} rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none`}
              />
              {validationErrors.downPayment && <p className="text-red-400 text-sm mt-1">{validationErrors.downPayment}</p>}
            </div>
            <div>
              <label htmlFor="remainingAmount" className="block text-sm font-medium text-slate-300 mb-2">المبلغ الباقي</label>
              <input
                type="number"
                id="remainingAmount"
                name="remainingAmount"
                value={formData.remainingAmount}
                onChange={handleChange}
                min="0"
                className={`w-full bg-slate-700 border ${validationErrors.remainingAmount ? 'border-red-500' : 'border-slate-600'} rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none`}
              />
              {validationErrors.remainingAmount && <p className="text-red-400 text-sm mt-1">{validationErrors.remainingAmount}</p>}
            </div>
        </div>
      </div>
      
      <div className="pt-2">
        <label className="block text-sm font-medium text-slate-300 mb-2 text-center">المبلغ الإجمالي</label>
        <div className="w-full bg-slate-900/50 border border-slate-700 rounded-md p-3 text-cyan-300 font-bold text-lg text-center">
          {(Number(formData.downPayment) + Number(formData.remainingAmount)).toLocaleString()} درهم
        </div>
      </div>
      
       <div className="pt-2">
          <label htmlFor="reminderDays" className="block text-sm font-medium text-slate-300 mb-2">تذكير قبل (اختياري)</label>
          <select
            id="reminderDays"
            name="reminderDays"
            value={formData.reminderDays ?? 0}
            onChange={handleChange}
            className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
          >
            <option value="0">-- بدون تذكير --</option>
            <option value="1">يوم واحد</option>
            <option value="3">3 أيام</option>
            <option value="7">7 أيام</option>
          </select>
      </div>

      <div className="pt-2">
        <label htmlFor="notes" className="block text-sm font-medium text-slate-300 mb-2">ملاحظات</label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes || ''}
          onChange={handleChange}
          rows={3}
          placeholder="أضف أي تفاصيل أو طلبات خاصة هنا..."
          className="w-full bg-slate-700 border border-slate-600 rounded-md p-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
        />
      </div>

      {initialData && (
          <div className="pt-2 border-t border-slate-700">
             <label className="flex items-center gap-3 cursor-pointer p-2 rounded-md hover:bg-slate-700/50 w-fit">
                <input
                    type="checkbox"
                    name="returned"
                    checked={formData.returned || false}
                    onChange={handleChange}
                    className="form-checkbox h-5 w-5 bg-slate-600 border-slate-500 text-cyan-500 focus:ring-cyan-600 rounded"
                />
                <span className="text-sm font-medium text-slate-200">تم إرجاع البدلة</span>
            </label>
          </div>
      )}

      <div className="flex justify-end gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 bg-slate-600 hover:bg-slate-500 rounded-md transition-colors"
        >
          إلغاء
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 rounded-md transition-colors"
        >
          حفظ
        </button>
      </div>
    </form>
  );
};

export default ReservationForm;
