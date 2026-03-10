import React from 'react';

export default function Docs() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-20">
      <h1 className="font-serif text-6xl mb-12">Documentation</h1>
      <div className="grid md:grid-cols-[250px_1fr] gap-16">
        <aside className="space-y-8">
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest text-black mb-4">Getting Started</h4>
            <ul className="space-y-3 text-sm text-black">
              <li><a href="#" className="hover:underline transition-colors">Introduction</a></li>
              <li><a href="#" className="hover:underline transition-colors">Installation</a></li>
              <li><a href="#" className="hover:underline transition-colors">Quick Start</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-widest text-black mb-4">Core Concepts</h4>
            <ul className="space-y-3 text-sm text-black">
              <li><a href="#" className="hover:underline transition-colors">Agents</a></li>
              <li><a href="#" className="hover:underline transition-colors">Workflows</a></li>
              <li><a href="#" className="hover:underline transition-colors">Privacy & Security</a></li>
            </ul>
          </div>
        </aside>
        <article className="prose prose-gray max-w-none">
          <h2 className="font-serif text-3xl mb-6 text-black">Introduction to MAYA</h2>
          <p className="text-black leading-relaxed mb-6">
            MAYA is designed to be the most secure and collaborative environment for working with Large Language Models. 
            Whether you are a solo developer or part of a large enterprise, MAYA provides the tools you need to build, 
            share, and scale your AI workflows.
          </p>
          <h3 className="font-serif text-2xl mb-4 text-black">Why MAYA?</h3>
          <ul className="list-disc pl-6 space-y-3 text-black">
            <li><strong>Privacy First:</strong> Your API keys and data never leave your machine.</li>
            <li><strong>Open Source:</strong> Fully transparent and extensible.</li>
            <li><strong>Collaborative:</strong> Share workflows with your team in one click.</li>
          </ul>
        </article>
      </div>
    </div>
  );
}
