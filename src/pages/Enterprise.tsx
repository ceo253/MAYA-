import React from 'react';

export default function Enterprise() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-32">
      <div className="max-w-3xl mb-24">
        <h1 className="font-serif text-7xl mb-8 text-black">AI for the modern enterprise.</h1>
        <p className="text-2xl text-black leading-relaxed">
          Scale your AI operations with enterprise-grade security, centralized management, and collaborative workflows.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-16 mb-32">
        <div className="space-y-6">
          <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
          </div>
          <h3 className="text-3xl font-serif text-black">Security & Compliance</h3>
          <p className="text-black text-lg leading-relaxed">
            MAYA Enterprise offers advanced security features including SSO integration, audit logs, and data residency controls to meet your compliance requirements.
          </p>
        </div>
        <div className="space-y-6">
          <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
          </div>
          <h3 className="text-3xl font-serif text-black">Team Collaboration</h3>
          <p className="text-black text-lg leading-relaxed">
            Share agent configurations and prompt libraries across your organization. Maintain consistency and accelerate AI adoption across teams.
          </p>
        </div>
      </div>
      
      <div className="bg-black text-white p-16 rounded-[40px] text-center">
        <h2 className="font-serif text-5xl mb-8">Ready to empower your team?</h2>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Join hundreds of forward-thinking companies using MAYA to build the future of work.
        </p>
        <button className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors">
          Contact Sales
        </button>
      </div>
    </div>
  );
}
