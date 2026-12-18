import React, { useState } from 'react';
import { MapPin, Navigation, ExternalLink, ShieldCheck, Leaf, Globe, Eye, Sparkles } from 'lucide-react';
import { Product, UserLocation } from '../../types';

interface SearchMapViewProps {
  products: Product[];
  userLocation: UserLocation | null;
  onSelectProduct: (product: Product) => void;
  onOpenPreview?: (url: string, title?: string) => void;
}

export const SearchMapView: React.FC<SearchMapViewProps> = ({
  products,
  userLocation,
  onSelectProduct,
  onOpenPreview
}) => {
  const [selectedPin, setSelectedPin] = useState<Product | null>(products[0] || null);

  // Default center coordinates (Moncton / Regional Hub or user location)
  const centerLat = userLocation?.latitude || 46.0878;
  const centerLng = userLocation?.longitude || -64.7782;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Map Header bar */}
      <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl border border-emerald-100 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-emerald-600 text-white rounded-2xl shadow-md">
            <Navigation className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800">
                Live Geographic Bio-Zone Map
              </span>
            </div>
            <h3 className="text-xl font-black text-gray-900 tracking-tight">
              Nearby Organic Farms & Pickup Pins ({products.length})
            </h3>
            <p className="text-xs text-gray-500 font-medium">
              Centered on {userLocation ? `GPS Coordinates [${centerLat.toFixed(3)}, ${centerLng.toFixed(3)}]` : 'Moncton Regional Organic Hub'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="px-4 py-2 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs font-black text-emerald-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>{products.filter(p => p.isLocal).length} Local Pickup Options Available</span>
          </div>
        </div>
      </div>

      {/* Interactive Map Visualizer Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left / Main Map Canvas Area */}
        <div className="lg:col-span-2 relative bg-gradient-to-br from-stone-900 via-emerald-950 to-stone-900 rounded-[3rem] p-8 shadow-2xl overflow-hidden border-2 border-emerald-500/30 min-h-[500px] flex flex-col justify-between">
          
          {/* Map Grid Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:32px_32px] opacity-20 pointer-events-none" />
          
          {/* Top Map HUD */}
          <div className="relative z-10 flex items-center justify-between text-white/80">
            <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-xs font-mono">
              LAT: {centerLat.toFixed(4)}° N | LNG: {centerLng.toFixed(4)}° W
            </div>
            <div className="bg-emerald-600/90 backdrop-blur-md text-white px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider shadow-lg flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Radar Active
            </div>
          </div>

          {/* Simulated Interactive Map Pins Placed on Radar Grid */}
          <div className="relative z-10 my-auto py-12 flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {products.map((prod, index) => {
              const isSelected = selectedPin?.id === prod.id;
              const isLocal = prod.isLocal;

              return (
                <div
                  key={prod.id}
                  onClick={() => setSelectedPin(prod)}
                  className={`group relative flex flex-col items-center cursor-pointer transition-all duration-300 ${
                    isSelected ? 'scale-110 z-30' : 'hover:scale-105 z-20'
                  }`}
                >
                  {/* Pin Badge Hover Tooltip */}
                  <div className="absolute -top-12 bg-white text-gray-900 px-3 py-1 rounded-xl text-[10px] font-black shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity border border-emerald-200 pointer-events-none">
                    {prod.name} ({prod.purity}% Purity)
                  </div>

                  {/* Pulsing Radar Ring */}
                  {isLocal && (
                    <span className="absolute w-14 h-14 rounded-full bg-blue-500/30 animate-ping" />
                  )}

                  {/* Pin Marker Button */}
                  <div className={`relative w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl transition-all border-2 ${
                    isSelected
                      ? 'bg-emerald-500 text-white border-white ring-4 ring-emerald-500/40 shadow-emerald-500/50'
                      : isLocal
                      ? 'bg-blue-600 text-white border-blue-200 shadow-blue-500/40'
                      : 'bg-white text-emerald-800 border-emerald-300 shadow-black/40'
                  }`}>
                    {isLocal ? <MapPin className="w-6 h-6 animate-bounce" /> : <Leaf className="w-5 h-5" />}
                  </div>

                  {/* Label under pin */}
                  <div className="mt-2 bg-black/70 backdrop-blur-md px-3 py-1 rounded-xl text-center max-w-[120px]">
                    <p className="text-[10px] font-black text-white truncate">{prod.vendor}</p>
                    <p className="text-[9px] font-bold text-emerald-400">{prod.price}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Map Legend */}
          <div className="relative z-10 bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-white">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-600 inline-block border border-white" />
                <span className="font-bold text-[10px] uppercase tracking-wider">Local Pickup / Farm Stand</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block border border-white" />
                <span className="font-bold text-[10px] uppercase tracking-wider">Verified Organic Producer</span>
              </div>
            </div>
            <span className="text-[10px] text-emerald-400 font-mono">
              Click any pin to inspect address & inventory
            </span>
          </div>

        </div>

        {/* Right / Selected Pin Detail Panel */}
        <div className="lg:col-span-1 bg-white rounded-[3rem] border border-gray-100 p-6 md:p-8 shadow-xl flex flex-col justify-between">
          {selectedPin ? (
            <div className="space-y-6">
              <div className="relative h-48 rounded-2xl overflow-hidden shadow-inner">
                <img src={selectedPin.imageUrl} alt={selectedPin.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white/95 px-3 py-1 rounded-xl text-[10px] font-black text-emerald-700 shadow-md">
                  {selectedPin.purity}% Purity
                </div>
                {selectedPin.isLocal && (
                  <div className="absolute top-3 left-3 bg-blue-600 text-white px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-md">
                    📍 Local Pickup
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest bg-emerald-50 px-2.5 py-1 rounded-lg">
                  {selectedPin.vendor}
                </span>
                <h4 className="text-xl font-black text-gray-900 leading-tight">{selectedPin.name}</h4>
                <p className="text-xs text-gray-500 font-medium leading-relaxed">{selectedPin.description}</p>
              </div>

              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-100 space-y-2">
                <p className="text-[10px] font-black text-emerald-900 uppercase tracking-wider">Pickup / Shipping Info:</p>
                <p className="text-xs font-black text-gray-800 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  {selectedPin.shippingPrice || selectedPin.location || "Local Store Pickup Available"}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-2xl font-black text-organic-green-dark">{selectedPin.price}</span>
                <button
                  onClick={() => onSelectProduct(selectedPin)}
                  className="px-5 py-3 bg-organic-green hover:bg-organic-green-dark text-white rounded-2xl text-xs font-black uppercase tracking-wider shadow-lg transition-all active:scale-95"
                >
                  View Full Details
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3 my-auto text-gray-400">
              <MapPin className="w-12 h-12 text-gray-300 animate-bounce" />
              <p className="text-sm font-black uppercase tracking-wide">Select a pin on the map to view pickup details</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
