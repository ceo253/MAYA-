import React from 'react';

export default function Privacy() {
  return (
    <div className="max-w-[800px] mx-auto px-8 py-32">
      <h1 className="font-serif text-6xl mb-12 text-black">Privacy Policy</h1>
      <div className="prose prose-gray max-w-none space-y-8 text-black leading-relaxed">
        <section>
          <h2 className="font-serif text-3xl text-black mb-4">Your Data, Your Control</h2>
          <p>At MAYA, we take your privacy seriously. Our core philosophy is that your data should never leave your machine unless you explicitly choose to send it to an LLM provider.</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-black mb-4">Information We Collect</h2>
          <p>We do not collect any personal information, conversation history, or API keys. All such data is stored locally on your device.</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-black mb-4">Third-Party Services</h2>
          <p>When you use MAYA to interact with LLM providers (like OpenAI or Anthropic), your data is sent directly to those providers. We encourage you to review their respective privacy policies.</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-black mb-4">Updates</h2>
          <p>We may update this policy from time to time. Any changes will be posted on this page with an updated revision date.</p>
        </section>
      </div>
    </div>
  );
}
