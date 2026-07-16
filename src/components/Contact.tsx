import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Copy, Check, Send, Sparkles, MessageSquare } from 'lucide-react';
import { CONTACT_INFO } from '../data';

export default function Contact() {
  const [copiedType, setCopiedType] = useState<'email' | 'whatsapp' | null>(null);
  
  // Brief builder states
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [selectedService, setSelectedService] = useState('Creative Graphic Design');
  const [projectBrief, setProjectBrief] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCopy = (text: string, type: 'email' | 'whatsapp') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const getWhatsAppMessageUrl = () => {
    const baseText = `Hello Abdullah,\n\nI visited your portfolio and would like to hire you!\n\n*Name:* ${clientName || 'N/A'}\n*Email:* ${clientEmail || 'N/A'}\n*Service:* ${selectedService}\n*Brief:* ${projectBrief || 'N/A'}\n\nLet's connect!`;
    const encodedText = encodeURIComponent(baseText);
    return `https://wa.me/923185340873?text=${encodedText}`;
  };

  const getEmailUrl = () => {
    const subject = encodeURIComponent(`Inquiry: ${selectedService} - ${clientName}`);
    const body = encodeURIComponent(`Hello Abdullah,\n\nI visited your portfolio and would like to discuss a project with you.\n\nName: ${clientName}\nEmail: ${clientEmail}\nService: ${selectedService}\n\nProject Brief:\n${projectBrief}\n\nBest regards,\n${clientName}`);
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent, method: 'whatsapp' | 'email') => {
    e.preventDefault();
    if (!clientName || !projectBrief) {
      alert('Please fill out your Name and Project Brief first.');
      return;
    }

    // Redirect to respective link
    if (method === 'whatsapp') {
      window.open(getWhatsAppMessageUrl(), '_blank');
    } else {
      window.open(getEmailUrl(), '_blank');
    }

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setClientName('');
      setClientEmail('');
      setProjectBrief('');
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-obsidian-950 px-6 relative">
      {/* Background radial gradient */}
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] rounded-full bg-glint-emerald/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-3"
          >
            <span className="font-mono text-xs tracking-[0.2em] text-glint-neon uppercase font-bold">
              // Contact
            </span>
          </motion.div>
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-3xl sm:text-4xl text-zinc-100 tracking-tight uppercase italic"
          >
            LET'S COLLABORATE
          </motion.h3>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-16 h-1 bg-glint-neon mx-auto mt-4 origin-center"
          />

          {/* Bold, sharp closing line requested */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-zinc-300 text-base sm:text-lg leading-relaxed font-sans font-light"
          >
            Ready to elevate your visual identity? Let's collaborate on your next freelance campaign or contract project.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-start">
          
          {/* Left Side: Contact details card */}
          <div className="lg:col-span-5 space-y-6">
            <h4 className="font-display font-bold text-lg text-zinc-200 tracking-widest uppercase mb-4">
              DIRECT CHANNELS
            </h4>

            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between p-5 rounded-none bg-obsidian-900 border border-glint-neon/10 hover:border-glint-neon/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-none bg-glint-neon/10 border border-glint-neon/20 flex items-center justify-center">
                  <Mail className="w-4.5 h-4.5 text-glint-neon" />
                </div>
                <div>
                  <p className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase leading-none mb-1">
                    EMAIL ME
                  </p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-display font-semibold text-sm sm:text-base text-zinc-100 hover:text-glint-neon transition-colors duration-200"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(CONTACT_INFO.email, 'email')}
                className="w-8 h-8 rounded-none bg-obsidian-950 border border-glint-neon/10 flex items-center justify-center text-zinc-500 hover:text-glint-neon transition-colors cursor-pointer"
                title="Copy Email"
              >
                {copiedType === 'email' ? <Check className="w-4 h-4 text-glint-neon" /> : <Copy className="w-4 h-4" />}
              </button>
            </motion.div>

            {/* WhatsApp Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center justify-between p-5 rounded-none bg-obsidian-900 border border-glint-neon/10 hover:border-glint-neon/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-none bg-glint-neon/10 border border-glint-neon/20 flex items-center justify-center">
                  <Phone className="w-4.5 h-4.5 text-glint-neon" />
                </div>
                <div>
                  <p className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase leading-none mb-1">
                    WHATSAPP ME
                  </p>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display font-semibold text-sm sm:text-base text-zinc-100 hover:text-glint-neon transition-colors duration-200"
                  >
                    {CONTACT_INFO.whatsapp}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(CONTACT_INFO.whatsapp, 'whatsapp')}
                className="w-8 h-8 rounded-none bg-obsidian-950 border border-glint-neon/10 flex items-center justify-center text-zinc-500 hover:text-glint-neon transition-colors cursor-pointer"
                title="Copy Number"
              >
                {copiedType === 'whatsapp' ? <Check className="w-4 h-4 text-glint-neon" /> : <Copy className="w-4 h-4" />}
              </button>
            </motion.div>

            {/* Dynamic visual box */}
            <div className="hidden lg:block p-6 rounded-none bg-gradient-to-br from-obsidian-900 to-obsidian-950 border border-glint-neon/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-glint-neon/5 rounded-full blur-xl" />
              <p className="font-mono text-[9px] text-glint-neon tracking-widest uppercase mb-2 font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3 animate-pulse" />
                FREELANCE INQUIRIES
              </p>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                I am currently accepting select freelance branding campaigns and advanced Photoshop composite commissions. Reach out directly or fill out the project builder to begin!
              </p>
            </div>
          </div>

          {/* Right Side: The Brief Builder Form */}
          <div className="lg:col-span-7 bg-obsidian-900 border border-glint-neon/10 p-8 rounded-none shadow-xl shadow-black/40 relative">
            <h4 className="font-display font-bold text-lg text-zinc-200 tracking-widest uppercase mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-glint-neon" />
              PROJECT BRIEF BUILDER
            </h4>

            <form className="space-y-6">
              {/* Row 1: Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-1.5 font-bold">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full px-4 py-3 bg-obsidian-950 border border-glint-neon/10 rounded-none focus:border-glint-neon/50 focus:outline-none text-sm text-zinc-200 font-sans"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-1.5 font-bold">
                    Your Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="e.g. john@example.com"
                    className="w-full px-4 py-3 bg-obsidian-950 border border-glint-neon/10 rounded-none focus:border-glint-neon/50 focus:outline-none text-sm text-zinc-200 font-sans"
                  />
                </div>
              </div>

              {/* Service Selection */}
              <div>
                <label className="block font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-1.5 font-bold">
                  Requested Service
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {['Creative Graphic Design', 'Premium Photoshop Editing'].map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`px-4 py-3 border rounded-none text-xs font-mono uppercase tracking-wider text-center transition-all duration-300 cursor-pointer ${
                        selectedService === service
                          ? 'border-glint-neon bg-glint-neon/5 text-glint-neon font-bold'
                          : 'border-glint-neon/10 bg-obsidian-950 text-zinc-400 hover:text-zinc-200 hover:border-glint-neon/30'
                      }`}
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </div>

              {/* Project Brief */}
              <div>
                <label className="block font-mono text-[9px] tracking-widest text-zinc-500 uppercase mb-1.5 font-bold">
                  Project Brief *
                </label>
                <textarea
                  required
                  value={projectBrief}
                  onChange={(e) => setProjectBrief(e.target.value)}
                  placeholder="Describe your design goals, timeline constraints, and details of the required assets..."
                  rows={4}
                  className="w-full px-4 py-3 bg-obsidian-950 border border-glint-neon/10 rounded-none focus:border-glint-neon/50 focus:outline-none text-sm text-zinc-200 font-sans resize-none"
                />
              </div>

              {/* CTA Send Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-glint-neon/10">
                {/* Send via WhatsApp */}
                <button
                  type="button"
                  onClick={(e) => handleSubmit(e, 'whatsapp')}
                  className="flex-1 px-6 py-3.5 bg-glint-neon hover:bg-white text-black font-mono text-xs tracking-widest uppercase rounded-none font-bold transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Send via WhatsApp
                  <Send className="w-3.5 h-3.5" />
                </button>

                {/* Send via Email */}
                <button
                  type="button"
                  onClick={(e) => handleSubmit(e, 'email')}
                  className="px-6 py-3.5 bg-transparent border border-glint-neon/40 hover:bg-glint-neon/10 text-white font-mono text-xs tracking-widest uppercase rounded-none font-bold transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Send via Email
                  <Mail className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Success Notification */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded bg-glint-neon/10 border border-glint-neon/20 flex items-center gap-3 text-glint-neon font-mono text-xs tracking-wide uppercase font-semibold"
                  >
                    <Check className="w-4.5 h-4.5" />
                    Brief generated! Redirecting to contact client...
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
