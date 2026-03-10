import React from 'react';

export default function About() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-32">
      <div className="max-w-3xl mx-auto text-center mb-32">
        <h1 className="font-serif text-7xl mb-8">Our Mission</h1>
        <p className="text-2xl text-black leading-relaxed italic">
          "To democratize access to powerful AI while ensuring complete privacy and fostering collaboration."
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-24 items-center mb-32">
        <div>
          <h2 className="font-serif text-5xl mb-8 text-black">Built for the future of work.</h2>
          <p className="text-black text-lg leading-relaxed mb-6">
            MAYA was founded by a group of developers and privacy advocates who were frustrated by the lack of secure, collaborative tools in the AI space. 
          </p>
          <p className="text-black text-lg leading-relaxed">
            We believe that the future of AI is local, open, and collaborative. Our goal is to provide the infrastructure that allows teams to harness the power of LLMs without compromising their security or ownership of data.
          </p>
        </div>
        <div className="bg-brand-gray aspect-square rounded-[60px] flex items-center justify-center">
          <div className="w-32 h-32 bg-black rounded-3xl flex items-center justify-center">
            <svg className="w-20 h-20 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
