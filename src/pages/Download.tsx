import React from 'react';

export default function Download() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-32 text-center">
      <h1 className="font-serif text-7xl mb-8 text-black">Get MAYA for Desktop</h1>
      <p className="text-xl text-black max-w-2xl mx-auto mb-16 leading-relaxed">
        Experience the power of collaborative AI with our native desktop application. 
        Fast, secure, and built for your workflow.
      </p>
      
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
        <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M0 3.449L9.75 2.1V11.7H0V3.449zm0 17.101L9.75 21.9V12.3H0v8.25zM10.5 1.95L24 0v11.7H10.5V1.95zM10.5 22.05V12.3H24v11.7l-13.5-1.95z"/></svg>
          </div>
          <h3 className="text-xl font-bold mb-2 text-black">Windows</h3>
          <p className="text-sm text-black mb-8 opacity-60">Windows 10 or later</p>
          <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:opacity-90 transition-colors">Download .exe</button>
        </div>
        
        <div className="bg-white p-10 rounded-3xl border-2 border-black shadow-xl scale-105">
          <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05 1.88-3.08 1.88-1.07 0-1.48-.65-2.68-.65-1.23 0-1.63.63-2.68.65-1.05.02-2.23-.98-3.23-1.98C3.35 18.15 1.8 14.18 1.8 10.95c0-3.3 2.05-5.05 4.03-5.05 1.05 0 2.03.73 2.68.73.63 0 1.78-.83 3.03-.83 1.05 0 2.38.38 3.18 1.35-2.6 1.53-2.18 5.15.5 6.23-1.08 2.58-2.48 5.25-3.17 6.9zM12.03 5.05c-.03-2.3 1.88-4.28 4.1-4.33.05 2.25-1.98 4.38-4.1 4.33z"/></svg>
          </div>
          <h3 className="text-xl font-bold mb-2 text-black">macOS</h3>
          <p className="text-sm text-black mb-8 opacity-60">Intel or Apple Silicon</p>
          <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:opacity-90 transition-colors">Download .dmg</button>
        </div>
        
        <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.341-3.369-1.341-.454-1.152-1.11-1.459-1.11-1.459-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg>
          </div>
          <h3 className="text-xl font-bold mb-2 text-black">Linux</h3>
          <p className="text-sm text-black mb-8 opacity-60">AppImage or .deb</p>
          <button className="w-full bg-black text-white py-3 rounded-xl font-medium hover:opacity-90 transition-colors">Download .AppImage</button>
        </div>
      </div>
      
      <p className="text-black text-sm">
        By downloading, you agree to our <a href="/terms" className="underline">Terms of Service</a>.
      </p>
    </div>
  );
}
