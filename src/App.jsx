import React from 'react';
import DestinationDashboard from './components/DestinationDashboard';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-indigo-900">
                TravelX Explorer
              </h1>
              <p className="text-gray-600 mt-1">
                Discover Your Next Adventure
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">✈️</span>
              <span className="text-2xl">🗺️</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DestinationDashboard />
      </main>

      <footer className="bg-white mt-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600">
            © 2024 TravelX Explorer. Built with React + Redux Toolkit
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;