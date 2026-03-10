import React from 'react';

export default function Features() {
  const features = [
    { title: "Multi-LLM Support", desc: "Connect to GPT-4, Claude, Llama, and more.", icon: "🧠" },
    { title: "Browser Operator", desc: "Automate web tasks with AI-driven browsing.", icon: "🌐" },
    { title: "Local First", desc: "Your data stays on your machine, always.", icon: "🏠" },
    { title: "Team Sharing", desc: "Collaborate on prompts and workflows.", icon: "👥" },
    { title: "Custom Agents", desc: "Build specialized AI assistants for any task.", icon: "🤖" },
    { title: "API Integration", desc: "Connect your own keys and external tools.", icon: "🔌" },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-8 py-32">
      <h1 className="font-serif text-7xl mb-12 text-center text-black">Powerful features for AI power users.</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {features.map((f, i) => (
          <div key={i} className="p-12 rounded-[40px] bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-4xl mb-6">{f.icon}</div>
            <h3 className="text-2xl font-bold mb-4 text-black">{f.title}</h3>
            <p className="text-black leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
