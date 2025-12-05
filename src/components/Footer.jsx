import React from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Wrench, Heart, ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const menuItems = [
    { label: 'Início', sectionId: 'hero' },
    { label: 'Sobre', sectionId: 'about' },
    { label: 'Serviços', sectionId: 'services' },
    { label: 'Contato', sectionId: 'contact' }
  ]

  const services = [
    'Serviços Elétricos',
    'Hidráulica',
    'Pinturas',
    'Montagem de Móveis',
    'Manutenção Geral',
    'Reformas'
  ]

  const contactInfo = [
    { icon: Phone, text: '(41) 98512-4091', href: 'tel:(41) 98512-4091' },
    { icon: MapPin, text: 'Curitiba e Região' },
    { icon: Clock, text: 'Segunda à Sábado: 8h às 18h' }
  ]

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden pb-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 border-4 border-white rounded-full animate-pulse"></div>
        <div className="absolute bottom-32 right-32 w-24 h-24 border-4 border-white rounded-full animate-pulse animation-delay-200"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-4 border-white rounded-full animate-pulse animation-delay-400"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info */}
            <motion.div
              className="lg:col-span-2 space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {/* Logo */}
              <motion.div 
                className="flex items-center space-x-3"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center justify-center w-12 h-12 bg-primary-500 rounded-lg shadow-lg">
                  <Wrench className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Marido de Aluguel</h3>
                  <p className="text-primary-400 font-medium">Curitiba</p>
                </div>
              </motion.div>

              <p className="text-gray-300 text-lg leading-relaxed max-w-md">
                Especialistas em soluções para sua casa. Oferecemos serviços de qualidade 
                com profissionais qualificados e atendimento personalizado em Curitiba e região.
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon
                  return (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3 group"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="w-8 h-8 bg-primary-500/20 rounded-lg flex items-center justify-center group-hover:bg-primary-500/30 transition-colors duration-300">
                        <IconComponent className="w-4 h-4 text-primary-400" />
                      </div>
                      {info.href ? (
                        <a 
                          href={info.href}
                          className="text-gray-300 hover:text-white transition-colors duration-300"
                        >
                          {info.text}
                        </a>
                      ) : (
                        <span className="text-gray-300">{info.text}</span>
                      )}
                    </motion.div>
                  )
                })}
              </div>

              {/* Emergency Notice */}
              <motion.div
                className="bg-red-500/20 border border-red-500/30 rounded-lg p-4"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-2 text-red-400">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="font-semibold text-sm">Emergências 24h disponível</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold text-white">Menu</h4>
              <nav className="space-y-3">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={index}
                    onClick={() => scrollToSection(item.sectionId)}
                    className="block text-gray-300 hover:text-white hover:translate-x-2 transition-all duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </nav>
            </motion.div>

            {/* Services */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold text-white">Serviços</h4>
              <nav className="space-y-3">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    className="text-gray-300 hover:text-white transition-colors duration-300 text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {service}
                  </motion.div>
                ))}
              </nav>

              {/* CTA Button */}
              <motion.a
                href="tel:(41) 98512-4091"
                className="inline-flex items-center space-x-2 bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 mt-6"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <Phone className="w-4 h-4" />
                <span>Ligar Agora</span>
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 pb-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <motion.div
              className="text-gray-400 text-sm text-center md:text-left"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <p>
                © {new Date().getFullYear()} Marido de Aluguel Cwb. Todos os direitos reservados.
              </p>
              <p className="mt-1">
                Criado com <a href="https://papum.ai" target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:text-primary-300 transition-colors duration-300"><em>Papum</em></a>
              </p>
            </motion.div>

            <motion.div
              className="flex items-center space-x-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <span className="text-gray-400 text-sm">Feito com</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-gray-400 text-sm">para sua casa</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary-500 hover:bg-primary-600 text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  )
}