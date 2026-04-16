import { CheckCircle, AlertCircle, Info } from 'lucide-react'

export default function ActivityTimeline({ activities }) {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'success':
        return CheckCircle
      case 'alert':
        return AlertCircle
      default:
        return Info
    }
  }

  const getActivityColors = (type) => {
    switch (type) {
      case 'success':
        return 'text-green-600 bg-green-100'
      case 'alert':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-blue-600 bg-blue-100'
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Activity Timeline</h2>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity, index) => {
          const Icon = getActivityIcon(activity.type)
          const colors = getActivityColors(activity.type)
          
          return (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className={`${colors} p-2 rounded-full flex-shrink-0`}>
                <Icon className="h-4 w-4" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      {activity.patientName}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {activity.action}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 whitespace-nowrap ml-2">
                    {activity.timestamp}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}