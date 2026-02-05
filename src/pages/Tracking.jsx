import React, { useState } from 'react';
import { trackingData } from '../data/mockData';
import { Search, Filter, MoreHorizontal, Download } from 'lucide-react';
import clsx from 'clsx';

const StatusBadge = ({ status }) => {
    const styles = {
        'Completed': 'bg-green-100 text-green-800',
        'In Progress': 'bg-blue-100 text-blue-800',
        'Pending': 'bg-gray-100 text-gray-800',
        'Under Review': 'bg-purple-100 text-purple-800',
    };
    return (
        <span className={clsx("px-2.5 py-0.5 rounded-full text-xs font-medium", styles[status] || styles['Pending'])}>
            {status}
        </span>
    );
};

const PriorityBadge = ({ priority }) => {
    const styles = {
        'High': 'text-red-600 bg-red-50',
        'Medium': 'text-orange-600 bg-orange-50',
        'Low': 'text-blue-600 bg-blue-50',
    };
    return (
        <span className={clsx("px-2 py-1 rounded text-xs font-medium border border-transparent", styles[priority])}>
            {priority}
        </span>
    );
};

const Tracking = () => {
    const [searchTerm, setSearchTerm] = useState('');
    
    // Simple filter included
    const filteredData = trackingData.filter(item => 
        item.task.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.assignee.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Task Tracking</h2>
                <p className="text-gray-500">Monitor and manage project tasks and status.</p>
            </div>
            <div className="flex gap-2">
                 <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 text-sm font-medium">
                    <Filter size={16} /> Filter
                 </button>
                 <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                    <Download size={16} /> Export
                 </button>
            </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Toolbar */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                        type="text" 
                        placeholder="Search tasks, assignees..." 
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 text-gray-900 font-semibold uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Task Name</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Assignee</th>
                            <th className="px-6 py-4">Due Date</th>
                            <th className="px-6 py-4">Priority</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredData.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900">{item.task}</td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={item.status} />
                                </td>
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                                        {item.assignee.charAt(0)}
                                    </div>
                                    {item.assignee}
                                </td>
                                <td className="px-6 py-4 font-mono text-xs">{item.dueDate}</td>
                                <td className="px-6 py-4">
                                    <PriorityBadge priority={item.priority} />
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-gray-400 hover:text-gray-600">
                                        <MoreHorizontal size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredData.length === 0 && (
                             <tr>
                                <td colSpan="6" className="px-6 py-10 text-center text-gray-400">
                                    No tasks found matching your search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-between items-center text-xs text-gray-500">
                 <span>Showing {filteredData.length} entries</span>
                 <div className="flex gap-1">
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50">Prev</button>
                    <button className="px-3 py-1 bg-white border border-gray-300 rounded hover:bg-gray-50">Next</button>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default Tracking;
