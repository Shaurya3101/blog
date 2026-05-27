'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Check, Sparkles, Compass, Zap, HelpCircle } from 'lucide-react';

interface ManifestoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MECHANISMS = [
  {
    id: 'electromagnetism',
    title: 'Quantum Electromagnetism',
    description: 'Leveraging zero-point energy fluctuations and high-frequency electromagnetic field coupling to counter local gravity.',
    icon: Zap,
  },
  {
    id: 'acoustic',
    title: 'Acoustic Levitation',
    description: 'Standing wave manipulation of pressure nodes in a high-density acoustic medium, whispering-quiet and resonance-tuned.',
    icon: Compass,
  },
  {
    id: 'spacetime',
    title: 'Spacetime Metric Warp',
    description: 'Localized modification of space-time curvature using high-energy density field grids, bending reference frames.',
    icon: HelpCircle,
  },
  {
    id: 'exotic',
    title: 'Exotic Matter Coupling',
    description: 'Harnessing negative mass matter to cancel local gravitational acceleration, defying conventional mass rules.',
    icon: Sparkles,
  },
];

const ENERGY_SOURCES = [
  { id: 'fusion', label: 'Micro-Fusion Core (Deuterium-Helium-3)' },
  { id: 'vacuum', label: 'Vacuum Zero-Point Harvester' },
  { id: 'graphene', label: 'Resonant Graphene Battery Array' },
  { id: 'custom', label: 'Custom Theoretical Source...' },
];

const WORKAROUNDS = [
  { id: 'quantum_loop', label: 'Closed Quantum Loop (Virtual Particle Balancing)' },
  { id: 'momentum_grid', label: 'Momentum Exchange Grid (Dimensional Shift)' },
  { id: 'custom', label: 'Custom Physics Workaround...' },
];

const APPLICATIONS = [
  { id: 'cargo', label: 'Frictionless Cargo Transit (Zero-loss logistics)' },
  { id: 'orbital', label: 'Clean Orbital Launchers (Propulsion-free escape)' },
  { id: 'floating', label: 'Floating Architecture (Silent hovering sanctuaries)' },
  { id: 'custom', label: 'Custom First Application...' },
];

