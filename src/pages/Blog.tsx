import React from 'react';

export default function Blog() {
  const posts = [
    { title: "Announcing MAYA v2.0", date: "Oct 24, 2024", category: "Product" },
    { title: "Why Privacy Matters in the Age of AI", date: "Oct 15, 2024", category: "Security" },
    { title: "Building Collaborative Workflows with MAYA", date: "Oct 02, 2024", category: "Guides" },
    { title: "The Future of Local LLMs", date: "Sep 20, 2024", category: "Insights" },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-8 py-20">
      <h1 className="font-serif text-7xl mb-20">Blog</h1>
      <div className="grid md:grid-cols-2 gap-12">
        {posts.map((post, i) => (
          <div key={i} className="group cursor-pointer">
            <div className="bg-brand-gray aspect-[16/9] rounded-[40px] mb-8 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 group-hover:scale-105 transition-transform duration-500"></div>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[10px] font-bold text-black uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-gray-100">{post.category}</span>
              <span className="text-xs text-black">{post.date}</span>
            </div>
            <h2 className="font-serif text-4xl group-hover:underline transition-colors text-black">{post.title}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
