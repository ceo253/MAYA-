/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import Home from './pages/Home.tsx';
import Docs from './pages/Docs.tsx';
import Download from './pages/Download.tsx';
import Enterprise from './pages/Enterprise.tsx';
import Den from './pages/Den.tsx';
import Features from './pages/Features.tsx';
import Security from './pages/Security.tsx';
import About from './pages/About.tsx';
import Terms from './pages/Terms.tsx';
import Privacy from './pages/Privacy.tsx';
import Contact from './pages/Contact.tsx';
import Blog from './pages/Blog.tsx';
import ApiReference from './pages/ApiReference.tsx';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="docs" element={<Docs />} />
          <Route path="download" element={<Download />} />
          <Route path="enterprise" element={<Enterprise />} />
          <Route path="den" element={<Den />} />
          <Route path="features" element={<Features />} />
          <Route path="security" element={<Security />} />
          <Route path="about" element={<About />} />
          <Route path="terms" element={<Terms />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="contact" element={<Contact />} />
          <Route path="blog" element={<Blog />} />
          <Route path="api-reference" element={<ApiReference />} />
        </Route>
      </Routes>
    </Router>
  );
}
