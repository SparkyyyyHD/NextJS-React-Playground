'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function Dropdown({label, options, color, backgroundColor}: {label: string, options: string[], color: string, backgroundColor: string}) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-white/20 hover:scale-105 flex items-center gap-2"
                style={{ color, backgroundColor: isOpen ? 'rgba(255, 255, 255, 0.1)' : 'transparent' }}
            >
                {label}
                <svg
                    className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Animated Dropdown Menu */}
            <div
                className={`absolute top-full mt-2 right-0 min-w-[200px] rounded-lg shadow-xl overflow-hidden transition-all duration-300 ease-in-out z-50 ${
                    isOpen 
                        ? 'opacity-100 translate-y-0 pointer-events-auto' 
                        : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
                style={{ backgroundColor: backgroundColor === 'gray-800' ? '#1f2937' : backgroundColor }}
            >
                {options.map((option, index) => (
                    <Link
                        key={option}
                        href={`/quotes/${option.toLowerCase()}`}
                        className="dropdown-item block px-4 py-2 transition-all duration-200 border-b border-white/5 last:border-b-0 z-50"
                        style={{ 
                            color,
                            animationDelay: `${index * 30}ms`,
                            animation: isOpen ? 'slideIn 0.3s ease-out forwards' : 'none'
                        }}
                    >
                        {option}
                    </Link>
                ))}
            </div>

            <style jsx>{`
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateX(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
                
                .dropdown-item {
                    text-decoration: none;
                }
                
                .dropdown-item:hover {
                    background-color: rgba(255, 255, 255, 0.2) !important;
                    padding-left: 1.5rem !important;
                    color: #93c5fd !important;
                }
            `}</style>
        </div>
    )
}