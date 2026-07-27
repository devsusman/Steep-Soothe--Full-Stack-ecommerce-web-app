import { motion } from 'framer-motion'
import { Leaf, Heart, Globe, Award } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Leaf,
      title: 'Sustainably Sourced',
      desc: 'We partner directly with small-scale tea farmers who use organic, regenerative practices. No pesticides, no shortcuts — just pure, clean tea.'
    },
    {
      icon: Heart,
      title: 'Crafted with Care',
      desc: 'Every batch is hand-picked at peak freshness and processed using time-honored techniques passed down through generations.'
    },

    {
      icon: Award,
      title: 'Quality First',
      desc: 'Each tea undergoes rigorous tasting and lab testing before it earns the Steep & Soothe seal of approval.'
    }
  ]

  const team = [
    { name: 'Mei Chen', role: 'Founder & Tea Master', emoji: '👩‍🌾' },
    { name: 'Raj Patel', role: 'Head of Sourcing', emoji: '🧑‍🌾' },
    { name: 'Yuki Tanaka', role: 'Quality Director', emoji: '👩‍🔬' },
    { name: 'Omar Hassan', role: 'Wellness Advisor', emoji: '🧑‍⚕️' }
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-20">
      {/* Hero */}
      <section className="text-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-6xl mb-6 block">🍃</span>
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">
            Our Story
          </h1>
          <p className="text-xl text-text-muted leading-relaxed max-w-2xl mx-auto">
            Steep & Soothe began in 2020 with a simple mission: to share the world's finest 
            artisan teas while supporting the communities that cultivate them.
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-2xl font-bold mb-4">From Garden to Cup</h2>
          <p className="text-text-muted leading-relaxed mb-4">
            It all started during a trip to the tea gardens of Assam, where our founder Mei 
            witnessed the incredible care that goes into every leaf. She realized that most 
            people never experience tea in its true form — processed, packaged, and stripped 
            of its character long before reaching the cup.
          </p>
          <p className="text-text-muted leading-relaxed">
            Today, Steep & Soothe works directly with 40+ family farms across 8 countries, 
            ensuring fair wages and sustainable practices while delivering the freshest 
            loose-leaf teas to your door.
          </p>
        </div>
        <div className="bg-bg-card border border-border rounded-2xl p-8 text-center">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <span className="text-3xl font-bold text-accent">40+</span>
              <p className="text-sm text-text-muted mt-1">Partner Farms</p>
            </div>
            <div>
              <span className="text-3xl font-bold text-accent">8</span>
              <p className="text-sm text-text-muted mt-1">Countries</p>
            </div>
            <div>
              <span className="text-3xl font-bold text-accent">120+</span>
              <p className="text-sm text-text-muted mt-1">Tea Varieties</p>
            </div>
            <div>
              <span className="text-3xl font-bold text-accent">50K+</span>
              <p className="text-sm text-text-muted mt-1">Happy Customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section>
        <h2 className="text-2xl font-bold text-center mb-10">What We Stand For</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-bg-card border border-border rounded-xl p-6 hover:border-primary-light transition-colors"
            >
              <value.icon className="w-8 h-8 text-accent mb-4" />
              <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section>
        <h2 className="text-2xl font-bold text-center mb-10">Meet the Team</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, idx) => (
            <div key={idx} className="bg-bg-card border border-border rounded-xl p-6 text-center">
              <span className="text-5xl mb-3 block">{member.emoji}</span>
              <h3 className="font-semibold">{member.name}</h3>
              <p className="text-sm text-text-muted">{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About