import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function Sidebar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`fixed left-0 top-0 h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white transition-all duration-300 z-50 ${isOpen ? 'w-64' : 'w-20'}`}>
      {/* Logo Section */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700">
        {isOpen && (
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 text-lg font-bold bg-blue-500 rounded-lg">
              Q
            </div>
            <span className="text-lg font-bold">OudeInvest Portfolio</span>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 transition rounded-lg hover:bg-slate-700"
        >
          {isOpen ? '←' : '→'}
        </button>
      </div>

      {/* Navigation Menu */}
      <nav className="flex flex-col gap-2 p-4">
        <Link
          to="/"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            isActive('/')
              ? 'bg-blue-600 text-white'
              : 'text-gray-300 hover:bg-slate-700'
          }`}
        >
          <span className="text-xl">🏠</span>
          {isOpen && <span className="font-medium">Home</span>}
        </Link>

        <Link
          to="/portfolio"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${
            isActive('/portfolio')
              ? 'bg-blue-600 text-white'
              : 'text-gray-300 hover:bg-slate-700'
          }`}
        >
          <span className="text-xl">📊</span>
          {isOpen && <span className="font-medium">Portfolio</span>}
        </Link>

        <div className="my-4 border-t border-slate-700"></div>

        <a
          href="#"
          className="flex items-center gap-3 px-4 py-3 text-gray-300 transition rounded-lg hover:bg-slate-700"
        >
          <span className="text-xl">⚙️</span>
          {isOpen && <span className="font-medium">Settings</span>}
        </a>
      </nav>

      {/* Footer */}
      {isOpen && (
        <div className="absolute bottom-0 left-0 right-0 p-4 text-xs text-gray-400 border-t border-slate-700">
          <p className="text-center">Portfolio Management</p>
          <p className="text-center text-gray-500">v1.0</p>
        </div>
      )}
    </aside>
  );
}
