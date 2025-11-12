
import React, { useState, useRef, useEffect } from 'react';
import { Filters } from '../types';
import { FilterIcon } from './icons/FilterIcon';
import { XIcon } from './icons/XIcon';
import { ChevronDownIcon } from './icons/ChevronDownIcon';

interface ReservationFiltersProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  allSuitTypes: string[];
}

const ReservationFilters: React.FC<ReservationFiltersProps> = ({ filters, onFilterChange, allSuitTypes }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isSuitTypeDropdownOpen, setIsSuitTypeDropdownOpen] = useState(false);
  const suitTypeDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suitTypeDropdownRef.current && !suitTypeDropdownRef.current.contains(event.target as Node)) {
        setIsSuitTypeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSuitTypeChange = (suitType: string) => {
    const newSuitTypes = filters.suitTypes.includes(suitType)
      ? filters.suitTypes.filter(st => st !== suitType)
      : [...filters.suitTypes, suitType];
    onFilterChange({ ...filters, suitTypes: newSuitTypes });
  };
  
  const handleResetFilters = () => {
    onFilterChange({
      dateFrom: '',
      dateTo: '',
      suitTypes: [],
      paymentStatus: 'all',
    });
  };

  const getSuitTypeButtonText = () => {
    if (filters.suitTypes.length === 0 || filters.suitTypes.length === allSuitTypes.length) {
      return 'كل الأنواع';
    }
    if (filters.suitTypes.length === 1) {
      return filters.suitTypes[0];
    }
    return `${filters.suitTypes.length} أنواع مختارة`;
  };

  const inputStyles = "w-full bg-slate-700 border border-slate-600 rounded-md p-2 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none";

  return (
    <div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors w-full justify-between p-1"
        aria-expanded={isExpanded}
        aria-controls="filter-panel"
      >
        <div className="flex items-center gap-2">
            <FilterIcon />
            <span>تصفية الحجوزات</span>
        </div>
        <ChevronDownIcon className={`h-5 w-5 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
      </button>

      {isExpanded && (
        <div id="filter-panel" className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-right animate-fade-in">
          {/* Date Range */}
          <div className="sm:col-span-2 lg:col-span-2 grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="dateFrom" className="block text-xs font-medium text-slate-400 mb-1">من تاريخ</label>
              <input type="date" id="dateFrom" value={filters.dateFrom} onChange={e => onFilterChange({...filters, dateFrom: e.target.value})} className={inputStyles} />
            </div>
            <div>
              <label htmlFor="dateTo" className="block text-xs font-medium text-slate-400 mb-1">إلى تاريخ</label>
              <input type="date" id="dateTo" value={filters.dateTo} onChange={e => onFilterChange({...filters, dateTo: e.target.value})} className={inputStyles} />
            </div>
          </div>

          {/* Suit Type */}
          <div className="relative" ref={suitTypeDropdownRef}>
            <label className="block text-xs font-medium text-slate-400 mb-1">نوع البدلة</label>
            <button onClick={() => setIsSuitTypeDropdownOpen(!isSuitTypeDropdownOpen)} className={`${inputStyles} flex justify-between items-center text-right`}>
              <span className="truncate">{getSuitTypeButtonText()}</span>
              <ChevronDownIcon className="h-4 w-4 text-slate-400" />
            </button>
            {isSuitTypeDropdownOpen && (
              <div className="absolute z-10 mt-1 w-full bg-slate-700 border border-slate-600 rounded-md shadow-lg">
                <div className="flex justify-between items-center p-2 border-b border-slate-600">
                    <button 
                        onClick={() => onFilterChange({ ...filters, suitTypes: allSuitTypes })}
                        className="text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors px-2 py-1 rounded hover:bg-slate-600"
                    >
                        تحديد الكل
                    </button>
                    <button 
                        onClick={() => onFilterChange({ ...filters, suitTypes: [] })}
                        className="text-xs font-medium text-slate-400 hover:text-white transition-colors px-2 py-1 rounded hover:bg-slate-600"
                    >
                        إلغاء تحديد الكل
                    </button>
                </div>
                <div className="max-h-60 overflow-y-auto">
                    {allSuitTypes.map(suitType => (
                      <label key={suitType} className="flex items-center gap-x-2 p-2 hover:bg-slate-600 cursor-pointer text-sm text-white">
                        <input type="checkbox" checked={filters.suitTypes.includes(suitType)} onChange={() => handleSuitTypeChange(suitType)} className="form-checkbox bg-slate-800 border-slate-500 text-cyan-500 focus:ring-cyan-600 h-4 w-4 rounded"/>
                        <span>{suitType}</span>
                      </label>
                    ))}
                </div>
              </div>
            )}
          </div>

          {/* Payment Status */}
          <div>
            <label htmlFor="paymentStatus" className="block text-xs font-medium text-slate-400 mb-1">حالة الدفع</label>
            <select id="paymentStatus" value={filters.paymentStatus} onChange={e => onFilterChange({...filters, paymentStatus: e.target.value as any})} className={inputStyles}>
              <option value="all">الكل</option>
              <option value="paid">مدفوع بالكامل</option>
              <option value="partial">دفع جزئي</option>
            </select>
          </div>
          
          {/* Reset Button */}
          <div className="flex items-end justify-start sm:col-span-2 lg:col-span-4">
             <button onClick={handleResetFilters} className="flex items-center gap-1 text-xs text-slate-400 hover:text-red-400 transition-colors p-2 rounded-md hover:bg-slate-700/50">
               <XIcon />
               <span>إعادة تعيين الفلاتر</span>
             </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default ReservationFilters;