export default function ManifestoModal({ isOpen, onClose }: ManifestoModalProps) {
  const [step, setStep] = useState(0);
  const [mechanism, setMechanism] = useState(MECHANISMS[0].id);
  const [energySource, setEnergySource] = useState(ENERGY_SOURCES[0].label);
  const [customEnergy, setCustomEnergy] = useState('');
  const [workaround, setWorkaround] = useState(WORKAROUNDS[0].label);
  const [customWorkaround, setCustomWorkaround] = useState('');
  const [application, setApplication] = useState(APPLICATIONS[0].label);
  const [customApp, setCustomApp] = useState('');
  
  const [submitted, setSubmitted] = useState(false);

  const resetForm = () => {
    setStep(0);
    setMechanism(MECHANISMS[0].id);
    setEnergySource(ENERGY_SOURCES[0].label);
    setCustomEnergy('');
    setWorkaround(WORKAROUNDS[0].label);
    setCustomWorkaround('');
    setApplication(APPLICATIONS[0].label);
    setCustomApp('');
    setSubmitted(false);
  };

  const currentEnergyVal = energySource === 'Custom Theoretical Source...' ? customEnergy : energySource;
  const currentWorkaroundVal = workaround === 'Custom Physics Workaround...' ? customWorkaround : workaround;
  const currentAppVal = application === 'Custom First Application...' ? customApp : application;

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedMechanism = MECHANISMS.find(m => m.id === mechanism) || MECHANISMS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              onClose();
              setTimeout(resetForm, 300);
            }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="liquid-glass w-full max-w-2xl rounded-3xl p-6 md:p-10 border border-white/10 text-white z-10 max-h-[90vh] overflow-y-auto flex flex-col justify-between"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Manifesto Draft</span>
                <h3 className="text-2xl font-serif italic text-white/90">Anti-gravity Concept Explorer</h3>
              </div>
              <button
                onClick={() => {
                  onClose();
                  setTimeout(resetForm, 300);
                }}
                className="liquid-glass p-2 rounded-full hover:bg-white/5 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 min-h-[320px] flex flex-col justify-center">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="h-full flex flex-col justify-between">
                  {/* STEP 0: CORE MECHANISM */}
                  {step === 0 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <label className="block text-lg font-serif italic text-white/80 mb-2">
                        1. What is the core mechanism generating your anti-gravity effect?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {MECHANISMS.map((m) => {
                          const IconComp = m.icon;
                          const isSelected = mechanism === m.id;
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => setMechanism(m.id)}
                              className={`text-left p-4 rounded-2xl transition-all duration-300 ${
                                isSelected
                                  ? 'bg-white/10 border border-white/30 shadow-[0_0_15px_rgba(255,255,255,0.08)]'
                                  : 'bg-white/5 border border-transparent hover:bg-white/10'
                              }`}
                            >
                              <div className="flex items-center gap-3 mb-2">
                                <div className={`p-2 rounded-lg ${isSelected ? 'bg-white text-black' : 'bg-white/10 text-white'}`}>
                                  <IconComp className="w-4 h-4" />
                                </div>
                                <h4 className="font-medium text-sm">{m.title}</h4>
                              </div>
                              <p className="text-xs text-white/50 leading-relaxed">{m.description}</p>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 1: ENERGY SOURCE */}
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <label className="block text-lg font-serif italic text-white/80 mb-2">
                        2. What is the primary energy source powering your system?
                      </label>
                      <div className="space-y-3">
                        {ENERGY_SOURCES.map((es) => (
                          <label
                            key={es.id}
                            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${
                              energySource === es.label ? 'bg-white/10 border border-white/20' : 'bg-white/5 border border-transparent hover:bg-white/10'
                            }`}
                          >
                            <input
                              type="radio"
                              name="energy"
                              checked={energySource === es.label}
                              onChange={() => setEnergySource(es.label)}
                              className="hidden"
                            />
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center border ${energySource === es.label ? 'border-white bg-white' : 'border-white/30 bg-transparent'}`}>
                              {energySource === es.label && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                            </div>
                            <span className="text-sm">{es.label}</span>
                          </label>
                        ))}
                        {energySource === 'Custom Theoretical Source...' && (
                          <motion.input
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            type="text"
                            value={customEnergy}
                            onChange={(e) => setCustomEnergy(e.target.value)}
                            placeholder="Describe your custom quantum/physical source..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/35"
                          />
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: PHYSICS WORKAROUND */}
                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <label className="block text-lg font-serif italic text-white/80 mb-2">
                        3. How does your concept bypass energy conservation & Newton's Third Law?
                      </label>
                      <div className="space-y-3">
                        {WORKAROUNDS.map((wa) => (
                          <label
                            key={wa.id}
                            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${
                              workaround === wa.label ? 'bg-white/10 border border-white/20' : 'bg-white/5 border border-transparent hover:bg-white/10'
                            }`}
                          >
                            <input
                              type="radio"
                              name="workaround"
                              checked={workaround === wa.label}
                              onChange={() => setWorkaround(wa.label)}
                              className="hidden"
                            />
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center border ${workaround === wa.label ? 'border-white bg-white' : 'border-white/30 bg-transparent'}`}>
                              {workaround === wa.label && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                            </div>
                            <span className="text-sm">{wa.label}</span>
                          </label>
                        ))}
                        {workaround === 'Custom Physics Workaround...' && (
                          <motion.input
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            type="text"
                            value={customWorkaround}
                            onChange={(e) => setCustomWorkaround(e.target.value)}
                            placeholder="Describe how the laws of motion are adjusted..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/35"
                          />
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: APPLICATION */}
                  {step === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <label className="block text-lg font-serif italic text-white/80 mb-2">
                        4. What is the very first thing this technology would be used for?
                      </label>
                      <div className="space-y-3">
                        {APPLICATIONS.map((ap) => (
                          <label
                            key={ap.id}
                            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${
                              application === ap.label ? 'bg-white/10 border border-white/20' : 'bg-white/5 border border-transparent hover:bg-white/10'
                            }`}
                          >
                            <input
                              type="radio"
                              name="application"
                              checked={application === ap.label}
                              onChange={() => setApplication(ap.label)}
                              className="hidden"
                            />
                            <div className={`w-4 h-4 rounded-full flex items-center justify-center border ${application === ap.label ? 'border-white bg-white' : 'border-white/30 bg-transparent'}`}>
                              {application === ap.label && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                            </div>
                            <span className="text-sm">{ap.label}</span>
                          </label>
                        ))}
                        {application === 'Custom First Application...' && (
                          <motion.input
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            type="text"
                            value={customApp}
                            onChange={(e) => setCustomApp(e.target.value)}
                            placeholder="Describe your vision for this technology..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/35"
                          />
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 4: REVIEW & SUBMIT */}
                  {step === 4 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-5"
                    >
                      <h4 className="text-lg font-serif italic text-white/80">Draft Review</h4>
                      <p className="text-sm text-white/50">
                        Review your theoretical concept configurations. Submitting this draft compiles your Anti-gravity Manifesto.
                      </p>
                      
                      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4 text-sm">
                        <div>
                          <span className="text-white/40 text-xs block uppercase">Core Mechanism</span>
                          <span className="font-semibold text-white/90">{selectedMechanism.title}</span>
                        </div>
                        <div>
                          <span className="text-white/40 text-xs block uppercase">Energy Source</span>
                          <span className="text-white/80">{currentEnergyVal || 'None specified'}</span>
                        </div>
                        <div>
                          <span className="text-white/40 text-xs block uppercase">Physics Workaround</span>
                          <span className="text-white/80">{currentWorkaroundVal || 'None specified'}</span>
                        </div>
                        <div>
                          <span className="text-white/40 text-xs block uppercase">Primary Application</span>
                          <span className="text-white/80">{currentAppVal || 'None specified'}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </form>
              ) : (
                /* SUBMITTED / COMPILATION RESULT */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6 py-6"
                >
                  <div className="relative inline-flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.15, 1], rotate: [0, 360] }}
                      transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 rounded-full border border-dashed border-white/20 w-24 h-24 -m-3"
                    />
                    <div className="bg-white text-black p-5 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                      <Sparkles className="w-8 h-8 animate-pulse" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-2xl font-serif italic text-white">Manifesto Compiled</h4>
                    <p className="text-sm text-white/60 max-w-md mx-auto">
                      Your anti-gravity concept has been conceptualized. You have challenged gravity with theoretical precision.
                    </p>
                  </div>

                  <div className="liquid-glass border border-white/10 rounded-2xl p-6 text-left space-y-4 max-w-lg mx-auto relative group">
                    <div className="absolute top-4 right-4 flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-white/20" />
                      <div className="w-2 h-2 rounded-full bg-white/20" />
                      <div className="w-2 h-2 rounded-full bg-white/20" />
                    </div>
                    <p className="font-serif italic text-lg leading-relaxed text-white/90">
                      "Utilizing {selectedMechanism.title} powered by {currentEnergyVal || 'quantum mechanics'}, we stabilize acceleration protocols. Through a {currentWorkaroundVal || 'quantum stabilization network'}, we pave the way for {currentAppVal || 'universal exploration'}."
                    </p>
                    <div className="text-[10px] text-white/30 uppercase tracking-widest flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                      SYSTEM STATUS: ONLINE & LEVITATED
                    </div>
                  </div>

                  <button
                    onClick={resetForm}
                    className="liquid-glass rounded-full px-6 py-2 text-sm text-white hover:bg-white/5 transition-all"
                  >
                    Draft Another Concept
                  </button>
                </motion.div>
              )}
            </div>

            {/* Footer Navigation */}
            {!submitted && (
              <div className="flex justify-between items-center pt-6 mt-6 border-t border-white/5">
                <div className="text-xs text-white/30">
                  Step {step + 1} of 5
                </div>

                <div className="flex gap-3">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="liquid-glass rounded-full px-4 py-2 text-sm text-white/80 hover:text-white flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="liquid-glass rounded-full px-5 py-2 text-sm text-white bg-white/5 hover:bg-white/10 flex items-center gap-2"
                    >
                      Next <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="rounded-full px-6 py-2 text-sm font-semibold bg-white text-black hover:bg-white/90 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)] flex items-center gap-2"
                    >
                      Compile Manifesto <Sparkles className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
