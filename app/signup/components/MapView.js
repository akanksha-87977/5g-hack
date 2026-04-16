'use client'
import { MapPin } from 'lucide-react'

export default function MapView({ patients, geoFences }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 h-full">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Live Map View</h2>
      
      {/* Mock Map - In production, use Google Maps or Mapbox */}
      <div className="relative h-96 bg-gradient-to-br from-blue-100 via-green-50 to-blue-50 rounded-lg overflow-hidden">
        {/* Grid pattern for map effect */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-10 grid-rows-10 h-full">
            {[...Array(100)].map((_, i) => (
              <div key={i} className="border border-gray-300"></div>
            ))}
          </div>
        </div>

        {/* Geo-fence circles */}
        {geoFences && geoFences.map((fence) => (
          <div
            key={fence.id}
            className="absolute border-4 border-green-400 rounded-full opacity-30"
            style={{
              width: '200px',
              height: '200px',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          ></div>
        ))}

        {/* Patient markers */}
        <div className="relative h-full flex items-center justify-center">
          {patients && patients.map((patient, index) => {
            const positions = [
              { top: '30%', left: '40%' },
              { top: '60%', left: '70%' },
              { top: '50%', left: '30%' },
              { top: '40%', left: '60%' },
            ]
            const position = positions[index % positions.length]
            
            return (
              <div
                key={patient.id}
                className="absolute"
                style={position}
              >
                <div className="relative group cursor-pointer">
                  {/* Marker */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${
                    patient.status === 'alert' 
                      ? 'bg-red-500 pulse-ring' 
                      : 'bg-green-500'
                  }`}>
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                    <div className="bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap shadow-xl">
                      <div className="font-semibold">{patient.name}</div>
                      <div className="text-xs text-gray-300">{patient.condition}</div>
                      <div className="text-xs text-gray-300">
                        Status: <span className="capitalize">{patient.status}</span>
                      </div>
                    </div>
                    <div className="w-2 h-2 bg-gray-900 transform rotate-45 mx-auto -mt-1"></div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 text-xs">
          <div className="font-semibold mb-2">Legend</div>
          <div className="flex items-center space-x-2 mb-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>Safe</span>
          </div>
          <div className="flex items-center space-x-2 mb-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Alert</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 border-2 border-green-400 rounded-full"></div>
            <span>Safe Zone</span>
          </div>
        </div>
      </div>
    </div>
  )
}