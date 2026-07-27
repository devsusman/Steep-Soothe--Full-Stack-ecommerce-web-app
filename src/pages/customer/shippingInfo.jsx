// src/pages/customer/ShippingInfo.jsx
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Truck, 
  Clock, 
  Globe, 
  Package, 
  Mail, 
  Phone,
  ArrowLeft,
  CheckCircle,
  MapPin,
  Calendar,
  DollarSign
} from 'lucide-react'

const ShippingInfo = () => {
  const shippingMethods = [
    {
      name: 'Standard Shipping',
      icon: Truck,
      time: '3-5 Business Days',
      price: 'Free over $35',
      description: 'Our most affordable shipping option with tracking provided.'
    },
    {
      name: 'Express Shipping',
      icon: Clock,
      time: '2-3 Business Days',
      price: '$9.99',
      description: 'Faster shipping for when you need your tea sooner.'
    },
    {
      name: 'Overnight Shipping',
      icon: Package,
      time: '1-2 Business Days',
      price: '$19.99',
      description: 'Fastest delivery option for urgent orders.'
    }
  ]

  const internationalRegions = [
    { region: 'Canada', time: '5-10 Business Days', price: 'From $14.99' },
    { region: 'Europe', time: '7-14 Business Days', price: 'From $19.99' },
    { region: 'Asia Pacific', time: '7-14 Business Days', price: 'From $19.99' },
    { region: 'Australia & NZ', time: '8-14 Business Days', price: 'From $24.99' }
  ]

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Back Button */}
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-amber-600 transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
          <Truck className="w-8 h-8 text-amber-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Shipping Information</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Learn about our shipping options, delivery times, and policies.
        </p>
      </motion.div>

      {/* Key Points */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
      >
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
          <Package className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-800">Free Shipping</h3>
          <p className="text-sm text-gray-600">On orders over $35</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
          <Clock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-800">Fast Delivery</h3>
          <p className="text-sm text-gray-600">1-5 business days</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 text-center">
          <Globe className="w-8 h-8 text-purple-500 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-800">Worldwide Shipping</h3>
          <p className="text-sm text-gray-600">International delivery</p>
        </div>
      </motion.div>

      {/* Shipping Methods */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mb-12"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Domestic Shipping Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {shippingMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:border-amber-300 transition-all hover:shadow-md">
                <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{method.name}</h3>
                <p className="text-sm text-gray-500 mb-1">{method.time}</p>
                <p className="text-xl font-bold text-amber-600 mb-2">{method.price}</p>
                <p className="text-sm text-gray-600">{method.description}</p>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* International Shipping */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-white border border-gray-200 rounded-xl p-6 mb-12"
      >
        <div className="flex items-center gap-3 mb-6">
          <Globe className="w-6 h-6 text-amber-600" />
          <h2 className="text-2xl font-bold text-gray-900">International Shipping</h2>
        </div>
        <p className="text-gray-600 mb-6">
          We ship to most countries worldwide. Delivery times and rates vary by destination.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Region</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Delivery Time</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {internationalRegions.map((region, index) => (
                <tr key={index}>
                  <td className="px-4 py-3 text-sm text-gray-700">{region.region}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{region.time}</td>
                  <td className="px-4 py-3 text-sm font-medium text-amber-600">{region.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Important Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12"
      >
        <div className="flex items-start gap-3">
          <Package className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-amber-800 mb-2">Important Shipping Information</h3>
            <ul className="text-sm text-amber-700 space-y-2 list-disc list-inside">
              <li>Orders are processed within 1-2 business days of confirmation.</li>
              <li>You will receive a tracking number via email once your order ships.</li>
              <li>P.O. Box addresses are not eligible for delivery.</li>
              <li>International orders may be subject to customs fees and import duties.</li>
              <li>We are not responsible for delays caused by customs or weather conditions.</li>
              <li>Signature may be required for delivery of high-value orders.</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Tracking Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="bg-white border border-gray-200 rounded-xl p-6 mb-12"
      >
        <div className="flex items-center gap-3 mb-4">
          <MapPin className="w-6 h-6 text-amber-600" />
          <h2 className="text-xl font-bold text-gray-900">Order Tracking</h2>
        </div>
        <p className="text-gray-600 mb-4">
          Track your order using the tracking number provided in your shipping confirmation email.
        </p>
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>Orders are shipped within 1-2 business days</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>Tracking numbers are sent via email</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>Real-time tracking updates available online</span>
          </div>
        </div>
      </motion.div>

      {/* Contact Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="bg-gray-50 rounded-xl p-8 text-center"
      >
        <h2 className="text-xl font-bold text-gray-800 mb-4">Questions About Shipping?</h2>
        <p className="text-gray-500 mb-6">Our customer support team is here to help with any shipping questions.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="mailto:usmnusmi@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors"
          >
            <Mail className="w-4 h-4" />
            Email Support
          </a>
          <a
            href="tel:+923248496838"
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 hover:border-amber-500 text-gray-700 rounded-lg transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call Us
          </a>
        </div>
      </motion.div>
    </div>
  )
}

export default ShippingInfo