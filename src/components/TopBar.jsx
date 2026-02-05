import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import mohamedImg from '../assets/mohamed.jpg';

const TopBar = () => {
    return (
        <header className="bg-white px-8 py-4 flex items-center justify-between border-b border-gray-100">
            {/* Search */}
            <div className="relative w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search" 
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-slate-300"
                />
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-6">
                <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                <div 
                    style={{
                        width: '128px',
                        height: '32px',
                        borderRadius: '30px',
                        backgroundColor: '#F9FAFA',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        paddingLeft: '4px' // 24px img + 4px padding + 8px gap = 36px offset for text (matches 1324-1288)
                    }}
                >
                    <div className="w-6 h-6 rounded-full bg-slate-200 overflow-hidden shrink-0">
                        <img src={mohamedImg} alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex items-center gap-2 cursor-pointer flex-1">
                        <span 
                            style={{
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 500,
                                fontSize: '12px',
                                lineHeight: '16px',
                                color: '#23252A',
                                textTransform: 'capitalize'
                            }}
                        >
                            Mohamed
                        </span>
                        <ChevronDown size={16} className="text-gray-400 ml-auto mr-2" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default TopBar;
