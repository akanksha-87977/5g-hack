'use client'
'use client'
import Link from 'next/link'

import { ArrowRight, Shield, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Shield className="h-4 w-4 mr-2" />
              <span className="text-sm font-semibold">Advanced Patient Safety System</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Smart Geo-Fencing Wearable for Patient Safety
            </h1>
            
            <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed">
              Real-time monitoring and geo-fencing alerts for Alzheimer's, autism, and dementia patients. 
              Keep your loved ones safe with cutting-edge IoT and 5G technology.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup" className="btn-primary bg-white text-primary-700 hover:bg-gray-100 flex items-center justify-center group">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/dashboard" className="btn-secondary border-white text-white hover:bg-white/10">
                View Dashboard Demo
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <div className="text-3xl font-bold">99.9%</div>
                <div className="text-blue-200 text-sm">Uptime</div>
              </div>
              <div>
                <div className="text-3xl font-bold">&lt;100ms</div>
                <div className="text-blue-200 text-sm">5G Latency</div>
              </div>
              <div>
                <div className="text-3xl font-bold">24/7</div>
                <div className="text-blue-200 text-sm">Monitoring</div>
              </div>
            </div>
          </motion.div>

          {/* Right illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Wearable device illustration */}
              <div className="bg-white rounded-3xl p-8 shadow-2xl">
                <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-6 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-health-green rounded-full animate-pulse"></div>
                      <span className="text-gray-800 font-semibold">Device Active</span>
                    </div>
                    <MapPin className="h-6 w-6 text-primary-600" />
                  </div>
                  
                  {/* Mock map */}
                  <div className="bg-white rounded-lg h-48 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50"></div>
                    <div className="relative z-10">
                      {/* Location marker */}
                      <div className="relative">
                        <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center shadow-lg">
                          <MapPin className="h-8 w-8 text-white" />
                        </div>
                        {/* Geo-fence circle */}
                        <div className="absolute inset-0 -m-12 border-4 border-health-green rounded-full opacity-30 animate-pulse"></div>
                        <div className="absolute inset-0 -m-20 border-4 border-health-green rounded-full opacity-20"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Patient info */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-gray-600 text-sm">Patient Status</div>
                    <div className="text-gray-900 font-bold text-lg">Safe Zone</div>
                  </div>
                  <div className="badge-success">Active</div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-health-green text-white p-4 rounded-xl shadow-lg"
              >
                <div className="text-2xl font-bold">GPS</div>
                <div className="text-xs">Active</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-white p-4 rounded-xl shadow-lg"
              >
                <div className="text-primary-600 text-2xl font-bold">5G</div>
                <div className="text-gray-600 text-xs">Connected</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}