'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Globe, ArrowRight, Instagram, Twitter, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Import subcomponents
import AboutSection from './components/AboutSection';
import FeaturedVideoSection from './components/FeaturedVideoSection';
import PhilosophySection from './components/PhilosophySection';
import ServicesSection from './components/ServicesSection';
import ManifestoModal from './components/ManifestoModal';

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [email, setEmail] = useState('');
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [isManifestoOpen, setIsManifestoOpen] = useState(false);

  // Background video loop and custom fade logic
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId: number | null = null;
    let fadeStartTime: number | null = null;
    let targetOpacity = 0;
    let startOpacity = 0;
    const fadeDuration = 500; // ms
    let isTransitioning = false;

    const setOpacity = (val: number) => {
      video.style.opacity = String(val);
    };

    // Initial opacity is 0
    setOpacity(0);

    const animateOpacity = (timestamp: number) => {
      if (!fadeStartTime) {
        fadeStartTime = timestamp;
      }
      const elapsed = timestamp - fadeStartTime;
      const progress = Math.min(elapsed / fadeDuration, 1);
      
      const currentOpacity = startOpacity + (targetOpacity - startOpacity) * progress;
      setOpacity(currentOpacity);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateOpacity);
      } else {
        isTransitioning = false;
      }
    };

    const startFade = (toOpacity: number) => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      startOpacity = parseFloat(video.style.opacity || '0');
      targetOpacity = toOpacity;
      fadeStartTime = null;
      isTransitioning = true;
      animationFrameId = requestAnimationFrame(animateOpacity);
    };

    const handleCanPlay = () => {
      video.play().catch((err) => console.log('Autoplay blocked or interrupted', err));
      startFade(1);
    };

    const handleTimeUpdate = () => {
      const remaining = video.duration - video.currentTime;
      // Fade out when remaining time <= 0.55s
      if (remaining <= 0.55 && !isTransitioning && parseFloat(video.style.opacity || '0') > 0.01) {
        startFade(0);
      }
    };

    const handleEnded = () => {
      // Set opacity to 0, wait 100ms, reset currentTime, play and fade back in
      setOpacity(0);
      setTimeout(() => {
        video.currentTime = 0;
        video.play()
          .then(() => startFade(1))
          .catch((err) => console.log('Play failed on loop restart:', err));
      }, 100);
    };

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    // Trigger canplay if already loaded
    if (video.readyState >= 3) {
      handleCanPlay();
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setEmailSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setEmailSubscribed(false);
      }, 4000);
    }
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden select-none">
      
      {/* SECTION 1: HERO */}
      <section className="min-h-screen overflow-hidden relative flex flex-col justify-between">
        
        {/* Background Video */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover object-bottom transition-opacity duration-0 pointer-events-none"
          muted
          autoPlay
          playsInline
          preload="auto"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
        />

        {/* Video overlay to ensure readability */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none" />

        {/* Navbar */}
        <header className="relative z-20 w-full px-6 py-6">
          <nav className="liquid-glass rounded-full max-w-5xl mx-auto px-6 py-3 flex items-center justify-between border border-white/10">
            {/* Left Nav */}
            <div className="flex items-center">
              <div className="flex items-center gap-2 cursor-pointer">
                <Globe className="w-6 h-6 text-white animate-[spin_8s_linear_infinite]" />
                <span className="text-white font-semibold text-lg tracking-tight">Asme</span>
              </div>
              <div className="hidden md:flex items-center gap-8 ml-10">
                <a href="#features" className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  Features
                </a>
                <a href="#pricing" className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  Pricing
                </a>
                <a href="#about" className="text-white/80 hover:text-white text-sm font-medium transition-colors">
                  About
                </a>
              </div>
            </div>

            {/* Right Nav */}
            <div className="flex items-center gap-6">
              <button className="text-white text-sm font-medium hover:text-white/80 transition-colors">
                Sign Up
              </button>
              <button className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium hover:bg-white/5 border border-white/10 transition-all">
                Login
              </button>
            </div>
          </nav>
        </header>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[10%] md:-translate-y-[12%] max-w-4xl mx-auto w-full">
          {/* Animated Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white tracking-tight leading-none mb-8 font-serif select-none"
          >
            Know it then <em className="italic font-normal">all</em>.
          </motion.h1>

          {/* Email Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl w-full mb-6"
          >
            <form
              onSubmit={handleEmailSubmit}
              className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3 border border-white/10 w-full"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={emailSubscribed ? 'Subscribed successfully' : 'Enter your email'}
                disabled={emailSubscribed}
                className="bg-transparent text-white placeholder:text-white/40 focus:outline-none flex-1 text-sm md:text-base border-none py-1.5"
              />
              <button
                type="submit"
                disabled={emailSubscribed}
                className={`rounded-full p-3 transition-all duration-300 flex items-center justify-center ${
                  emailSubscribed ? 'bg-green-500 text-white' : 'bg-white text-black hover:scale-105'
                }`}
              >
                {emailSubscribed ? <Check className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
              </button>
            </form>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/60 text-sm leading-relaxed px-4 max-w-lg mb-10"
          >
            Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates.
          </motion.p>

          {/* Manifesto Button */}
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setIsManifestoOpen(true)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 border border-white/10 transition-colors shadow-lg shadow-white/[0.02]"
          >
            Explore Manifesto
          </motion.button>
        </div>

        {/* Social Icons Footer */}
        <div className="relative z-10 flex justify-center gap-4 pb-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all border border-white/10"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all border border-white/10"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href="#"
            className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all border border-white/10"
          >
            <Globe className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* SECTION 2: ABOUT SECTION */}
      <div id="about">
        <AboutSection />
      </div>

      {/* SECTION 3: FEATURED VIDEO */}
      <div id="features">
        <FeaturedVideoSection />
      </div>

      {/* SECTION 4: PHILOSOPHY */}
      <PhilosophySection />

      {/* SECTION 5: SERVICES */}
      <div id="pricing">
        <ServicesSection />
      </div>

      {/* Interactive Manifesto Modal */}
      <ManifestoModal isOpen={isManifestoOpen} onClose={() => setIsManifestoOpen(false)} />

    </div>
  );
}
