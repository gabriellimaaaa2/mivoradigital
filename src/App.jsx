import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Instagram, Star, Check, ArrowRight, Sparkles, Zap, Shield, Globe, Settings } from 'lucide-react'
import logo from './assets/logo.png'
import modelo1 from './assets/modelo1.jpg'
import modelo2 from './assets/modelo2.jpg'
import modelo3 from './assets/modelo3.jpg'
import './App.css'

function App() {
  const [selectedPlan, setSelectedPlan] = useState(null)

  const plans = [
    {
      id: 1,
      name: "Site Básico com Domínio Gratuito",
      originalPrice: "R$ 1.200",
      promoPrice: "R$ 850",
      maintenance: "R$ 150",
      features: [
        "Site profissional moderno",
        "Painel administrativo simples",
        "Alterar textos do site",
        "Adicionar e remover produtos",
        "Editar planos já cadastrados",
        "Domínio gratuito incluso",
        "Manual completo de uso"
      ]
    },
    {
      id: 2,
      name: "Site + Hospedagem Profissional + Painel Avançado",
      originalPrice: "R$ 1.800",
      promoPrice: "R$ 1.250",
      maintenance: "R$ 200",
      features: [
        "Site profissional moderno",
        "Painel administrativo avançado",
        "Alterar textos e cores do site",
        "Adicionar/remover produtos e promoções",
        "Editar planos cadastrados",
        "Hospedagem profissional",
        "Domínio profissional",
        "Manual completo de uso"
      ]
    },
    {
      id: 3,
      name: "Site + Hospedagem Profissional + Instagram + E-book",
      originalPrice: "R$ 2.500",
      promoPrice: "R$ 1.800",
      maintenance: "R$ 250",
      features: [
        "Site profissional moderno",
        "Painel administrativo avançado",
        "Alterar textos e cores do site",
        "Adicionar/remover produtos e promoções",
        "Editar planos cadastrados",
        "Hospedagem profissional",
        "Domínio profissional",
        "Manual completo de uso",
        "Organização do Instagram da empresa",
        "E-book exclusivo de vendas e conversão"
      ]
    },
    {
      id: 4,
      name: "Plano Personalizado",
      originalPrice: "Sob consulta",
      promoPrice: "Sob consulta",
      maintenance: "Sob consulta",
      features: [
        "Quer algo da sua escolha?",
        "Funcionalidades customizadas",
        "Desenvolvimento sob medida",
        "Consultoria especializada",
        "Suporte dedicado"
      ]
    }
  ]

  const whatsappNumber = "+558898581489"
  const instagramUrl = "https://www.instagram.com/mivoradigital/"

  const handleWhatsApp = (planName) => {
    const message = `Olá! Tenho interesse no plano "${planName}". Gostaria de mais informações.`
    const url = `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }

  // Componente de ícone do WhatsApp personalizado
  const WhatsAppIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.488"/>
    </svg>
  )

  return (
    <div className="min-h-screen bg-[#09090b] text-white overflow-x-hidden">
      {/* Header */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="sticky top-0 z-50 bg-[#09090b]/95 backdrop-blur-sm border-b border-[#8c52ff]/20"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <img src={logo} alt="Mivora Digital" className="h-16 w-auto" />
            <div>
              <h1 className="text-xl font-bold text-white">Mivora Digital</h1>
              <p className="text-sm text-[#8c52ff]">Soluções Digitais Profissionais</p>
            </div>
          </motion.div>
          
          <div className="flex items-center space-x-4">
            <motion.a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full bg-[#8c52ff]/20 hover:bg-[#8c52ff]/30 transition-colors"
            >
              <Instagram className="h-5 w-5 text-[#8c52ff]" />
            </motion.a>
            <motion.button
              onClick={() => handleWhatsApp("Informações Gerais")}
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full bg-green-600/20 hover:bg-green-600/30 transition-colors"
            >
              <WhatsAppIcon className="h-5 w-5 text-green-400" />
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#8c52ff]/10 via-transparent to-[#8c52ff]/5" />
        <motion.div 
          className="container mx-auto text-center relative z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-[#8c52ff]/20 rounded-full px-4 py-2 mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
          >
            <Sparkles className="h-4 w-4 text-[#8c52ff]" />
            <span className="text-sm text-[#8c52ff] font-medium">Soluções Digitais Premium</span>
          </motion.div>
          
          <motion.h1 
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-[#8c52ff] to-white bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            Transforme Sua Presença Digital
          </motion.h1>
          
          <motion.p 
            className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            Sites profissionais com painel administrativo completo, hospedagem premium e suporte especializado
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            <button 
              onClick={() => document.getElementById('plans').scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#8c52ff] hover:bg-[#7c47e6] text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[#8c52ff]/25 flex items-center"
            >
              Ver Planos
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button 
              onClick={() => handleWhatsApp("Consultoria Gratuita")}
              className="border border-[#8c52ff] text-[#8c52ff] hover:bg-[#8c52ff] hover:text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 flex items-center"
            >
              <WhatsAppIcon className="mr-2 h-5 w-5" />
              Consultoria Gratuita
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-[#8c52ff]/5">
        <div className="container mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Por que escolher a Mivora Digital?
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Oferecemos soluções completas com tecnologia de ponta e suporte especializado
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Painel em Tempo Real", desc: "Alterações refletidas instantaneamente no seu site" },
              { icon: Shield, title: "Hospedagem Segura", desc: "Servidores profissionais com máxima segurança" },
              { icon: Globe, title: "Domínio Profissional", desc: "Seu endereço na web com credibilidade" },
              { icon: Settings, title: "Suporte Completo", desc: "Manual detalhado e manutenção especializada" }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="text-center p-6 rounded-2xl bg-gradient-to-b from-[#8c52ff]/10 to-transparent border border-[#8c52ff]/20 hover:border-[#8c52ff]/40 transition-all duration-300"
              >
                <div className="mb-4 flex justify-center">
                  <feature.icon className="h-8 w-8 text-[#8c52ff]" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-300">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Models Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-[#8c52ff]/5 to-transparent">
        <div className="container mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Modelos e Inspirações
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Confira alguns exemplos de sites modernos e profissionais que criamos
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              { img: modelo1, title: "Site Corporativo", desc: "Design moderno com foco em conversão e experiência do usuário" },
              { img: modelo2, title: "Design Clean", desc: "Interface limpa e minimalista com alta performance" },
              { img: modelo3, title: "Site Responsivo", desc: "Totalmente adaptado para celular, tablet e desktop" }
            ].map((model, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-[#8c52ff]/10 to-transparent border border-[#8c52ff]/20 hover:border-[#8c52ff]/40 transition-all duration-300">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={model.img} 
                      alt={model.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-2">{model.title}</h3>
                    <p className="text-gray-300 text-sm">{model.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button 
              onClick={() => handleWhatsApp("Quero ver mais modelos e inspirações")}
              className="bg-[#8c52ff] hover:bg-[#7c47e6] text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[#8c52ff]/25 flex items-center mx-auto"
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Ver Mais Modelos
            </button>
          </motion.div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
              Escolha o Plano Ideal
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Soluções personalizadas para cada necessidade do seu negócio
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`relative ${index === 1 ? 'lg:scale-105' : ''}`}
              >
                {index === 1 && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <div className="bg-[#8c52ff] text-white px-4 py-1 text-sm font-semibold rounded-full flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Mais Popular
                    </div>
                  </div>
                )}
                
                <div className={`h-full bg-gradient-to-b from-[#8c52ff]/10 to-transparent border-[#8c52ff]/30 hover:border-[#8c52ff]/50 transition-all duration-300 rounded-lg p-6 ${index === 1 ? 'border-[#8c52ff]/50' : 'border border-[#8c52ff]/30'}`}>
                  <div className="text-center pb-4">
                    <h3 className="text-lg font-bold text-white mb-2">
                      {plan.name}
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-center space-x-2">
                        {plan.id !== 4 ? (
                          <>
                            <span className="text-xl text-gray-400 line-through">{plan.originalPrice}</span>
                            <span className="text-2xl font-bold text-[#8c52ff]">{plan.promoPrice}</span>
                          </>
                        ) : (
                          <span className="text-2xl font-bold text-[#8c52ff]">{plan.promoPrice}</span>
                        )}
                      </div>
                      {plan.id !== 4 && (
                        <p className="text-sm text-gray-300">
                          Manutenção opcional: <span className="text-[#8c52ff] font-semibold">{plan.maintenance}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start space-x-3">
                          <Check className="h-4 w-4 text-[#8c52ff] mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="pt-4 space-y-3">
                      {plan.id !== 4 && (
                        <button 
                          onClick={() => setSelectedPlan(plan)}
                          className="w-full border border-[#8c52ff] text-[#8c52ff] hover:bg-[#8c52ff] hover:text-white py-2 px-4 rounded-lg transition-all duration-300"
                        >
                          Mais Detalhes
                        </button>
                      )}
                      
                      <button 
                        onClick={() => handleWhatsApp(plan.name)}
                        className="w-full bg-[#8c52ff] hover:bg-[#7c47e6] text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
                      >
                        <WhatsAppIcon className="mr-2 h-4 w-4" />
                        {plan.id === 4 ? 'Fale Conosco' : 'Contratar Agora'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#8c52ff]/20 via-[#8c52ff]/10 to-[#8c52ff]/20">
        <motion.div 
          className="container mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Pronto para Transformar Seu Negócio?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco e descubra como podemos levar sua presença digital ao próximo nível
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => handleWhatsApp("Quero começar agora")}
              className="bg-[#8c52ff] hover:bg-[#7c47e6] text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-[#8c52ff]/25 flex items-center"
            >
              <WhatsAppIcon className="mr-2 h-6 w-6" />
              Falar no WhatsApp
            </button>
            <button 
              onClick={() => window.open(instagramUrl, '_blank')}
              className="border border-[#8c52ff] text-[#8c52ff] hover:bg-[#8c52ff] hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 flex items-center"
            >
              <Instagram className="mr-2 h-6 w-6" />
              Seguir no Instagram
            </button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-[#8c52ff]/20">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img src={logo} alt="Mivora Digital" className="h-12 w-auto" />
              <div>
                <h3 className="text-lg font-bold text-white">Mivora Digital</h3>
                <p className="text-sm text-gray-400">Soluções Digitais Profissionais</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <motion.a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="text-gray-400 hover:text-[#8c52ff] transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </motion.a>
              <motion.button
                onClick={() => handleWhatsApp("Contato via Footer")}
                whileHover={{ scale: 1.1 }}
                className="text-gray-400 hover:text-green-400 transition-colors"
              >
                <WhatsAppIcon className="h-6 w-6" />
              </motion.button>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-[#8c52ff]/20 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 Mivora Digital. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>

      {/* Modal for Plan Details */}
      {selectedPlan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedPlan(null)}>
          <div className="bg-[#09090b] border border-[#8c52ff]/30 text-white max-w-2xl w-full rounded-lg p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl text-[#8c52ff] font-bold">{selectedPlan.name}</h2>
              <button onClick={() => setSelectedPlan(null)} className="text-gray-400 hover:text-white">✕</button>
            </div>
            <p className="text-gray-300 mb-4">Detalhes completos do plano</p>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-[#8c52ff] mb-2">Funcionalidades Incluídas:</h4>
                <ul className="space-y-2">
                  {selectedPlan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <Check className="h-4 w-4 text-[#8c52ff] mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4">
                <button 
                  onClick={() => {
                    handleWhatsApp(selectedPlan.name)
                    setSelectedPlan(null)
                  }}
                  className="w-full bg-[#8c52ff] hover:bg-[#7c47e6] text-white font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center"
                >
                  <WhatsAppIcon className="mr-2 h-4 w-4" />
                  Contratar Este Plano
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
