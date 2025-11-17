import React from 'react';
import { motion } from 'framer-motion';

interface ChartData {
  month: string;
  earnings: number;
}

const MOCK_EARNINGS: ChartData[] = [
  { month: 'Fev', earnings: 55000 },
  { month: 'Mar', earnings: 78000 },
  { month: 'Abr', earnings: 62000 },
  { month: 'Mai', earnings: 95000 },
  { month: 'Jun', earnings: 81000 },
  { month: 'Jul', earnings: 115000 },
];

const EarningsChart: React.FC = () => {
  const maxEarning = Math.max(...MOCK_EARNINGS.map(d => d.earnings), 1); // Avoid division by zero

  return (
    <div className="bg-dark-secondary rounded-lg p-4 h-56 flex flex-col">
        <div className="flex-grow flex items-end justify-around gap-2 pt-4">
            {MOCK_EARNINGS.map((data, index) => {
                 const barHeight = (data.earnings / maxEarning) * 100;
                 return (
                    <div key={index} className="flex flex-col items-center w-full h-full" title={`${new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' }).format(data.earnings)}`}>
                         <div className="relative flex-grow flex items-end w-1/2">
                            <motion.div
                                className="w-full bg-tulu-blue rounded-t-md"
                                initial={{ height: 0 }}
                                animate={{ height: `${barHeight}%` }}
                                transition={{ type: 'spring', stiffness: 100, damping: 12, delay: index * 0.1 }}
                             />
                         </div>
                         <span className="text-xs text-text-secondary mt-2">{data.month}</span>
                    </div>
                 );
            })}
        </div>
    </div>
  );
};

export default EarningsChart;
