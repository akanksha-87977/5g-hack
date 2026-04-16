'use client'
import { motion } from 'framer-motion'
import { Users, Target, Lightbulb, Award } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: Users,
      title: 'Patient-Centered',
      description: 'Every decision we make prioritizes patient safety and well-being.',
    },
    {
      icon: Target,
      title: 'Precision Technology',
      description: 'Leveraging cutting-edge IoT and 5G for accurate, real-time monitoring.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Continuously improving our solution with the latest technological advances.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality healthcare technology.',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About SmartGeoFence</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Revolutionizing patient safety through innovative IoT technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">The Problem</h2>
              <div className="space-y-4 text-gray-700">
                <p className="text-lg leading-relaxed">
                  Patients with cognitive disorders such as Alzheimer's, dementia, and autism often experience 
                  wandering behavior, which poses significant safety risks.
                </p>
                <p className="text-lg leading-relaxed">
                  Traditional monitoring methods are inadequate, requiring constant supervision and limiting 
                  patient independence. Healthcare facilities and family caregivers face the challenge of 
                  ensuring safety while maintaining quality of life.
                </p>
                <div className="bg-red-50 border-l-4 border-red-500 p-6 mt-6">
                  <p className="text-red-800 font-semibold">
                    Over 60% of dementia patients will wander at some point, with potentially life-threatening consequences.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-red-100 to-orange-100 p-12 rounded-2xl"
            >
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl font-bold text-red-600 mb-2">6 in 10</div>
                  <div className="text-gray-700">Dementia patients wander</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl font-bold text-orange-600 mb-2">50%</div>
                  <div className="text-gray-700">Risk serious injury if not found within 24 hours</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">24/7</div>
                  <div className="text-gray-700">Supervision required traditionally</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <div className="bg-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">System Architecture</h3>
                <div className="space-y-4">
                  {[
                    { step: '1', name: 'Wearable Device', desc: 'Motion sensor + GPS module' },
                    { step: '2', name: 'Raspberry Pi Gateway', desc: 'Local processing & 5G connectivity' },
                    { step: '3', name: '5G Network', desc: 'Ultra-low latency data transmission' },
                    { step: '4', name: 'Cloud Platform', desc: 'Data processing & geo-fence logic' },
                    { step: '5', name: 'Dashboard', desc: 'Real-time monitoring & alerts' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{item.name}</div>
                        <div className="text-sm text-gray-600">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Solution</h2>
              <div className="space-y-4 text-gray-700">
                <p className="text-lg leading-relaxed">
                  SmartGeoFence combines wearable technology, IoT sensors, and 5G connectivity to create 
                  a comprehensive patient safety system.
                </p>
                <p className="text-lg leading-relaxed">
                  Our intelligent motion-activated GPS tracking ensures continuous monitoring without 
                  draining battery life. When a patient crosses predefined safe zones, caregivers receive 
                  instant alerts through our cloud-based platform.
                </p>
                <div className="bg-green-50 border-l-4 border-green-500 p-6 mt-6">
                  <p className="text-green-800 font-semibold">
                    Enables independent living while ensuring safety through technology.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Key Benefits</h2>
            <p className="text-lg text-gray-600">
              How our solution improves lives
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Improves Safety',
                description: 'Real-time tracking and instant alerts prevent wandering incidents and enable rapid response.',
                icon: '🛡️',
                color: 'from-blue-500 to-blue-600',
              },
              {
                title: 'Reduces Caregiver Stress',
                description: 'Peace of mind knowing patients are monitored 24/7, reducing the burden of constant supervision.',
                icon: '💚',
                color: 'from-green-500 to-green-600',
              },
              {
                title: 'Enables Independent Living',
                description: 'Patients can move freely within safe zones, maintaining dignity and quality of life.',
                icon: '🌟',
                color: 'from-purple-500 to-purple-600',
              },
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className={`text-5xl mb-4`}>{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600">
              What drives us to innovate
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-lg text-center"
              >
                <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}