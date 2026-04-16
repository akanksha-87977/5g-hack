'use client'
import { Activity, MapPin, Shield, Bell } from 'lucide-react'

import { motion } from 'framer-motion'

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: Activity,
      title: 'Motion Detected',
      description: 'Wearable device sensors detect patient movement and activate the GPS module.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      number: '02',
      icon: MapPin,
      title: 'GPS Activated',
      description: 'Real-time location data is captured and transmitted via 5G network to the cloud.',
      color: 'from-green-500 to-green-600',
    },
    {
      number: '03',
      icon: Shield,
      title: 'Geo-Fence Checked',
      description: 'Cloud system analyzes location against predefined safe zone boundaries.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      number: '04',
      icon: Bell,
      title: 'Alert Sent',
      description: 'Caregiver receives instant notification if patient exits the safe zone.',
      color: 'from-red-500 to-red-600',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our intelligent system works seamlessly to ensure patient safety through four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-gradient-to-r from-primary-300 to-transparent -z-10"></div>
              )}

              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow relative">
                {/* Step number */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center mb-4 shadow-md`}>
                  <step.icon className="h-8 w-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}