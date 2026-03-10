import React from 'react';

export default function Terms() {
  return (
    <div className="max-w-[800px] mx-auto px-8 py-32">
      <h1 className="font-serif text-6xl mb-12 text-black">Terms of Service</h1>
      <div className="prose prose-gray max-w-none space-y-8 text-black leading-relaxed">
        <section>
          <h2 className="font-serif text-3xl text-black mb-4">1. Acceptance of Terms</h2>
          <p>By downloading and using MAYA, you agree to be bound by these Terms of Service. If you do not agree, please do not use the application.</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-black mb-4">2. License</h2>
          <p>MAYA is released under the Apache 2.0 license. You are free to use, modify, and distribute the software in accordance with the terms of that license.</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-black mb-4">3. User Responsibility</h2>
          <p>You are responsible for the API keys you provide and the content generated through the application. MAYA does not monitor or control your interactions with LLM providers.</p>
        </section>
        <section>
          <h2 className="font-serif text-3xl text-black mb-4">4. Limitation of Liability</h2>
          <p>MAYA is provided "as is" without any warranties. We are not liable for any damages arising from the use or inability to use the software.</p>
        </section>
      </div>
    </div>
  );
}
