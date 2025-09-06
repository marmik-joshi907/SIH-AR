import React from 'react';
import { Camera, Map, Home, Cpu, Wifi } from 'lucide-react';

interface NavigationBarProps {
  currentView: 'landing' | 'sites' | 'ar-tour';
  onViewChange: (view: 'landing' | 'sites' | 'ar-tour') => void;
}

export default function NavigationBar({ currentView, onViewChange }: NavigationBarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-orange-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
              <Camera className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-900">Heritage AR</h1>
              <p className="text-xs text-orange-600 font-medium">Govt of Odisha</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onViewChange('landing')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                currentView === 'landing'
                  ? 'bg-orange-100 text-orange-700 font-medium'
                  : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>
            
            <button
              onClick={() => onViewChange('sites')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                currentView === 'sites'
                  ? 'bg-orange-100 text-orange-700 font-medium'
                  : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>Heritage Sites</span>
            </button>

            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <Cpu className="w-4 h-4 text-green-500" />
                <span>AR Ready</span>
              </div>
              <div className="flex items-center space-x-1">
                <Wifi className="w-4 h-4 text-blue-500" />
                <span>Cloud Sync</span>
              </div>
            </div>
          </div>

          <div className="md:hidden">
            <button className="text-gray-600 hover:text-orange-600">
              <Camera className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}