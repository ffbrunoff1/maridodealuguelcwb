import React from 'react'
import { motion } from 'framer-motion'
import { Phone, CheckCircle, Star, Clock, Shield, MapPin } from 'lucide-react'

export default function Hero() {
  const benefits = [
    { icon: Clock, text: 'Atendimento Rápido' },
    { icon: Shield, text: 'Serviço Garantido' },
    { icon: Star, text: 'Profissionais Qualificados' },
    { icon: MapPin, text: 'Atendemos Curitiba' }
  ]

  const services = [
    '🔧 Reparos Elétricos',
    '🚰 Hidráulica',
    '🔨 Instalações',
    '🎨 Pinturas',
    '🪟 Vidraçaria',
    '📱 Montagem de Móveis'
  ]

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-800" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-white rounded-full"
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-32 right-16 w-24 h-24 bg-accent-400 rounded-full"
          animate={{ 
            y: [0, 20, 0],
            x: [0, 10, 0]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-16 h-16 bg-white rounded-full"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Content */}
          <motion.div
            className="text-white space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block">Marido de</span>
                <span className="block text-gradient bg-gradient-to-r from-accent-400 to-accent-200 bg-clip-text text-transparent">
                  Aluguel
                </span>
                <span className="block text-3xl md:text-4xl lg:text-5xl font-semibold text-primary-200">
                  em Curitiba
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-primary-100 max-w-2xl leading-relaxed">
                Soluções completas para sua casa! Reparos, instalações e manutenção 
                com qualidade profissional e atendimento rápido.
              </p>
            </motion.div>

            {/* Benefits */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon
                return (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg p-3"
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <IconComponent className="w-5 h-5 text-accent-300 flex-shrink-0" />
                    <span className="text-sm font-medium">{benefit.text}</span>
                  </motion.div>
                )
              })}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 pt-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <motion.a
                href="tel:(41) 98512-4091"
                className="flex items-center justify-center space-x-3 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-6 h-6" />
                <span>Ligar Agora</span>
              </motion.a>
              
              <motion.button
                onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-2 border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Ver Serviços
              </motion.button>
            </motion.div>

            {/* Quick Contact Info */}
            <motion.div
              className="flex items-center space-x-6 text-sm text-primary-200 pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>(41) 98512-4091</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Curitiba e Região</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Services Preview */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl"
              whileInView={{ y: [20, 0], opacity: [0, 1] }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Nossos Serviços
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-primary-50 transition-colors duration-300 group"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    whileHover={{ x: 10 }}
                  >
                    <CheckCircle className="w-5 h-5 text-primary-500 group-hover:text-primary-600 transition-colors duration-300" />
                    <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-300">
                      {service}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-8 p-4 bg-gradient-to-r from-primary-50 to-accent-50 rounded-lg border-l-4 border-primary-500"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6 }}
              >
                <p className="text-sm font-medium text-gray-700">
                  <Star className="inline w-4 h-4 text-accent-500 mr-2" />
                  Orçamento gratuito e sem compromisso
                </p>
              </motion.div>
            </motion.div>

            {/* Floating Stats */}
            <motion.div
              className="grid grid-cols-3 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              {[
                { number: '500+', label: 'Clientes Satisfeitos' },
                { number: '24h', label: 'Atendimento Rápido' },
                { number: '100%', label: 'Qualidade Garantida' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="bg-white/90 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg"
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileInView={{ 
                    rotateY: [0, 360],
                  }}
                  transition={{ 
                    hover: { duration: 0.3 },
                    rotateY: { duration: 1, delay: 1.4 + index * 0.2 }
                  }}
                >
                  <div className="text-2xl font-bold text-primary-600">{stat.number}</div>
                  <div className="text-xs text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  )
}