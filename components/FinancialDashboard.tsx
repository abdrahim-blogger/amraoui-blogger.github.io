import React from 'react';
import { TrendingUpIcon } from './icons/TrendingUpIcon';
import { TrendingDownIcon } from './icons/TrendingDownIcon';
import { ScaleIcon } from './icons/ScaleIcon';


interface FinancialDashboardProps {
  totalIncome: number;
  totalExpenditure: number;
  netProfit: number;
}

const StatCard: React.FC<{ title: string; amount: number; icon: React.ReactNode; colorClass: string }> = ({ title, amount, icon, colorClass }) => (
  <div className="bg-slate-800 p-6 rounded-xl shadow-lg flex items-center space-x-4 space-x-reverse transform transition-transform hover:scale-105 duration-300">
    <div className={`bg-slate-900/50 p-4 rounded-full`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-slate-400">{title}</p>
      <p className={`text-2xl font-bold ${colorClass}`}>{amount.toLocaleString()} درهم</p>
    </div>
  </div>
);


const FinancialDashboard: React.FC<FinancialDashboardProps> = ({ totalIncome, totalExpenditure, netProfit }) => {
  return (
    <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <StatCard 
        title="إجمالي الدخل" 
        amount={totalIncome} 
        icon={<TrendingUpIcon />}
        colorClass="text-green-400" 
      />
      <StatCard 
        title="إجمالي المصروفات" 
        amount={totalExpenditure} 
        icon={<TrendingDownIcon />}
        colorClass="text-red-400"
      />
      <StatCard 
        title="صافي الربح" 
        amount={netProfit} 
        icon={<ScaleIcon />}
        colorClass={netProfit >= 0 ? "text-cyan-300" : "text-amber-400"}
      />
    </div>
  );
};

export default FinancialDashboard;