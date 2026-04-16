import { MapPin, Battery, Heart, Clock } from 'lucide-react'

export default function PatientCard({ patient }) {
  const statusColors = {
    safe: 'bg-green-100 text-green-800 border-green-200',
    alert: 'bg-red-100 text-red-800 border-red-200',
    warning: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  }

  const statusDots = {
    safe: 'bg-green-500',
    alert: 'bg-red-500 pulse-ring',
    warning: 'bg-yellow-500',
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">{patient.name}</h3>
          <p className="text-sm text-gray-600">{patient.condition}</p>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[patient.status]}`}>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${statusDots[patient.status]}`}></div>
            <span className="capitalize">{patient.status}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center text-sm text-gray-600">
          <MapPin className="h-4 w-4 mr-2 text-primary-600" />
          <span>Location tracked</span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center text-sm text-gray-600">
            <Battery className="h-4 w-4 mr-2 text-green-600" />
            <span>{patient.deviceBattery}%</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Heart className="h-4 w-4 mr-2 text-red-600" />
            <span>{patient.heartRate} bpm</span>
          </div>
        </div>

        <div className="flex items-center text-sm text-gray-500">
          <Clock className="h-4 w-4 mr-2" />
          <span>Updated {patient.lastUpdate}</span>
        </div>
      </div>

      <button className="mt-4 w-full bg-primary-50 text-primary-700 py-2 rounded-lg hover:bg-primary-100 transition-colors font-medium text-sm">
        View Details
      </button>
    </div>
  )
}