'use client'
import { MapPin, Bell, Battery, Zap, Cloud, Shield } from 'lucide-react'

import FeatureCard from './FeatureCard'

export default function FeaturesSection() {
  const features = [
    {
      icon: MapPin,
      title: 'Real-time GPS Tracking',
      description: 'Continuous location monitoring with precise GPS coordinates updated in real-time.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: Bell,
      title: 'Geo-Fencing Alerts',
      description: 'Instant notifications when patients cross predefined safe zone boundaries.',
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      icon: Battery,
      title: 'Low Power Consumption',
      description: 'Motion-based GPS activation ensures extended battery life for continuous monitoring.',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: Zap,
      title: '5G Fast Communication',
      description: 'Ultra-low latency communication for instant alerts and real-time data transmission.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
    {
      icon: Cloud,
      title: 'Cloud-Based System',
      description: 'Secure cloud storage and processing for scalable, reliable patient monitoring.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      icon: Shield,
      title: 'Data Security & Privacy',
      description: 'End-to-end encryption and HIPAA-compliant data protection for patient information.',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Complete Safety
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our comprehensive IoT solution combines cutting-edge technology with healthcare expertise 
            to provide unparalleled patient safety and peace of mind.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}