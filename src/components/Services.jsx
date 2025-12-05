import React from 'react'
import { motion } from 'framer-motion'
import { 
  Zap, 
  Wrench, 
  Paintbrush, 
  Hammer, 
  Settings, 
  Shield, 
  Clock, 
  CheckCircle,
  Phone,
  Star,
  ArrowRight,
  Tool
} from 'lucide-react'

export default function Services() {
  const mainServices = [
    {
      icon: Zap,
      title: 'Serviços Elétricos',
      description: 'Instalações, reparos e manutenção elétrica completa',
      features: [
        'Instalação de pontos de luz e tomadas',
        'Troca de disjuntores e quadros elétricos',
        'Reparo em curtos-circuitos',
        'Instalação de ventiladores e lustres',
        'Cabeamento estruturado'
      ],
      price: 'A partir de R$ 80',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-600'
    },
    {
      icon: Wrench,
      title: 'Serviços Hidráulicos',
      description: 'Soluções completas para instalações hidráulicas',
      features: [
        'Desentupimento de pias e ralos',
        'Instalação e reparo de torneiras',
        'Troca de registros e válvulas',
        'Reparo de vazamentos',
        'Instalação de chuveiros'
      ],
      price: 'A partir de R$ 90',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      icon: Paintbrush,
      title: 'Pinturas',
      description: 'Pintura interna e externa com acabamento profissional',
      features: [
        'Pintura de paredes internas',
        'Pintura de fachadas',
        'Aplicação de texturas',
        'Preparo de superfícies',
        'Pintura de portões e grades'
      ],
      price: 'A partir de R$ 25/m²',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      icon: Hammer,
      title: 'Montagem de Móveis',
      description: 'Montagem profissional de móveis e equipamentos',
      features: [
        'Montagem de móveis planejados',
        'Montagem de estantes e prateleiras',
        'Instalação de TV na parede',
        'Montagem de camas e guarda-roupas',
        'Instalação de cortinas e persianas'
      ],
      price: 'A partir de R$ 70',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      icon: Settings,
      title: 'Manutenção Geral',
      description: 'Reparos e manutenções diversas para sua casa',
      features: [
        'Conserto de fechaduras',
        'Instalação de prateleiras',
        'Reparo em dobradiças',
        'Ajustes em portas e janelas',
        'Pequenos reparos diversos'
      ],
      price: 'A partir de R$ 60',
      color: 'from-gray-500 to-slate-600',
      bgColor: 'bg-gray-50',
      textColor: 'text-gray-600'
    },
    {
      icon: Tool,
      title: 'Reformas Pequenas',
      description: 'Pequenas reformas e adaptações residenciais',
      features: [
        'Instalação de azulejos',
        'Reparo em pisos e rodapés',
        'Instalação de espelhos',
        'Vedação com silicone',
        'Adaptações para acessibilidade'
      ],
      price: 'Sob consulta',
      color: 'from-red-500 to-pink-500',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600'
    }
  ]

  const guarantees = [
    { icon: Shield, title: 'Garantia de Qualidade', description: '90 dias de garantia em todos os serviços' },
    { icon: Clock, title: 'Pontualidade', description: 'Atendimento no horário marcado' },
    { icon: Star, title: 'Profissionais Qualificados', description: 'Equipe experiente e treinada' },
    { icon: CheckCircle, title: 'Orçamento Gratuito', description: 'Avaliação sem compromisso' }
  ]

  return (
    <section id="services" className="section-padding bg-gradient-to-br from-white via-gray-50 to-primary-50">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="text-center max-w-4xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Nossos Serviços
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Oferecemos soluções completas para sua casa com qualidade profissional 
            e preços justos. Confira nossos principais serviços.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainServices.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                {/* Header */}
                <div className={`${service.bgColor} p-6 relative overflow-hidden`}>
                  <motion.div
                    className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {service.description}
                  </p>
                  
                  {/* Price Badge */}
                  <motion.div
                    className={`inline-flex items-center px-3 py-1 rounded-full bg-white/80 backdrop-blur-sm ${service.textColor} font-bold text-sm mt-3`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {service.price}
                  </motion.div>
                </div>

                {/* Features */}
                <div className="p-6">
                  <h4 className="font-bold text-gray-900 mb-4">Inclui:</h4>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        className="flex items-start space-x-3 text-gray-600"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 + featureIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm leading-relaxed">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <motion.a
                    href="tel:(41) 98512-4091"
                    className={`mt-6 w-full flex items-center justify-center space-x-2 bg-gradient-to-r ${service.color} text-white py-3 px-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 group-hover:scale-105`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone className="w-4 h-4" />
                    <span>Solicitar Orçamento</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Guarantees Section */}
        <motion.div
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <motion.h3
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Por que Escolher Nossos Serviços?
            </motion.h3>
            <motion.p
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Oferecemos muito mais que simples reparos. Nossa missão é cuidar da sua casa com profissionalismo.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {guarantees.map((guarantee, index) => {
              const IconComponent = guarantee.icon
              return (
                <motion.div
                  key={index}
                  className="text-center group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg transition-shadow duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <IconComponent className="w-8 h-8 text-white" />
                  </motion.div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                    {guarantee.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {guarantee.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Emergency Call Section */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-red-500 to-red-600 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <motion.div
              className="absolute top-4 right-4 w-24 h-24 border-4 border-white rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute bottom-8 left-8 w-16 h-16 border-4 border-white rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />
          </div>

          <div className="relative z-10">
            <motion.h3
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Precisa de Atendimento Urgente?
            </motion.h3>
            <motion.p
              className="text-xl mb-8 opacity-90"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Atendemos emergências 24 horas em toda Curitiba
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <motion.a
                href="tel:(41) 98512-4091"
                className="flex items-center space-x-3 bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 shadow-xl transition-all duration-300"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="w-6 h-6" />
                <span>(41) 98512-4091</span>
              </motion.a>
              
              <motion.div
                className="text-sm opacity-80 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.8 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
              >
                Resposta rápida para emergências
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}