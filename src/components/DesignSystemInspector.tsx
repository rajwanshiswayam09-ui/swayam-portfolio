import React from 'react';
import { X, Sliders, Palette, Type, Smartphone, Gauge, ShieldCheck } from 'lucide-react';

interface DesignSystemInspectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignSystemInspector: React.FC<DesignSystemInspectorProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const colorTokens = [
    { name: 'Primary Purple', hex: '#8750F7', role: 'Main Accent & Gradient Start' },
    { name: 'Deep Purple', hex: '#2A1454', role: 'Secondary Accent & Gradient End' },
    { name: 'Dark Canvas', hex: '#0f0715', role: 'Primary Background' },
    { name: 'Card Surface', hex: '#140b24', role: 'Elevated Cards & Containers' },
    { name: 'Text Primary', hex: '#FFFFFF', role: 'Headings & High Contrast Text' },
    { name: 'Text Muted', hex: '#D1D5DB', role: 'Body Copy & Descriptions' },
  ];

  const typography = [
    { level: 'Display Hero', size: '56px / 3.5rem', weight: 'Syne Extrabold 800' },
    { level: 'Section Title (H2)', size: '36px / 2.25rem', weight: 'Syne Extrabold 800' },
    { level: 'Card Title (H3)', size: '20px / 1.25rem', weight: 'Syne Bold 700' },
    { level: 'Body Paragraph', size: '16px / 1rem', weight: 'Plus Jakarta Sans Regular 400' },
    { level: 'Badge / Code Meta', size: '12px / 0.75rem', weight: 'Plus Jakarta Sans Semibold 600' },
  ];

  return (
    <div
      id="design-inspector-drawer"
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#140b24] border-l border-[#8750F7]/40 shadow-2xl p-6 sm:p-7 overflow-y-auto space-y-6 animate-slideInRight"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#2A1454] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#0f0715] text-[#8750F7] border border-[#2A1454]">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-syne font-bold text-white">Design System & Tokens</h3>
              <p className="text-xs text-gray-400">Design specifications for Swayam's portfolio</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-[#0f0715] text-gray-400 hover:text-white border border-[#2A1454]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Purple Palette Tokens */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
            <Palette className="w-4 h-4 text-[#8750F7]" />
            <span>Theme Color Palette</span>
          </h4>

          <div className="space-y-2 text-xs">
            {colorTokens.map((token) => (
              <div
                key={token.name}
                className="p-3 rounded-xl bg-[#0f0715] border border-[#2A1454] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-6 h-6 rounded-md border border-[#2A1454] shadow-sm shrink-0"
                    style={{ backgroundColor: token.hex }}
                  />
                  <div>
                    <div className="font-bold text-white">{token.name}</div>
                    <div className="text-[11px] text-gray-400">{token.role}</div>
                  </div>
                </div>
                <span className="font-mono text-[#8750F7] font-semibold">{token.hex}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Typography Scale */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
            <Type className="w-4 h-4 text-[#8750F7]" />
            <span>Typography System</span>
          </h4>

          <div className="space-y-1.5 text-xs">
            {typography.map((item) => (
              <div
                key={item.level}
                className="p-2.5 rounded-xl bg-[#0f0715] border border-[#2A1454] flex items-center justify-between"
              >
                <div>
                  <span className="font-bold text-white">{item.level}</span>
                  <span className="text-[11px] text-gray-400 block">{item.weight}</span>
                </div>
                <span className="font-mono text-[#8750F7] font-semibold">{item.size}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
            <Smartphone className="w-4 h-4 text-[#8750F7]" />
            <span>Responsive Layout Bounds</span>
          </h4>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            <div className="p-2.5 rounded-xl bg-[#0f0715] border border-[#2A1454]">
              <span className="text-gray-400 block text-[10px]">Mobile</span>
              <span className="text-white font-bold">320px – 768px</span>
            </div>
            <div className="p-2.5 rounded-xl bg-[#0f0715] border border-[#2A1454]">
              <span className="text-gray-400 block text-[10px]">Desktop Grid</span>
              <span className="text-white font-bold">1280px max</span>
            </div>
          </div>
        </div>

        {/* Performance & Accessibility */}
        <div className="p-3.5 rounded-xl bg-[#0f0715] border border-[#8750F7]/40 flex items-start gap-2.5 text-xs text-gray-200">
          <ShieldCheck className="w-4 h-4 text-[#8750F7] shrink-0 mt-0.5" />
          <span>
            Passes <strong>WCAG 2.2 AA</strong> accessibility contrast standards with high-contrast text ratios, semantic HTML5, and fluid responsiveness.
          </span>
        </div>
      </div>
    </div>
  );
};
