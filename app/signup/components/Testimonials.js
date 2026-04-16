'use client'
'use client'
import { Star, Building2, Heart } from 'lucide-react'


import { motion } from 'framer-motion'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Director, Memorial Hospital',
      content: 'This system has transformed how we monitor our Alzheimer\'s patients. The real-time alerts have prevented multiple wandering incidents.',
      rating: 5,
      icon: Building2,
    },
    {
      name: 'Michael Chen',
      role: 'Caregiver, Elderly Care Center',
      content: 'The peace of mind this wearable provides is invaluable. We can now allow more independence while ensuring safety.',
      rating: 5,
      icon: Heart,
    },
    {
      name: 'Lisa Martinez',
      role: 'Family Caregiver',
      content: 'Easy to use and incredibly reliable. The geo-fencing feature works perfectly for my father with dementia.',
      rating: 5,
      icon: Heart,
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Healthcare Professionals
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See what caregivers and healthcare facilities are saying about our solution
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-blue-100"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 italic leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center">
                <div className="bg-primary-100 p-3 rounded-full mr-4">
                  <testimonial.icon className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}