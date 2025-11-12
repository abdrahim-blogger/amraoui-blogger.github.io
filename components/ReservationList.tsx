
import React, { useState, useEffect } from 'react';
import { Reservation, Filters } from '../types';
import ReservationItem from './ReservationItem';
import { SortIcon } from './icons/SortIcon';
import { SearchIcon } from './icons/SearchIcon';
import ReservationFilters from './ReservationFilters';


type SortKey = 'weddingDate' | 'suitType' | 'shoeSize';
interface SortConfig {
  key: SortKey;
  direction: 'ascending' | 'descending';
}

interface ReservationListProps {
  reservations: Reservation[];
  onEdit: (reservation: Reservation) => void;
  onDelete: (id: string) => void;
  onSort: (key: SortKey) => void;
  sortConfig: SortConfig;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
  allSuitTypes: string[];
}

const ReservationList: React.FC<ReservationListProps> = ({ reservations, onEdit, onDelete, onSort, sortConfig, searchTerm, onSearchChange, filters, onFilterChange, allSuitTypes }) => {
  const [highlightedCol, setHighlightedCol] = useState<SortKey | null>(null);
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);

  // Debounce the search input to avoid re-rendering on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(localSearchTerm);
    }, 300); // 300ms delay

    return () => {
      clearTimeout(timer);
    };
  }, [localSearchTerm, onSearchChange]);
  
  // Effect to trigger highlight animation on sort
  useEffect(() => {
    setHighlightedCol(sortConfig.key);
    const timer = setTimeout(() => {
      setHighlightedCol(null);
    }, 1000); // Duration should match the animation duration
    return () => clearTimeout(timer);
  }, [sortConfig]);

  const formatDateHeader = (dateStr: string) => {
      const date = new Date(dateStr);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      if (date.getTime() === today.getTime()) return "اليوم";
      if (date.getTime() === tomorrow.getTime()) return "غداً";

      return date.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const renderList = () => {
    if (reservations.length === 0) {
      return (
        <div className="text-center py-16 px-6">
          <h2 className="text-2xl font-semibold text-slate-400">
            {searchTerm || filters.dateFrom || filters.suitTypes.length > 0 ? 'لا توجد حجوزات مطابقة' : 'لا توجد حجوزات حالياً'}
          </h2>
          <p className="mt-2 text-slate-500">
            {searchTerm || filters.dateFrom || filters.suitTypes.length > 0 ? 'حاول تعديل معايير البحث أو التصفية.' : 'قم بإضافة حجز جديد للبدء.'}
          </p>
        </div>
      );
    }

    const tableHeader = (
         <thead className="bg-slate-900/50">
            <tr>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider">اسم الزبون</th>
              <th scope="col" className={`px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider ${highlightedCol === 'weddingDate' ? 'animate-highlight' : ''}`}>
                <button onClick={() => onSort('weddingDate')} className="group flex items-center gap-1 hover:text-cyan-400 transition-colors">
                    <span>تاريخ العرس</span>
                    <SortIcon sortKey="weddingDate" currentSortKey={sortConfig.key} direction={sortConfig.direction} />
                  </button>
              </th>
              <th scope="col" className={`px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider ${highlightedCol === 'suitType' ? 'animate-highlight' : ''}`}>
                <button onClick={() => onSort('suitType')} className="group flex items-center gap-1 hover:text-cyan-400 transition-colors">
                    <span>نوع البدلة</span>
                    <SortIcon sortKey="suitType" currentSortKey={sortConfig.key} direction={sortConfig.direction} />
                  </button>
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider">القياس</th>
              <th scope="col" className={`px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider ${highlightedCol === 'shoeSize' ? 'animate-highlight' : ''}`}>
                <button onClick={() => onSort('shoeSize')} className="group flex items-center gap-1 hover:text-cyan-400 transition-colors">
                    <span>قياس الحذاء</span>
                    <SortIcon sortKey="shoeSize" currentSortKey={sortConfig.key} direction={sortConfig.direction} />
                  </button>
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider">رقم الهاتف</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider">حالة الإرجاع</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider">المبلغ المتبقي</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider">ملاحظات</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider">تذكير</th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-300 uppercase tracking-wider">إجراءات</th>
            </tr>
          </thead>
    );

    // Grouped rendering when sorted by date
    if (sortConfig.key === 'weddingDate') {
      let lastDate: string | null = null;
      return (
        <>
          <div className="overflow-x-auto hidden lg:block">
            <table className="min-w-full">
              {tableHeader}
              <tbody className="divide-y divide-slate-700">
                {reservations.map((reservation) => {
                  const showHeader = reservation.weddingDate !== lastDate;
                  lastDate = reservation.weddingDate;
                  return (
                    <React.Fragment key={reservation.id}>
                      {showHeader && (
                        <tr className="bg-slate-800/70 sticky top-0 z-10">
                          <th colSpan={11} className="px-6 py-2 text-right text-sm font-bold text-cyan-300 tracking-wider">
                            {formatDateHeader(reservation.weddingDate)}
                          </th>
                        </tr>
                      )}
                      <ReservationItem reservation={reservation} onEdit={onEdit} onDelete={onDelete} isTableView={true} highlightedCol={highlightedCol} />
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="lg:hidden p-4">
             <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                      <label htmlFor="sort-select" className="text-sm text-slate-400">ترتيب حسب:</label>
                      <select
                          id="sort-select"
                          value={sortConfig.key}
                          onChange={(e) => onSort(e.target.value as SortKey)}
                          className="bg-slate-700 border border-slate-600 rounded-md py-1 px-2 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                      >
                          <option value="weddingDate">تاريخ العرس</option>
                          <option value="suitType">نوع البدلة</option>
                          <option value="shoeSize">قياس الحذاء</option>
                      </select>
                  </div>
                  <button
                      onClick={() => onSort(sortConfig.key)}
                      className="p-2 bg-slate-700 rounded-md hover:bg-slate-600 transition-colors"
                      aria-label="Toggle sort direction"
                  >
                      {sortConfig.direction === 'ascending' ? (
                          <svg className="h-5 w-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                          </svg>
                      ) : (
                          <svg className="h-5 w-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                      )}
                  </button>
              </div>
              <div className="space-y-4">
                {reservations.map((reservation, index) => {
                   const prevReservation = index > 0 ? reservations[index - 1] : null;
                   const showHeader = !prevReservation || prevReservation.weddingDate !== reservation.weddingDate;
                  return (
                    <div key={reservation.id}>
                       {showHeader && (
                          <h3 className="text-lg font-semibold text-cyan-300 mt-6 mb-3 pb-2 border-b border-slate-700 first:mt-0">
                            {formatDateHeader(reservation.weddingDate)}
                          </h3>
                        )}
                      <ReservationItem reservation={reservation} onEdit={onEdit} onDelete={onDelete} isTableView={false} highlightedCol={null} />
                    </div>
                  )
                })}
              </div>
          </div>
        </>
      );
    }

    // Flat list rendering for other sort criteria
    return (
      <>
        <div className="overflow-x-auto hidden lg:block">
          <table className="min-w-full divide-y divide-slate-700">
            {tableHeader}
            <tbody className="divide-y divide-slate-700">
              {reservations.map((reservation) => (
                <ReservationItem key={reservation.id} reservation={reservation} onEdit={onEdit} onDelete={onDelete} isTableView={true} highlightedCol={highlightedCol} />
              ))}
            </tbody>
          </table>
        </div>

        <div className="lg:hidden p-4">
          <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                  <label htmlFor="sort-select" className="text-sm text-slate-400">ترتيب حسب:</label>
                  <select
                      id="sort-select"
                      value={sortConfig.key}
                      onChange={(e) => onSort(e.target.value as SortKey)}
                      className="bg-slate-700 border border-slate-600 rounded-md py-1 px-2 text-white text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
                  >
                      <option value="weddingDate">تاريخ العرس</option>
                      <option value="suitType">نوع البدلة</option>
                      <option value="shoeSize">قياس الحذاء</option>
                  </select>
              </div>
              <button
                  onClick={() => onSort(sortConfig.key)}
                  className="p-2 bg-slate-700 rounded-md hover:bg-slate-600 transition-colors"
                  aria-label="Toggle sort direction"
              >
                  {sortConfig.direction === 'ascending' ? (
                      <svg className="h-5 w-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                  ) : (
                      <svg className="h-5 w-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                  )}
              </button>
          </div>
          <div className="space-y-4">
            {reservations.map((reservation) => (
                <ReservationItem key={reservation.id} reservation={reservation} onEdit={onEdit} onDelete={onDelete} isTableView={false} highlightedCol={null} />
            ))}
          </div>
        </div>
      </>
    );
  };
  
  return (
    <div className="bg-slate-800 rounded-lg shadow-xl">
       <style>{`
        @keyframes highlight-col {
          from { background-color: rgba(34, 211, 238, 0.15); }
          to { background-color: transparent; }
        }
        .animate-highlight {
          animation: highlight-col 1s ease-out;
        }
      `}</style>
      <div className="p-4 border-b border-slate-700">
        <ReservationFilters 
          filters={filters}
          onFilterChange={onFilterChange}
          allSuitTypes={allSuitTypes}
        />
        <div className="relative mt-4">
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <SearchIcon />
          </div>
          <input
            type="search"
            placeholder="ابحث حسب اسم الزبون، النوع، القياس، أو الهاتف..."
            value={localSearchTerm}
            onChange={(e) => setLocalSearchTerm(e.target.value)}
            className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 pr-10 pl-4 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none"
            />
        </div>
      </div>
      {renderList()}
    </div>
  );
};

export default ReservationList;