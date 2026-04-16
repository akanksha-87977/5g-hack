'use client'
import { motion } from 'framer-motion'

export default function FeatureCard({ icon: Icon, title, description, color, bgColor }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 card-hover"
    >
      <div className={`${bgColor} w-14 h-14 rounded-lg flex items-center justify-center mb-4`}>
        <Icon className={`h-7 w-7 ${color}`} />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  )
}