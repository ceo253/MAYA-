import React from 'react';

export default function ApiReference() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-20">
      <h1 className="font-serif text-6xl mb-12">API Reference</h1>
      <div className="prose prose-gray max-w-none">
        <p className="text-xl text-black mb-12">
          Build custom extensions and integrations with the MAYA API.
        </p>
        <div className="space-y-12">
          <section>
            <h2 className="font-serif text-3xl mb-4 text-black">Authentication</h2>
            <p className="text-black mb-4">All API requests require a valid API key passed in the Authorization header.</p>
            <div className="bg-black text-white p-6 rounded-2xl font-mono text-sm">
              Authorization: Bearer YOUR_API_KEY
            </div>
          </section>
          <section>
            <h2 className="font-serif text-3xl mb-4 text-black">Endpoints</h2>
            <div className="space-y-6">
              <div className="border-b border-gray-100 pb-6">
                <div className="flex items-center gap-4 mb-2">
                  <span className="bg-gray-100 text-black px-2 py-1 rounded text-[10px] font-bold">GET</span>
                  <code className="text-sm font-bold text-black">/v1/agents</code>
                </div>
                <p className="text-sm text-black">List all available agents in your local environment.</p>
              </div>
              <div className="border-b border-gray-100 pb-6">
                <div className="flex items-center gap-4 mb-2">
                  <span className="bg-gray-100 text-black px-2 py-1 rounded text-[10px] font-bold">POST</span>
                  <code className="text-sm font-bold text-black">/v1/execute</code>
                </div>
                <p className="text-sm text-black">Execute a specific workflow or task.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
