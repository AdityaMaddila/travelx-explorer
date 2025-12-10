import React from 'react';
import { MapPin, Star, Trash2, Calendar, DollarSign } from 'lucide-react';

const DestinationCard = ({ destination, onDelete }) => {
  const getCategoryColor = (category) => {
    const colors = {
      'Beach': 'bg-blue-100 text-blue-800',
      'Hill Station': 'bg-green-100 text-green-800',
      'Heritage': 'bg-amber-100 text-amber-800',
      'Wildlife': 'bg-emerald-100 text-emerald-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400';
          }}
        />
        <div className="absolute top-3 right-3">
          <button
            onClick={() => onDelete(destination.id)}
            className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors shadow-lg"
            title="Delete destination"
          >
            <Trash2 size={16} />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(destination.category)}`}>
            {destination.category}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {destination.name}
        </h3>

        <div className="flex items-center text-gray-600 mb-3">
          <MapPin size={16} className="mr-1" />
          <span className="text-sm">{destination.city}</span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {destination.description}
        </p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <Star size={16} className="text-yellow-400 fill-yellow-400 mr-1" />
            <span className="font-semibold text-gray-900">
              {destination.rating}
            </span>
            <span className="text-gray-500 text-sm ml-1">/5</span>
          </div>

          <div className="flex items-center text-green-600 font-semibold">
            <DollarSign size={16} />
            <span className="text-sm">{destination.priceRange}</span>
          </div>
        </div>

        <div className="flex items-center text-gray-500 text-xs pt-3 border-t border-gray-100">
          <Calendar size={14} className="mr-1" />
          <span>Best Time: {destination.bestTime}</span>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;