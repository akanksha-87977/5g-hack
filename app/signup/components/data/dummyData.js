export const patients = [
  {
    id: 1,
    name: 'John Anderson',
    age: 72,
    condition: 'Alzheimer\'s',
    status: 'safe',
    location: { lat: 40.7128, lng: -74.0060 },
    lastUpdate: '2 minutes ago',
    deviceBattery: 85,
    heartRate: 72,
  },
  {
    id: 2,
    name: 'Mary Williams',
    age: 68,
    condition: 'Dementia',
    status: 'alert',
    location: { lat: 40.7580, lng: -73.9855 },
    lastUpdate: '1 minute ago',
    deviceBattery: 92,
    heartRate: 78,
  },
  {
    id: 3,
    name: 'Robert Johnson',
    age: 45,
    condition: 'Autism',
    status: 'safe',
    location: { lat: 40.7489, lng: -73.9680 },
    lastUpdate: '5 minutes ago',
    deviceBattery: 67,
    heartRate: 68,
  },
  {
    id: 4,
    name: 'Patricia Brown',
    age: 75,
    condition: 'Alzheimer\'s',
    status: 'safe',
    location: { lat: 40.7614, lng: -73.9776 },
    lastUpdate: '3 minutes ago',
    deviceBattery: 78,
    heartRate: 75,
  },
]

export const alerts = [
  {
    id: 1,
    patientName: 'Mary Williams',
    type: 'geo-fence',
    message: 'Patient has exited the safe zone',
    timestamp: '2 minutes ago',
    severity: 'high',
    status: 'active',
  },
  {
    id: 2,
    patientName: 'John Anderson',
    type: 'battery',
    message: 'Device battery below 20%',
    timestamp: '15 minutes ago',
    severity: 'medium',
    status: 'acknowledged',
  },
  {
    id: 3,
    patientName: 'Robert Johnson',
    type: 'info',
    message: 'Regular location update',
    timestamp: '30 minutes ago',
    severity: 'low',
    status: 'resolved',
  },
  {
    id: 4,
    patientName: 'Patricia Brown',
    type: 'heart-rate',
    message: 'Elevated heart rate detected',
    timestamp: '1 hour ago',
    severity: 'medium',
    status: 'resolved',
  },
]

export const activities = [
  {
    id: 1,
    patientName: 'Mary Williams',
    action: 'Geo-fence violation detected',
    timestamp: '2:34 PM',
    type: 'alert',
  },
  {
    id: 2,
    patientName: 'John Anderson',
    action: 'Entered safe zone',
    timestamp: '2:15 PM',
    type: 'success',
  },
  {
    id: 3,
    patientName: 'Robert Johnson',
    action: 'Device battery charged to 67%',
    timestamp: '1:45 PM',
    type: 'info',
  },
  {
    id: 4,
    patientName: 'Patricia Brown',
    action: 'Regular movement detected',
    timestamp: '1:30 PM',
    type: 'info',
  },
  {
    id: 5,
    patientName: 'Mary Williams',
    action: 'Heart rate normalized',
    timestamp: '12:50 PM',
    type: 'success',
  },
]

export const geoFences = [
  {
    id: 1,
    name: 'Main Building',
    center: { lat: 40.7128, lng: -74.0060 },
    radius: 200, // meters
  },
  {
    id: 2,
    name: 'Garden Area',
    center: { lat: 40.7580, lng: -73.9855 },
    radius: 150,
  },
]