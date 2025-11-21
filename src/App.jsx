import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import { FaRocket, FaChartLine, FaCode, FaCheck } from 'react-icons/fa';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })



  const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#process', label: 'How We Work' },
    { href: '#pricing', label: 'Pricing' },
  ];



const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

  const handleSubmit = (e) => {
    e.preventDefault()
    window.location.href = `mailto:info@truescale.com?subject=Inquiry from ${formData.name}&body=${formData.message}`
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }


//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     const response = await fetch('/api/contact', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(formData),
//     });

//     if (response.ok) {
//       alert('Message sent successfully!');
//       setFormData({ name: '', email: '', message: '' });
//     } else {
//       alert('Something went wrong. Please try again.');
//     }
//   } catch (error) {
//     console.error('Error submitting form:', error);
//     alert('Network error. Please try again later.');
//   }
// };


  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="container px-4">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="text-4xl p-2 font-bold bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              TrueScale
            </a>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-indigo-600 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a href="#contact" className="btn-primary">Get Started</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-600"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="md:hidden py-4 border-t border-gray-100"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block py-2 text-gray-600 hover:text-indigo-600 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a href="#contact" className="block py-2 btn-primary text-center mt-4">Get Started</a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-white">
        <div className="container px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Build Your <span className="bg-linear-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Bubble.io</span> App
              <br />Without Breaking the Bank
            </h1>
            <p className="text-xl text-gray-600 mb-12">
              We specialize in building powerful, cost-effective Bubble.io applications
              that scale with your business. Get started with your MVP for just $700.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#pricing" className="btn-primary">View Pricing</a>
              <a href="#contact" className="btn-outline">Contact Us</a>
            </div>
          </motion.div>
        </div>
      </section>


      {/* Features Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="container px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-gray-800">Our Services</h2>
            <p className="text-xl text-gray-600 mt-2 mb-12 max-w-3xl mx-auto">
              From quick MVPs to full-scale applications, we provide end-to-end solutions for your Bubble.io development needs.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { icon: <FaRocket />, title: 'Quick MVP Development', desc: 'Launch your MVP in record time with our streamlined development process.' },
              { icon: <FaChartLine />, title: 'App Optimization', desc: 'Improve your existing Bubble.io app\'s performance and scalability.' },
              { icon: <FaCode />, title: 'Custom Development', desc: 'Full-stack development services using modern frameworks and best practices.' },
            ].map((item, idx) => (
              <motion.div key={idx} variants={fadeUp} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
                <div className="w-12 h-12 bg-linear-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white mb-6 text-xl">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-white">
        <div className="container px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-gray-800">How We Work</h2>
          </motion.div>

          <motion.div
            className="max-w-3xl mx-auto mt-12 space-y-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              'Discovery Call',
              'Proposal & Planning',
              'Development & Testing',
              'Launch & Support',
            ].map((step, idx) => (
              <motion.div key={idx} variants={fadeUp} className="flex items-start gap-6">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">{step}</h3>
                  <p className="text-gray-600">
                    {[
                      'We discuss your needs and goals to understand how we can best help you succeed.',
                      'We create a detailed plan and timeline for your project with clear deliverables.',
                      'We build and test your application with regular updates and feedback sessions.',
                      'We ensure a smooth launch and provide ongoing support as needed.',
                    ][idx]}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="container px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-gray-800">Simple, Transparent Pricing</h2>
          </motion.div>

          <motion.div
            className="max-w-sm mx-auto mt-12"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-br from-indigo-500 to-purple-500 opacity-10 rounded-full translate-x-8 -translate-y-8"></div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-2 text-gray-800">MVP Package</h3>
                <div className="text-5xl font-bold text-indigo-600 mb-6">$700</div>
                <ul className="space-y-4 mb-8">
                  {[
                    'Basic Bubble.io setup',
                    'Core functionality',
                    'Basic UI design',
                    '1 week delivery',
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <FaCheck className="text-green-500 w-5 h-5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="block py-3 rounded-lg bg-indigo-600 text-white font-semibold text-center hover:bg-indigo-700 transition">
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
  


      {/* Contact Section */}
<section id="contact" className="py-20 bg-gray-50">
  <div className="container px-4">
    <h2 className="section-title text-center text-3xl font-bold text-gray-800">
      Let's Build Something Great
    </h2>
    <p className="text-center text-gray-600 mt-2">
      Fill out the form below and we’ll get back to you shortly.
    </p>
    <div className="max-w-xl mx-auto mt-12">
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-xl p-8 space-y-6">
        <div>
          <label htmlFor="name" className="block mb-2 text-sm font-semibold text-gray-700">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="Your full name"
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block mb-2 text-sm font-semibold text-gray-700">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <label htmlFor="message" className="block mb-2 text-sm font-semibold text-gray-700">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
            placeholder="Tell us about your project..."
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-200"
        >
          Send Message
        </button>
      </form>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="  bg-indigo-600  border-spacing-5  text-white py-12">
        <div className="container">
          <div className="text-center">
            <div className="text-8xl font-bold p-2 mb-6">TrueScale</div>
            <p className="text-white/80 max-w-md mx-auto mb-8">
              Building powerful Bubble.io applications that scale without breaking the bank
            </p>
            <div className="flex justify-center gap-8 mb-8">
              <a href="#services" className="text-white/80 hover:text-white transition-colors">Services</a>
              <a href="#process" className="text-white/80 hover:text-white transition-colors">How We Work</a>
              <a href="#pricing" className="text-white/80 hover:text-white transition-colors">Pricing</a>
              <a href="#contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
            </div>
            <div className="text-white/60 text-sm">
              © {new Date().getFullYear()} TrueScale. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
