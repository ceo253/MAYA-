import React from 'react';

export default function Security() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-32">
      <div className="max-w-3xl mx-auto text-center mb-24">
        <h1 className="font-serif text-7xl mb-8 text-black">Security by design.</h1>
        <p className="text-xl text-black leading-relaxed">
          We believe privacy is a fundamental right. MAYA is built from the ground up to keep your data secure and under your control.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-16">
        <div className="space-y-8">
          <h2 className="font-serif text-4xl text-black">Local Data Storage</h2>
          <p className="text-black leading-relaxed">
            Unlike other AI platforms, MAYA stores all your conversation history, agent configurations, and personal data locally on your device. We never see your data, and we never use it to train models.
          </p>
          <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
            <h4 className="font-bold mb-2 text-black">Encryption at Rest</h4>
            <p className="text-sm text-black">Your local database is encrypted using industry-standard AES-256 encryption.</p>
          </div>
        </div>
        <div className="space-y-8">
          <h2 className="font-serif text-4xl text-black">Bring Your Own Keys</h2>
          <p className="text-black leading-relaxed">
            MAYA acts as a secure bridge between you and LLM providers. You provide your own API keys, which are stored securely in your system's keychain and never transmitted to our servers.
          </p>
          <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100">
            <h4 className="font-bold mb-2 text-black">Direct API Communication</h4>
            <p className="text-sm text-black">Communication happens directly between your machine and the LLM provider's API.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
