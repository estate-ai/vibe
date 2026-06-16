'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { mockDistricts, District } from '../fixture/districts';
import { MapPin } from 'lucide-react';

export function MapWidget({ onDistrictClick }: { onDistrictClick: (district: District) => void }) {
  return (
    <div className="relative w-full h-full bg-gray-50 overflow-hidden rounded-2xl border border-gray-200">
      {/* Mock Map Background Grid */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #9ca3af 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />
      
      {/* Mock Map Features (Roads/Rivers) */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M0,50 Q25,30 50,50 T100,50" stroke="#3b82f6" strokeWidth="2" fill="none" />
        <path d="M30,0 L40,100" stroke="#9ca3af" strokeWidth="4" fill="none" />
        <path d="M0,70 L100,30" stroke="#9ca3af" strokeWidth="4" fill="none" />
      </svg>

      {/* District Pins */}
      {mockDistricts.map((district) => (
        <motion.div
          key={district.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
          style={{
            left: `${district.coordinates.x}%`,
            top: `${district.coordinates.y}%`,
          }}
          whileHover={{ scale: 1.1, zIndex: 10 }}
          onClick={() => onDistrictClick(district)}
        >
          <div className="relative flex flex-col items-center">
            <div className="bg-white px-2 py-1 rounded-md shadow-sm border border-gray-200 text-xs font-semibold text-gray-800 mb-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {district.name}
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shadow-md border-2 border-white group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <MapPin size={20} />
            </div>
            <div className="absolute top-1/2 left-1/2 w-12 h-12 -translate-x-1/2 -translate-y-1/2 bg-blue-400/20 rounded-full animate-ping pointer-events-none" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
