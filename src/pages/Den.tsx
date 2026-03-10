import React from 'react';

export default function Den() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-20">
      <div className="flex items-center justify-between mb-16">
        <div>
          <h1 className="font-serif text-6xl mb-4 text-black">The Den</h1>
          <p className="text-xl text-black">The community hub for MAYA users and developers.</p>
        </div>
        <button className="bg-black text-white px-6 py-3 rounded-full font-medium hover:opacity-90">Join Community</button>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-black transition-colors cursor-pointer group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gray-100 rounded-full"></div>
              <div>
                <p className="font-bold text-sm text-black">User_{i}23</p>
                <p className="text-[10px] text-black uppercase font-bold">Contributor</p>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-4 group-hover:underline transition-colors text-black">Shared a new Browser Operator workflow for LinkedIn</h3>
            <p className="text-black text-sm leading-relaxed mb-6">
              This workflow automates lead extraction from LinkedIn Sales Navigator and saves it directly to a local CSV.
            </p>
            <div className="flex items-center gap-4 text-xs text-black">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                124
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                12
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
