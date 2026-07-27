// src/pages/customer/FAQ.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  ChevronDown, 
  ChevronUp,
  ArrowLeft,
  Search,
  Coffee,
  Package,
  Truck,
  CreditCard,
  Shield,
  Users,
  HelpCircle
} from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All Questions', icon: HelpCircle },
    { id: 'ordering', label: 'Ordering', icon: Package },
    { id: 'shipping', label: 'Shipping', icon: Truck },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'product', label: 'Products', icon: Coffee },
    { id: 'account', label: 'Account', icon: Users }
  ]

  const faqs = [
    {
      id: 1,
      category: 'ordering',
      question: 'How do I place an order?',
      answer: 'Simply browse our collection, select your desired products, add them to your cart, and proceed to checkout. You\'ll need to create an account or login to complete your purchase. We\'ll send you a confirmation email once your order is placed.'
    },
    {
      id: 2,
      category: 'ordering',
      question: 'Can I modify or cancel my order?',
      answer: 'You can modify or cancel your order within 30 minutes of placing it. Please contact our support team immediately at support@steepsoothe.com. We cannot guarantee changes after this time as orders are processed quickly.'
    },
    {
      id: 3,
      category: 'shipping',
      question: 'How long does shipping take?',
      answer: 'Standard shipping typically takes 3-5 business days. Express shipping (2-3 business days) and overnight shipping (1-2 business days) are also available at checkout. You\'ll receive a tracking number once your order ships.'
    },
    {
      id: 4,
      category: 'shipping',
      question: 'Do you offer free shipping?',
      answer: 'Yes! We offer free standard shipping on all orders over $35. For orders under $35, shipping rates start at $4.99. Express and overnight shipping options are available for an additional fee.'
    },
    {
      id: 5,
      category: 'shipping',
      question: 'Do you ship internationally?',
      answer: 'Yes, we ship to most countries worldwide. International shipping rates and delivery times vary by destination. Please note that international orders may be subject to customs fees and import taxes.'
    },
    {
      id: 6,
      category: 'payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers. All payments are processed securely through our encrypted payment system.'
    },
    {
      id: 7,
      category: 'payment',
      question: 'Is my payment information secure?',
      answer: 'Absolutely! We use industry-standard SSL encryption and secure payment gateways to protect your payment information. We never store your credit card details on our servers.'
    },
    {
      id: 8,
      category: 'product',
      question: 'Are your teas organic?',
      answer: 'Yes, all our teas are 100% organic and sourced from certified organic farms. We work directly with small-scale farmers who use sustainable and ethical farming practices.'
    },
    {
      id: 9,
      category: 'product',
      question: 'How should I store my tea?',
      answer: 'Store your tea in a cool, dark, and dry place away from direct sunlight, heat, and strong odors. An airtight container is recommended to preserve freshness. Avoid storing near spices or coffee.'
    },
    {
      id: 10,
      category: 'product',
      question: 'How long does tea stay fresh?',
      answer: 'Properly stored, our teas maintain optimal freshness for 12-18 months. Green teas are best enjoyed within 12 months, while black and herbal teas can last up to 18 months. Always check the "Best By" date on the packaging.'
    },
    {
      id: 11,
      category: 'account',
      question: 'How do I create an account?',
      answer: 'Simply click on the "Sign Up" or "Register" button in the top right corner of our website. You\'ll need to provide your email address, name, and create a password. You can also sign up using your Google account.'
    },
    {
      id: 12,
      category: 'account',
      question: 'How do I reset my password?',
      answer: 'Click on "Forgot Password" on the login page and enter your email address. We\'ll send you a password reset link. Follow the link to create a new password. If you don\'t receive the email, check your spam folder.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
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
          <HelpCircle className="w-8 h-8 text-amber-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Frequently Asked Questions</h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
          Find answers to common questions about ordering, shipping, products, and more.
        </p>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mb-8"
      >
        <div className="relative max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl text-gray-700 placeholder-gray-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100"
          />
        </div>
      </motion.div>

      {/* Category Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-wrap gap-2 justify-center mb-8"
      >
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeCategory === category.id
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Icon className="w-4 h-4" />
              {category.label}
            </button>
          )
        })}
      </motion.div>

      {/* FAQ List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="space-y-4"
      >
        {filteredFAQs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No questions found matching your search.</p>
          </div>
        ) : (
          filteredFAQs.map((faq, index) => (
            <div
              key={faq.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-amber-300 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-800">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-amber-500 flex-shrink-0 ml-4" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0 ml-4" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        )}
      </motion.div>

      {/* Still Have Questions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-12 bg-amber-50 border border-amber-200 rounded-xl p-8 text-center"
      >
        <h2 className="text-xl font-bold text-gray-800 mb-2">Still Have Questions?</h2>
        <p className="text-gray-600 mb-6">
          Can't find the answer you're looking for? We're here to help.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="mailto:support@steepsoothe.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors"
          >
            Contact Support
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 hover:border-amber-500 text-gray-700 rounded-lg transition-colors"
          >
            Visit Contact Page
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default FAQ