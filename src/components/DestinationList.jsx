import React from 'react';
import DestinationCard from './DestinationCard';
import { useGetDestinationsQuery, useDeleteDestinationMutation } from '../features/destinations/destinationApi';
import { Loader2, AlertCircle } from 'lucide-react';

const DestinationList = () => {
  const { data: destinations, isLoading, isError, error } = useGetDestinationsQuery();
  const [deleteDestination, { isLoading: isDeleting }] = useDeleteDestinationMutation();

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this destination?')) {
      try {
        await deleteDestination(id).unwrap();
        alert('Destination deleted successfully!');
      } catch (err) {
        alert('Failed to delete destination. Please try again.');
        console.error('Delete error:', err);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="animate-spin text-indigo-600" size={48} />
        <span className="ml-3 text-lg text-gray-600">Loading destinations...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center">
        <AlertCircle className="text-red-600 mr-3" size={24} />
        <div>
          <h3 className="font-semibold text-red-900">Error Loading Destinations</h3>
          <p className="text-red-700 text-sm mt-1">
            {error?.data?.message || 'Failed to fetch destinations. Please check if the server is running.'}
          </p>
        </div>
      </div>
    );
  }

  if (!destinations || destinations.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
        <p className="text-yellow-800 text-lg">
          No destinations found. Add your first destination to get started!
        </p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`}>
      {destinations.map((destination) => (
        <DestinationCard
          key={destination.id}
          destination={destination}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default DestinationList;