import { AlertTriangle, Info, Battery, Heart, X } from 'lucide-react'

export default function AlertPanel({ alerts }) {
  const getAlertIcon = (type) => {
    switch (type) {
      case 'geo-fence':
        return AlertTriangle
      case 'battery':
        return Battery
      case 'heart-rate':
        return Heart
      default:
        return Info
    }
  }

  const getSeverityColors = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-red-50 border-red-200 text-red-800'
      case 'medium':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800'
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Alerts</h2>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts.map((alert) => {
          const Icon = getAlertIcon(alert.type)
          return (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border ${getSeverityColors(alert.severity)} transition-all hover:shadow-md`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <Icon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="font-semibold mb-1">{alert.patientName}</div>
                    <div className="text-sm mb-2">{alert.message}</div>
                    <div className="text-xs opacity-75">{alert.timestamp}</div>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}