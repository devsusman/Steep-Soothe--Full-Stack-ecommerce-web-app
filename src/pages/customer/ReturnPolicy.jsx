// src/pages/customer/ReturnPolicy.jsx
import { motion } from 'framer-motion'
import { 
  Package, 
  Clock, 
  Shield, 
  CreditCard, 
  Mail,
  Phone,
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'
import { Link } from 'react-router-dom'

const ReturnPolicy = () => {
  const sections = [
    {
      icon: Clock,
      title: '30-Day Return Window',
      content: 'You have 30 days from the date of delivery to initiate a return. Items must be unused, in their original packaging, and in the same condition as received.'
    },
    {
      icon: Package,
      title: 'Condition Requirements',
      content: 'To be eligible for a return, your item must be unused, unopened, and in the same condition that you received it. It must also be in the original packaging with all tags attached.'
    },
    {
      icon: Shield,
      title: 'Refund Process',
      content: 'Once we receive and inspect your return, we will process your refund within 5-7 business days. Refunds will be issued to your original payment method.'
    },
    {
      icon: CreditCard,
      title: 'Non-Returnable Items',
      content: 'For health and safety reasons, opened tea products cannot be returned. Gift cards, sale items, and personalized items are final sale.'
    }
  ]

  const steps = [
    { step: 1, title: 'Contact Us', desc: 'Email us at support@steepsoothe.com with your order number and reason for return.' },
    { step: 2, title: 'Get Return Authorization', desc: 'We will provide you with a Return Authorization Number and return shipping address.' },
    { step: 3, title: 'Pack & Ship', desc: 'Securely package your items and ship them back using a trackable shipping method.' },
    { step: 4, title: 'Receive Refund', desc: 'We will process your refund within 5-7 business days of receiving the return.' }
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
          <Package className="w-8 h-8 text-amber-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Return Policy</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          We want you to love your Steep & Soothe experience. If you're not completely satisfied, we're here to help.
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
          <CheckCircle className="w-8 h-8 text-green-500 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-800">Easy Returns</h3>
          <p className="text-sm text-gray-600">30-day return policy</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
          <Clock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-800">Fast Refunds</h3>
          <p className="text-sm text-gray-600">5-7 business days</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 text-center">
          <Shield className="w-8 h-8 text-purple-500 mx-auto mb-2" />
          <h3 className="font-semibold text-gray-800">Secure Process</h3>
          <p className="text-sm text-gray-600">100% money-back guarantee</p>
        </div>
      </motion.div>

      {/* Return Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mb-12"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">How to Return an Item</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div key={step.step} className="relative">
              <div className="bg-white border border-gray-200 rounded-xl p-6 text-center hover:border-amber-300 transition-colors">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-amber-600 font-bold">{step.step}</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500">{step.desc}</p>
              </div>
              {step.step < 4 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                  <div className="w-6 h-0.5 bg-gray-300"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Detailed Policy Sections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
      >
        {sections.map((section, index) => {
          const Icon = section.icon
          return (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-amber-50 rounded-lg">
                  <Icon className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">{section.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{section.content}</p>
                </div>
              </div>
            </div>
          )
        })}
      </motion.div>

      {/* Exceptions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-12"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-amber-800 mb-1">Important Notes</h3>
            <ul className="text-sm text-amber-700 space-y-1 list-disc list-inside">
              <li>Return shipping costs are the responsibility of the customer unless the item is damaged or incorrect.</li>
              <li>We recommend using a trackable shipping service to ensure your return is received.</li>
              <li>Original shipping charges are non-refundable.</li>
              <li>International returns may be subject to customs fees.</li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Contact Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="bg-gray-50 rounded-xl p-8 text-center"
      >
        <h2 className="text-xl font-bold text-gray-800 mb-4">Need Help With Your Return?</h2>
        <p className="text-gray-500 mb-6">Our customer support team is here to assist you with any questions.</p>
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

export default ReturnPolicy