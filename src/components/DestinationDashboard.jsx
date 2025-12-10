import React, { useState } from 'react';
import DestinationList from './DestinationList';
import AddDestinationForm from './AddDestinationForm';
import { PlusCircle, Map } from 'lucide-react';

const DestinationDashboard = () => {
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-3">
          <Map className="text-indigo-600" size={32} />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Explore Destinations
            </h2>
            <p className="text-gray-600">
              Browse amazing places to visit across India
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          <PlusCircle size={20} />
          <span className="font-semibold">Add Destination</span>
        </button>
      </div>

      <DestinationList />

      {showAddForm && (
        <AddDestinationForm onClose={() => setShowAddForm(false)} />
      )}
    </div>
  );
};

export default DestinationDashboard;