import { Route, Routes } from 'react-router-dom';

import About from './components/About';
import BlogPage from './components/BlogPage';
import CommunityGuidelines from './components/CommunityGuidelines';
import Contact from './components/Contact';
import FAQ from "./components/FAQ";
import FAQDetailed from "./components/FAQDetailed";
import Features from './components/Features';
import Footer from './components/Footer';
import ForgotPassword from './components/ForgotPassword';
import Global from './components/Global';
import HelpCenter from './components/HelpCenter';
import Home from './components/Home';
import HowItWorks from './components/HowItWorks';
import Navbar from './components/Navbar';
import Pricing from './components/Pricing';
import Product from './components/Product';
import React from 'react';
import ScienceBehindFocusmate from './components/ScienceBehindFocusmate';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Testimonials from "./components/Testimonials";
import WhatCanIDoOnFocusmate from './components/WhatCanIDoOnFocusmate';
import logo from './logo.svg';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<><Global /><Home /></>} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/features" element={<Features />} />
        <Route path="/product" element={<Product />} />
        <Route path="/what-can-i-do" element={<WhatCanIDoOnFocusmate />} />
        <Route path="/science-behind-focusmate" element={<ScienceBehindFocusmate />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/detailed-faq" element={<FAQDetailed />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/community-guidelines" element={<CommunityGuidelines />} />
        <Route path="/help-center" element={<HelpCenter />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
