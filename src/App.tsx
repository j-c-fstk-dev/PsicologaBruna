/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Brain, 
  Users, 
  ShieldCheck, 
  Heart, 
  Target, 
  Utensils, 
  ChevronDown, 
  Instagram,
  MapPin,
  Globe,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WhatsApp = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.653a11.888 11.888 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const WHATSAPP_URL = "https://wa.me/5512991147309"; // Updated with professional's WhatsApp

const Button = ({ children, className = "", variant = "primary", fullWidth = false, ...props }: any) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 rounded-lg font-medium transition-all duration-200 cursor-pointer";
  const variants: any = {
    primary: "bg-primary text-white hover:bg-btn-hover shadow-sm",
    secondary: "bg-white text-primary border border-primary hover:bg-bg-warm",
  };
  
  return (
    <a 
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
};

const SectionTitle = ({ title, centered = true }: { title: string, centered?: boolean }) => (
  <h2 className={`mb-12 ${centered ? 'text-center' : ''}`}>
    {title}
  </h2>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-primary/10 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left focus:outline-none"
      >
        <span className="text-lg font-medium text-text-primary">{question}</span>
        <ChevronDown className={`h-5 w-5 text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-text-secondary">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-secondary selection:text-primary">
      {/* 1 HERO */}
      <section id="hero" className="bg-bg-warm section-padding overflow-hidden">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              <h1 className="text-text-primary">
                Você sente que a ansiedade está dominando seus pensamentos?
              </h1>
              <p className="text-xl text-text-secondary">
                Terapia para desenvolver mais segurança emocional, lidar melhor com a ansiedade e construir relações mais saudáveis.
              </p>
              <p className="text-text-secondary font-medium">
                Atendimento psicológico com abordagem em Terapia Cognitivo-Comportamental (TCC).
              </p>
              <ul className="flex flex-wrap gap-4 mt-2">
                {['Ansiedade', 'Relacionamentos', 'Segurança emocional'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-text-primary font-medium">
                    <span className="text-primary font-bold">✔</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <Button className="gap-2">
                  <WhatsApp className="h-5 w-5" />
                  Agendar conversa pelo WhatsApp
                </Button>
                <p className="mt-3 text-sm text-text-secondary italic">
                  A primeira conversa também pode ser um momento para tirar dúvidas e entender se a terapia faz sentido para você.
                </p>
                <p className="mt-4 text-sm text-text-secondary flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Atendimento em Pindamonhangaba e online.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative order-first lg:order-last"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl bg-secondary/20">
                <img 
                  src="https://res.cloudinary.com/dr0weongo/image/upload/v1773442631/brunagalera_h8agoc.jpg" 
                  alt="Psicóloga Bruna Galera" 
                  className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-secondary/30 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2 TRUST INTRO */}
      <section id="trust-intro" className="bg-white section-padding">
        <div className="container-custom text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle title="Um espaço seguro para cuidar da sua saúde emocional." />
            <p className="text-text-secondary">
              A terapia é um processo de autoconhecimento e desenvolvimento emocional. Aqui você encontra um ambiente acolhedor, confidencial e sem julgamentos para compreender melhor suas emoções e construir mudanças reais na sua vida.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3 ABOUT THE PSYCHOLOGIST */}
      <section id="about" className="section-padding bg-bg-warm">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://res.cloudinary.com/dr0weongo/image/upload/v1773443724/brunagalera2_vllino.jpg" 
                alt="Psicóloga Bruna Galera" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-text-primary">Sobre a Psicóloga Bruna Galera</h2>
              <div className="flex flex-col gap-4 text-text-secondary">
                <p>
                  Sou psicóloga e trabalho ajudando pessoas a compreender melhor suas emoções, lidar com a ansiedade e desenvolver relações mais saudáveis consigo mesmas e com os outros.
                </p>
                <p>
                  Minha abordagem é baseada na Terapia Cognitivo-Comportamental (TCC), uma metodologia científica reconhecida que ajuda a identificar padrões de pensamento e comportamento que podem estar gerando sofrimento emocional.
                </p>
                <p>
                  O objetivo do processo terapêutico é desenvolver mais autonomia emocional, autoconhecimento e estratégias práticas para lidar com os desafios do dia a dia.
                </p>
                <p>
                  Meu trabalho é oferecer um espaço seguro e acolhedor para que cada pessoa possa se entender melhor e construir mudanças positivas em sua vida.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4 PROBLEMS SHE HELPS WITH */}
      <section id="problems" className="bg-white section-padding">
        <div className="container-custom">
          <SectionTitle title="Como a terapia pode te ajudar" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Brain, title: "Ansiedade constante", desc: "Você sente que sua mente não desacelera e vive preocupada com o futuro? A terapia ajuda a compreender os gatilhos da ansiedade e desenvolver formas mais saudáveis de lidar com esses pensamentos." },
              { icon: Users, title: "Dificuldade em relacionamentos", desc: "Aprenda a compreender melhor suas emoções, melhorar a comunicação e construir relações mais equilibradas." },
              { icon: ShieldCheck, title: "Insegurança emocional", desc: "Desenvolva mais segurança emocional e fortaleça sua autoestima para lidar melhor com os desafios do dia a dia." },
              { icon: Heart, title: "Pensamentos autocríticos", desc: "Aprenda a reconhecer padrões de pensamento autocríticos e desenvolver uma relação mais acolhedora consigo mesma." },
              { icon: Target, title: "Dificuldade em estabelecer limites", desc: "Desenvolva a capacidade de estabelecer limites saudáveis e priorizar suas próprias necessidades sem culpa." },
              { icon: Utensils, title: "Relação difícil com alimentação ou imagem corporal", desc: "Trabalhe a aceitação e desenvolva uma relação mais saudável com seu corpo e com a alimentação." },
            ].map((card, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-bg-warm border border-primary/5 hover:border-primary/20 transition-colors group"
              >
                <card.icon className="h-10 w-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="mb-4 text-text-primary">{card.title}</h3>
                <p className="text-text-secondary text-base">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 HOW THERAPY WORKS */}
      <section id="how-it-works" className="section-padding bg-bg-warm">
        <div className="container-custom">
          <SectionTitle title="Como funciona o processo terapêutico" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-primary/20 -translate-y-1/2 z-0" />
            
            {[
              { step: "01", title: "Primeira conversa", desc: "Uma conversa inicial para entender sua história, suas dificuldades e seus objetivos com a terapia." },
              { step: "02", title: "Processo terapêutico", desc: "Durante as sessões você aprende a identificar padrões de pensamento, emoções e comportamentos que impactam sua vida." },
              { step: "03", title: "Desenvolvimento emocional", desc: "O objetivo é construir novas formas de lidar com desafios, fortalecendo sua segurança emocional e autonomia." }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative z-10 bg-bg-warm p-8 rounded-2xl flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-serif mb-6 shadow-lg">
                  {item.step}
                </div>
                <h3 className="mb-4 text-text-primary">{item.title}</h3>
                <p className="text-text-secondary">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center max-w-2xl mx-auto"
          >
            <p className="text-text-secondary mb-8 text-lg">
              Se você sente que precisa de apoio para lidar com esses desafios, a terapia pode ser um passo importante.
            </p>
            <Button className="gap-2">
              <WhatsApp className="h-5 w-5" />
              Agendar conversa pelo WhatsApp
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 6 BENEFITS OF THERAPY */}
      <section id="benefits" className="bg-white section-padding">
        <div className="container-custom">
          <SectionTitle title="Benefícios da terapia" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Mais clareza emocional",
              "Melhor qualidade nos relacionamentos",
              "Maior autoconhecimento",
              "Redução da ansiedade"
            ].map((benefit, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl border border-secondary flex flex-col items-center text-center gap-4 hover:bg-bg-warm transition-colors"
              >
                <div className="p-3 rounded-full bg-secondary/20">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <span className="font-medium text-text-primary">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7 ATTENDANCE MODALITIES */}
      <section id="modalities" className="section-padding bg-bg-warm">
        <div className="container-custom">
          <SectionTitle title="Modalidades de Atendimento" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-2xl shadow-sm border border-primary/5 flex flex-col items-center text-center"
            >
              <MapPin className="h-12 w-12 text-primary mb-6" />
              <h3 className="mb-4">Atendimento presencial</h3>
              <p className="text-text-secondary font-medium">Pindamonhangaba – SP</p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-2xl shadow-sm border border-primary/5 flex flex-col items-center text-center"
            >
              <Globe className="h-12 w-12 text-primary mb-6" />
              <h3 className="mb-4">Atendimento online</h3>
              <p className="text-text-secondary font-medium">Para pessoas de qualquer lugar do Brasil.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8 CALL TO ACTION */}
      <section id="cta-mid" className="bg-primary py-20">
        <div className="container-custom text-center text-white max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-6">Comece seu processo de cuidado emocional.</h2>
            <p className="text-white/90 mb-10 text-xl">
              Se você sente que precisa de apoio para lidar com a ansiedade ou com seus relacionamentos, a terapia pode ser um passo importante.
            </p>
            <Button variant="secondary" className="!bg-white !text-primary border-none hover:!bg-bg-warm">
              <WhatsApp className="h-5 w-5 mr-2" />
              Agendar conversa pelo WhatsApp
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 9 FAQ */}
      <section id="faq" className="bg-white section-padding">
        <div className="container-custom max-w-3xl">
          <SectionTitle title="Perguntas frequentes" />
          <div className="space-y-2">
            <FAQItem 
              question="Quanto tempo dura cada sessão?" 
              answer="Cada sessão tem duração média de 50 minutos." 
            />
            <FAQItem 
              question="A terapia é confidencial?" 
              answer="Sim. Todo o processo segue rigorosamente o código de ética da psicologia." 
            />
            <FAQItem 
              question="Preciso estar em crise para fazer terapia?" 
              answer="Não. Muitas pessoas procuram terapia para desenvolver autoconhecimento, melhorar sua qualidade de vida e compreender melhor suas emoções." 
            />
            <FAQItem 
              question="A terapia online funciona?" 
              answer="Sim. A terapia online apresenta excelentes resultados e segue as mesmas diretrizes profissionais do atendimento presencial." 
            />
          </div>
        </div>
      </section>

      {/* 10 FINAL CONTACT SECTION */}
      <section id="contact" className="section-padding bg-bg-warm">
        <div className="container-custom text-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-12 rounded-3xl shadow-sm border border-primary/10"
          >
            <SectionTitle title="Agende sua primeira conversa" />
            <p className="text-text-secondary mb-10">
              Dar o primeiro passo pode parecer difícil, mas você não precisa passar por isso sozinha.
              <br /><br />
              Se você sente que chegou o momento de cuidar melhor da sua saúde emocional, entre em contato para tirar dúvidas ou agendar uma conversa inicial.
            </p>
            <Button className="gap-2" fullWidth>
              <WhatsApp className="h-5 w-5" />
              Agendar conversa pelo WhatsApp
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 11 FOOTER */}
      <footer className="bg-white pt-16 pb-8 border-t border-primary/10">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div className="flex flex-col gap-4">
              <h3 className="text-primary font-serif">Psicóloga Bruna Galera</h3>
              <p className="text-text-secondary text-base">Atendimento psicológico especializado em TCC.</p>
              <div className="flex flex-col gap-2 mt-2">
                <p className="text-text-secondary text-sm flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  psicobrunagalera@gmail.com
                </p>
                <p className="text-text-secondary text-sm flex items-center gap-2">
                  <WhatsApp className="h-4 w-4" />
                  +55 12 99114-7309
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-text-primary uppercase tracking-wider text-sm">Localização</h4>
              <p className="text-text-secondary text-base flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 shrink-0" />
                Rua Dr. Gregório Costa, 237 - Smart Office, Pindamonhangaba, Brazil
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-text-primary uppercase tracking-wider text-sm">Redes Sociais</h4>
              <div className="flex flex-col gap-4">
                <a 
                  href="https://www.instagram.com/psicobrunagalera?igsh=dnZnbWdueng5cm04" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-primary transition-colors flex items-center gap-2"
                >
                  <Instagram className="h-5 w-5" />
                  Instagram
                </a>
                <a href={WHATSAPP_URL} className="text-text-secondary hover:text-primary transition-colors flex items-center gap-2">
                  <WhatsApp className="h-5 w-5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-primary/5 text-center">
            <p className="text-sm text-text-secondary/60 italic">
              "Este site tem caráter informativo e segue as diretrizes do Conselho Federal de Psicologia."
            </p>
            <p className="mt-4 text-xs text-text-secondary/40">
              © {new Date().getFullYear()} Psicóloga Bruna Galera. Todos os direitos reservados.
            </p>
            <p className="mt-2 text-[10px] text-text-secondary/30">
              Site produzido por Jorge C. Consultor Digital.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button for Mobile */}
      <div className="fixed bottom-6 right-6 lg:hidden z-50">
        <a 
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white p-4 rounded-full shadow-lg flex items-center justify-center animate-bounce"
        >
          <WhatsApp className="h-6 w-6" />
        </a>
      </div>
    </div>
  );
}
