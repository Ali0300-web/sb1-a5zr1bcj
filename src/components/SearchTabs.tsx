import { useState } from 'react';
import { Plane, Train, Building2, Car } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

const tabs = [
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'trains', label: 'Trains', icon: Train },
  { id: 'hotels', label: 'Hotels', icon: Building2 },
  { id: 'cabs', label: 'Cabs', icon: Car },
];

export function SearchTabs() {
  const [activeTab, setActiveTab] = useState('flights');

  return (
    <div className="relative">
      <div className="flex space-x-1 rounded-xl bg-gray-100/90 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'relative flex items-center space-x-2 rounded-lg px-3 py-2 text-sm font-medium transition-all',
              activeTab === tab.id
                ? 'text-gray-900'
                : 'hover:bg-white/10 text-gray-600'
            )}
          >
            <tab.icon className="h-4 w-4" />
            <span>{tab.label}</span>
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-white rounded-lg shadow-sm"
                style={{ zIndex: -1 }}
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}