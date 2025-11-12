import React from 'react';
import Modal from './Modal';

interface FinancialReportItem {
    period: string;
    income: number;
    expense: number;
    profit: number;
}
interface ReportsData {
  suitTypeReport: [string, number][];
  suitSizeReport: [string, number][];
  shoeSizeReport: [string, number][];
  monthlyReservationReport: [string, number][];
  yearlyFinancialReport: FinancialReportItem[];
  monthlyFinancialReport: FinancialReportItem[];
}

interface ReportsModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ReportsData;
}

interface ReportSectionProps {
  title: string;
  reportData: [string, number][];
  unit: string;
}

const ReportSection: React.FC<ReportSectionProps> = ({ title, reportData, unit }) => {
  const maxValue = reportData.length > 0 ? reportData[0][1] : 0;

  return (
    <div>
      <h3 className="text-lg font-semibold text-cyan-400 mb-3">{title}</h3>
      {reportData.length === 0 ? (
        <p className="text-slate-500">لا توجد بيانات لعرضها.</p>
      ) : (
        <ul className="space-y-3">
          {reportData.map(([item, count]) => (
            <li key={item}>
              <div className="flex justify-between items-center mb-1 text-sm">
                <span className="text-slate-300">{item}</span>
                <span className="font-semibold text-white">{count} {unit}</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2.5">
                <div 
                  className="bg-cyan-500 h-2.5 rounded-full" 
                  style={{ width: `${maxValue > 0 ? (count / maxValue) * 100 : 0}%` }}
                ></div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const FinancialReportTable: React.FC<{ title: string; data: FinancialReportItem[] }> = ({ title, data }) => (
    <div>
        <h3 className="text-lg font-semibold text-cyan-400 mb-3">{title}</h3>
        {data.length === 0 ? (
            <p className="text-slate-500">لا توجد بيانات مالية لعرضها.</p>
        ) : (
            <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-right">
                    <thead className="bg-slate-700/50">
                        <tr>
                            <th className="p-2">الفترة</th>
                            <th className="p-2">الدخل</th>
                            <th className="p-2">المصروفات</th>
                            <th className="p-2">صافي الربح</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700">
                        {data.map(({ period, income, expense, profit }) => (
                            <tr key={period}>
                                <td className="p-2 font-medium text-slate-300">{period}</td>
                                <td className="p-2 text-green-400">{income.toLocaleString()} درهم</td>
                                <td className="p-2 text-red-400">{expense.toLocaleString()} درهم</td>
                                <td className={`p-2 font-bold ${profit >= 0 ? 'text-cyan-300' : 'text-amber-400'}`}>
                                    {profit.toLocaleString()} درهم
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
    </div>
);


const ReportsModal: React.FC<ReportsModalProps> = ({ isOpen, onClose, data }) => {
  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="space-y-6 text-right">
        <h2 className="text-2xl font-bold text-center text-white mb-6">
          تقارير وتحليلات
        </h2>

        <div className="space-y-8 max-h-[70vh] overflow-y-auto p-2">
           <FinancialReportTable title="الملخص المالي السنوي" data={data.yearlyFinancialReport} />
           <FinancialReportTable title="الملخص المالي الشهري" data={data.monthlyFinancialReport} />
          <ReportSection 
            title="الحجوزات حسب نوع البدلة"
            reportData={data.suitTypeReport}
            unit="حجز"
          />
          <ReportSection 
            title="الحجوزات حسب قياس البدلة"
            reportData={data.suitSizeReport}
            unit="حجز"
          />
          <ReportSection 
            title="الحجوزات حسب قياس الحذاء"
            reportData={data.shoeSizeReport}
            unit="حجز"
          />
          <ReportSection 
            title="الحجوزات حسب الشهر"
            reportData={data.monthlyReservationReport}
            unit="حجز"
          />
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

export default ReportsModal;