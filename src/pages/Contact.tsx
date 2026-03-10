import React from 'react';

export default function Contact() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-32">
      <div className="grid md:grid-cols-2 gap-24">
        <div>
          <h1 className="font-serif text-7xl mb-8 text-black">Get in touch.</h1>
          <p className="text-xl text-black leading-relaxed mb-12">
            Have questions about MAYA? We're here to help. Whether you're a developer, an enterprise, or just curious, feel free to reach out.
          </p>
          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest text-black mb-2">Email</h4>
              <p className="text-lg text-black">hello@maya.ai</p>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest text-black mb-2">Twitter</h4>
              <p className="text-lg text-black">@maya_ai</p>
            </div>
            <div>
              <h4 className="font-bold text-xs uppercase tracking-widest text-black mb-2">GitHub</h4>
              <p className="text-lg text-black">maya-ai/maya</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-12 rounded-[40px] border border-gray-100 shadow-sm">
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-black uppercase tracking-widest">First Name</label>
                <input type="text" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-black text-black" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-black uppercase tracking-widest">Last Name</label>
                <input type="text" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-black text-black" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-black uppercase tracking-widest">Email Address</label>
              <input type="email" className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-black text-black" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-black uppercase tracking-widest">Message</label>
              <textarea rows={4} className="w-full bg-gray-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-black text-black"></textarea>
            </div>
            <button className="w-full bg-black text-white py-4 rounded-xl font-bold hover:opacity-90 transition-colors">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}
