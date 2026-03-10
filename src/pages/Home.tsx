import React from 'react';
import { motion } from 'motion/react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function Home() {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* BEGIN: HeroSection */}
      <section className="max-w-[1400px] mx-auto px-8 pt-20 pb-32">
        <div className="max-w-4xl">
          <motion.h1 
            variants={itemVariants}
            className="hero-title font-serif text-[clamp(4rem,10vw,8rem)] text-black mb-10"
          >
            The most secure digital partner that works for you
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            className="text-xl md:text-2xl text-black leading-relaxed mb-12 max-w-2xl"
          >
            MAYA is the desktop app that lets you use 50+ LLMs, bring your own keys, and share your setups seamlessly with your team.
          </motion.p>
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-10"
          >
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-dark text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-all shadow-lg shadow-black/10" 
              href="#"
            >
              Download for free
            </motion.a>
            <motion.a 
              whileHover={{ x: 5 }}
              className="text-brand-dark font-medium border-b border-transparent hover:border-brand-dark transition-all" 
              href="#"
            >
              Contact sales
            </motion.a>
          </motion.div>
        </div>
      </section>
      {/* END: HeroSection */}

      {/* BEGIN: AppPreviewSection */}
      <motion.section 
        variants={itemVariants}
        className="max-w-[1200px] mx-auto px-8 pb-32"
      >
        <motion.div 
          whileHover={{ y: -10 }}
          className="bg-white rounded-2xl border border-gray-100 app-window-shadow overflow-hidden flex flex-col h-[700px] glass-card"
        >
          {/* Window Controls */}
          <div className="flex items-center justify-between px-6 py-4 bg-[#f9fafb]/50 border-b border-gray-100">
            <div className="flex gap-2">
              <motion.div whileHover={{ scale: 1.2 }} className="w-3.5 h-3.5 rounded-full bg-red-400 cursor-pointer"></motion.div>
              <motion.div whileHover={{ scale: 1.2 }} className="w-3.5 h-3.5 rounded-full bg-yellow-400 cursor-pointer"></motion.div>
              <motion.div whileHover={{ scale: 1.2 }} className="w-3.5 h-3.5 rounded-full bg-green-400 cursor-pointer"></motion.div>
            </div>
            <div className="text-xs font-medium text-black uppercase tracking-widest">MAYA</div>
            <div className="w-16"></div>
          </div>
          <div className="flex flex-1 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-72 bg-[#f9fafb]/30 border-r border-gray-100 p-6 flex flex-col gap-8 overflow-y-auto">
              <div className="space-y-4">
                {[
                  { name: 'Browser Operator', status: 'Active', color: 'bg-cham-green' },
                  { name: 'Digital Twin', status: 'Extended Digital You', color: 'bg-cham-teal' },
                  { name: 'Sales Inbound', status: 'Qualifies Leads', color: 'bg-cham-emerald' },
                  { name: 'Personal', status: 'Daily Tasks', color: 'bg-cham-lime' },
                ].map((agent) => (
                  <motion.div 
                    key={agent.name}
                    whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.8)' }}
                    className="flex items-center gap-3 p-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className={`w-3 h-3 rounded-full ${agent.color}`}></div>
                    <div>
                      <p className="text-sm font-semibold text-black">{agent.name}</p>
                      <p className="text-[10px] text-black uppercase font-bold">{agent.status}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="space-y-4 pt-4 border-t border-gray-200">
                <h4 className="text-[10px] font-bold text-black uppercase tracking-wider">Recent Tasks</h4>
                <div className="space-y-3">
                  {['Like Twitter replies...', 'Summarize Q3 revenue...', 'Draft follow-up...'].map((task) => (
                    <motion.div 
                      key={task}
                      whileHover={{ x: 5 }}
                      className="group cursor-pointer"
                    >
                      <p className="text-xs font-medium text-black truncate group-hover:underline transition-colors">{task}</p>
                      <p className="text-[10px] text-black">Just now</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </aside>
            {/* Main Content Area */}
            <main className="flex-1 flex flex-col p-8 bg-white/50 overflow-y-auto relative">
              <div className="space-y-8 max-w-2xl mx-auto w-full">
                <motion.div 
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="flex justify-end"
                >
                  <div className="bg-gray-100 rounded-2xl p-4 text-sm text-black leading-relaxed max-w-[80%] shadow-sm">
                    Here is a link to a tweet: https://x.com/user/status/12345. Like all the replies and save the user details to a CSV on your computer.
                  </div>
                </motion.div>
                <div className="space-y-3">
                  {[
                    'Navigates to tweet URL in browser',
                    'Scrolls to load and clicks "like" on all 42 replies',
                    'Extracts usernames and bio data',
                    'Writes tweet_replies.csv to local filesystem'
                  ].map((step, idx) => (
                    <motion.div 
                      key={step}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.5 + (idx * 0.3) }}
                      className="flex items-center gap-3 text-xs text-blue-500 font-medium pl-4"
                    >
                      <span className="opacity-50">❯</span>
                      <p className="text-black">{step}</p>
                    </motion.div>
                  ))}
                </div>
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3 }}
                  className="text-sm text-black leading-relaxed p-4 border-l-2 border-black bg-gray-50 rounded-r-lg"
                >
                  I have successfully liked 42 replies on that thread and saved the user details to "tweet_replies.csv" on your computer. Is there anything else you need?
                </motion.div>
              </div>
              {/* Bottom Input Area */}
              <div className="mt-auto pt-10">
                <motion.div 
                  whileFocus={{ scale: 1.01 }}
                  className="max-w-3xl mx-auto bg-gray-50/80 border border-gray-100 rounded-2xl p-6 shadow-inner"
                >
                  <p className="text-[10px] font-bold text-black uppercase tracking-widest mb-4">Describe your task</p>
                  <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4 focus-within:border-black transition-colors">
                    <p className="text-sm text-black leading-relaxed">
                      Open this Twitter thread, like all the replies, and extract the user details into a CSV file. <br />
                      <span className="text-black font-bold">[task]</span> Ensure you scroll through the entire thread to load all replies before interacting and extracting data. <br />
                      <span className="text-black font-bold">[context]</span> Save the extracted data as "tweet_replies.csv" on my desktop. <br />
                      <span className="text-black font-bold">[result]</span>
                    </p>
                  </div>
                  <div className="flex justify-end">
                    <motion.button 
                      whileHover={{ scale: 1.05, backgroundColor: '#000' }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-[#1d1d1f] text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors"
                    >
                      Run Task
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </main>
          </div>
        </motion.div>
      </motion.section>
      {/* END: AppPreviewSection */}

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-[1400px] mx-auto px-8 py-20 border-t border-gray-50"
      >
        <p className="text-center text-sm font-bold text-black uppercase tracking-widest mb-10">Trusted by teams at</p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all">
          {['Acme Corp', 'Globex', 'Soylent Corp', 'Initech', 'Umbrella'].map((company) => (
            <motion.div 
              key={company}
              whileHover={{ scale: 1.1, color: '#000' }}
              className="text-2xl font-bold font-serif cursor-default"
            >
              {company}
            </motion.div>
          ))}
        </div>
      </motion.section>

      <section className="max-w-[1400px] mx-auto px-8 py-32 bg-white/30">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-5xl mb-20 text-center text-black"
        >
          Everything you need for AI collaboration.
        </motion.h2>
        <div className="grid md:grid-cols-3 gap-16">
          {[
            {
              title: 'Multi-LLM Support',
              desc: 'Switch between GPT-4, Claude 3, Llama 3, and 50+ other models with a single interface. Use the best brain for every task.',
              color: 'text-cham-emerald',
              bg: 'bg-cham-green/10',
              icon: <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            },
            {
              title: 'Private Setups',
              desc: 'Bring your own API keys. Your data stays on your machine, and your configurations are encrypted and private by default.',
              color: 'text-cham-teal',
              bg: 'bg-cham-teal/10',
              icon: <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            },
            {
              title: 'Collaborative Workflows',
              desc: 'Share your agent configurations, prompt templates, and custom workflows with your entire team in one click.',
              color: 'text-cham-lime',
              bg: 'bg-cham-lime/10',
              icon: <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            }
          ].map((feature, idx) => (
            <motion.div 
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -5 }}
              className="space-y-4 p-6 rounded-2xl hover:bg-white transition-colors group"
            >
              <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center ${feature.color} group-hover:scale-110 transition-transform`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {feature.icon}
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-black">{feature.title}</h3>
              <p className="text-black leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-brand-gray/50 py-32">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-serif text-5xl mb-20 text-black"
          >
            Loved by developers.
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: "MAYA has completely changed how our team uses LLMs. Being able to share agent setups while keeping our keys private is a game changer.",
                author: "Sarah Jenkins",
                role: "CTO at TechFlow"
              },
              {
                quote: "The browser operator is magic. I can automate complex data extraction tasks in seconds that used to take hours of custom scripting.",
                author: "David Chen",
                role: "Lead Engineer at OpenSource Inc"
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={testimonial.author}
                initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-10 rounded-2xl shadow-sm glass-card"
              >
                <p className="text-xl text-black leading-relaxed mb-8 italic">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-black rounded-full"></div>
                  <div>
                    <p className="font-bold text-black">{testimonial.author}</p>
                    <p className="text-sm text-black">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[800px] mx-auto px-8 py-32">
        <motion.h2 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="font-serif text-5xl mb-16 text-center text-black"
        >
          Common Questions
        </motion.h2>
        <div className="space-y-8">
          {[
            { q: "Is MAYA really free?", a: "Yes, the core application is open source and free to use. You only pay for the API credits from the LLM providers you choose to use." },
            { q: "Where is my data stored?", a: "All your conversation history and configurations are stored locally on your machine. We do not store any of your data on our servers." },
            { q: "Can I use it with custom local models?", a: "Absolutely. MAYA supports local providers like Ollama and LM Studio right out of the box." }
          ].map((faq) => (
            <motion.div 
              key={faq.q}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="border-b border-gray-100 pb-8 group cursor-pointer"
            >
              <h3 className="text-lg font-semibold mb-3 group-hover:underline transition-colors text-black">{faq.q}</h3>
              <p className="text-black">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
