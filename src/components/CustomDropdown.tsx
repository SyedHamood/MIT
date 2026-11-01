import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface DropdownOption {
  value: string;
  label: string;
  description?: string;
  badge?: string;
}

interface CustomDropdownProps {
  label?: string;
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  label,
  options,
  value,
  onChange,
  error,
  required,
  disabled,
  id,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(opt => opt.value === value) || options[0];

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsOpen(prev => !prev);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        const currentIndex = options.findIndex(o => o.value === value);
        const nextIndex = (currentIndex + 1) % options.length;
        onChange(options[nextIndex].value);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        const currentIndex = options.findIndex(o => o.value === value);
        const prevIndex = (currentIndex - 1 + options.length) % options.length;
        onChange(options[prevIndex].value);
      }
    }
  };

  return (
    <div className="relative w-full" ref={dropdownRef} id={id}>
      {label && (
        <label className="block text-xs font-semibold text-[#141518] mb-1">
          {label} {required && <span className="text-[#c2593f]">*</span>}
        </label>
      )}

      {/* Dropdown Trigger Box */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(prev => !prev)}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full px-3.5 py-2.5 bg-white text-left text-xs transition flex items-center justify-between border cursor-pointer select-none ${
          error
            ? 'border-[#c2593f] text-[#141518] ring-1 ring-[#c2593f]'
            : isOpen
            ? 'border-[#141518] ring-1 ring-[#141518] text-[#141518]'
            : 'border-[#dedcd3] text-[#141518] hover:border-[#141518]'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <span className="truncate font-medium text-[#141518]">
          {selectedOption ? selectedOption.label : 'Select an option...'}
        </span>

        <span className="flex items-center gap-1.5 ml-2 shrink-0">
          {selectedOption?.badge && (
            <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 bg-[#eceae3] text-[#c2593f] border border-[#dedcd3]">
              {selectedOption.badge}
            </span>
          )}
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#57595d] transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[#c2593f]' : ''
            }`}
          />
        </span>
      </button>

      {/* Styled Dropdown Menu - Website Architecture Palette (NO DEFAULT OS BLUE) */}
      {isOpen && (
        <div
          role="listbox"
          tabIndex={-1}
          className="absolute z-50 w-full mt-1 bg-[#fcfbf9] border border-[#141518] shadow-xl py-1 text-xs max-h-60 overflow-y-auto overscroll-contain animate-in fade-in zoom-in-95 duration-100"
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <div
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition select-none ${
                  isSelected
                    ? 'bg-[#141518] text-[#f7f6f2] font-semibold'
                    : 'text-[#141518] hover:bg-[#eceae3] hover:text-[#c2593f]'
                }`}
              >
                <div className="flex flex-col min-w-0">
                  <span className="truncate">{option.label}</span>
                  {option.description && (
                    <span
                      className={`text-[10px] truncate ${
                        isSelected ? 'text-[#dedcd3]' : 'text-[#78766f]'
                      }`}
                    >
                      {option.description}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {option.badge && (
                    <span
                      className={`text-[9px] uppercase font-bold px-1.5 py-0.2 border ${
                        isSelected
                          ? 'border-[#c2593f] bg-[#c2593f] text-white'
                          : 'border-[#dedcd3] bg-white text-[#57595d]'
                      }`}
                    >
                      {option.badge}
                    </span>
                  )}
                  {isSelected && (
                    <Check className="w-3.5 h-3.5 text-[#c2593f] shrink-0" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {error && (
        <p className="mt-1 text-[11px] font-medium text-[#c2593f] flex items-center gap-1">
          <span>•</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
