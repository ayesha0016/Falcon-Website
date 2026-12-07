import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Maximize2, BadgeCheck, Heart } from 'lucide-react';
import { formatPKR } from '../utils/formatPrice';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80';

export default function PropertyCard({ property, onSave, isSaved }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition group flex flex-col">
      <div className="relative h-48 bg-gray-100 overflow-hidden">
        <Link to={`/property/${property.id}`}>
          <img
            src={property.image_url || FALLBACK_IMG}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          />
        </Link>
        <span className="absolute top-3 left-3 bg-[#0f5c4c] text-white text-xs font-semibold px-2.5 py-1 rounded-md">
          For {property.purpose}
        </span>
        {property.is_featured ? (
          <span className="absolute top-3 right-3 bg-[#e5a93c] text-gray-900 text-xs font-bold px-2.5 py-1 rounded-md">
            Featured
          </span>
        ) : null}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between">
            <p className="text-lg font-bold text-[#0f5c4c]">{formatPKR(property.price)}</p>
            {onSave && (
              <button
                onClick={() => onSave(property.id)}
                className={`p-1.5 rounded-full border ${isSaved ? 'text-red-500 border-red-200 bg-red-50' : 'text-gray-400 border-gray-200 hover:text-red-500'}`}
                title="Save property"
              >
                <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            )}
          </div>

          <Link to={`/property/${property.id}`} className="block font-semibold text-gray-900 mt-1 line-clamp-1 hover:text-[#0f5c4c]">
            {property.title}
          </Link>

          <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
            <MapPin size={13} className="shrink-0 text-gray-400" />
            <span className="truncate">{property.location}, {property.city}</span>
          </p>
        </div>

        <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center gap-3">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1"><BedDouble size={14} /> {property.bedrooms}</span>
            )}
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1"><Bath size={14} /> {property.bathrooms}</span>
            )}
            <span className="flex items-center gap-1"><Maximize2 size={13} /> {property.area_size}</span>
          </div>

          {property.agency_name && (
            <span className="flex items-center gap-1 text-emerald-700 font-medium truncate max-w-[115px]">
              <BadgeCheck size={14} className="shrink-0" /> {property.agency_name}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}