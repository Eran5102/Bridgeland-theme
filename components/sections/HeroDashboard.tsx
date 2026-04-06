'use client';

import { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Check,
  Clock,
  Loader2,
  TrendingUp,
} from 'lucide-react';

export default function HeroDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Start animation after a brief delay for mount
    const timer = setTimeout(() => setAnimate(true), 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 relative overflow-hidden"
      style={{ animation: 'dashboardFloat 8s ease-in-out infinite' }}
    >
      {/* Dashboard Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center">
          <div className="bg-maroon/10 rounded-full p-2 mr-3">
            <BarChart3 className="w-5 h-5 text-maroon" />
          </div>
          <div>
            <h5 className="font-semibold text-gray-900 text-sm">409A Valuation Dashboard</h5>
            <span className="text-xs text-gray-400">Live Analytics</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full bg-green-500"
            style={{ animation: 'livePulse 2s ease-in-out infinite' }}
          />
          <span className="text-xs font-semibold text-green-600">LIVE</span>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-3 gap-2 mb-5">
        <div
          className="rounded-lg p-3 text-white"
          style={{
            background: 'linear-gradient(135deg, #800000 0%, #600000 100%)',
            animationName: animate ? 'slideInUp' : undefined,
            animationDuration: '0.8s',
            animationTimingFunction: 'ease-out',
            animationFillMode: 'forwards',
            animationDelay: '0.2s',
            opacity: animate ? undefined : 0,
          }}
        >
          <div className="text-[11px] opacity-75 mb-1">Enterprise Value</div>
          <div className="text-lg font-bold">{animate ? '$15.7M' : '$0M'}</div>
        </div>
        <div
          className="bg-green-600 rounded-lg p-3 text-white"
          style={{
            animationName: animate ? 'slideInUp' : undefined,
            animationDuration: '0.8s',
            animationTimingFunction: 'ease-out',
            animationFillMode: 'forwards',
            animationDelay: '0.4s',
            opacity: animate ? undefined : 0,
          }}
        >
          <div className="text-[11px] opacity-75 mb-1">Growth Rate</div>
          <div className="text-lg font-bold">{animate ? '+34.2%' : '+0%'}</div>
        </div>
        <div
          className="bg-sky-600 rounded-lg p-3 text-white"
          style={{
            animationName: animate ? 'slideInUp' : undefined,
            animationDuration: '0.8s',
            animationTimingFunction: 'ease-out',
            animationFillMode: 'forwards',
            animationDelay: '0.6s',
            opacity: animate ? undefined : 0,
          }}
        >
          <div className="text-[11px] opacity-75 mb-1">Multiple</div>
          <div className="text-lg font-bold">{animate ? '8.3x' : '0x'}</div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="mb-5">
        <div className="flex items-center justify-between mb-2">
          <h6 className="text-sm font-semibold text-gray-900">Valuation Methodology</h6>
          <span className="text-xs text-gray-400">DCF + Market Approach</span>
        </div>
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-end justify-around h-[100px]">
            {[
              { label: 'DCF', height: '60%', color: 'bg-maroon', delay: '0s' },
              { label: 'Market', height: '80%', color: 'bg-green-600', delay: '0.3s' },
              { label: 'Asset', height: '45%', color: 'bg-yellow-500', delay: '0.6s' },
              { label: 'Final', height: '90%', color: 'bg-sky-500', delay: '0.9s' },
            ].map((bar) => (
              <div key={bar.label} className="w-[20%] h-full flex flex-col justify-end items-center">
                <div
                  className={`${bar.color} rounded-t w-full transition-all duration-[2s] ease-out`}
                  style={{ height: animate ? bar.height : '0%', transitionDelay: bar.delay }}
                />
                <span className="text-xs text-gray-500 mt-1">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-semibold text-gray-700">Analysis Progress</span>
          <span className="text-xs font-semibold text-maroon">{animate ? '87%' : '0%'}</span>
        </div>
        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-maroon rounded-full transition-all duration-[3s] ease-out"
            style={{ width: animate ? '87%' : '0%' }}
          />
        </div>
      </div>

      {/* Status Indicators */}
      <div className="flex justify-between">
        <div className="flex flex-col items-center">
          <div className="bg-green-100 rounded-full p-1.5 mb-1">
            <Check className="w-3.5 h-3.5 text-green-600" />
          </div>
          <span className="text-[10px] text-gray-500">Data Validated</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-maroon/10 rounded-full p-1.5 mb-1">
            <Loader2 className="w-3.5 h-3.5 text-maroon animate-spin" />
          </div>
          <span className="text-[10px] text-gray-500">Processing</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="bg-yellow-100 rounded-full p-1.5 mb-1">
            <Clock className="w-3.5 h-3.5 text-yellow-600" />
          </div>
          <span className="text-[10px] text-gray-500">Pending Review</span>
        </div>
      </div>

      {/* Inline CSS animations */}
      <style>{`
        @keyframes dashboardFloat {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-8px) scale(1.01); }
        }
        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.3); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
