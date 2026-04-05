'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

interface OnboardingStep {
  selector: string;
  title: string;
  body: string;
}

const spotlightSteps: OnboardingStep[] = [
  { selector: '[data-tour="summary-cards"]', title: 'Financial Overview', body: 'See your balance, income, and expenses at a glance.' },
  { selector: '[data-tour="trend-chart"]', title: 'Balance Trend', body: 'Track how your balance changes over time.' },
  { selector: '[data-tour="role-switcher"]', title: 'Role Switcher', body: 'Switch between Viewer, Editor, and Admin modes.' },
  { selector: '[data-tour="cmd-palette"]', title: 'Command Palette', body: 'Press ⌘K anytime to navigate or take action quickly.' },
];

export function OnboardingFlow() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onboarded = localStorage.getItem('onboarded');
    if (!onboarded) {
      setTimeout(() => setIsOpen(true), 1000);
    } else {
      setHasOnboarded(true);
    }
  }, []);

  const handleSkip = () => {
    localStorage.setItem('onboarded', 'true');
    setIsOpen(false);
    setHasOnboarded(true);
  };

  const handleNext = () => {
    if (currentStep < spotlightSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSkip();
    }
  };

  const handleTour = () => {
    setIsOpen(true);
    setCurrentStep(0);
  };

  if (hasOnboarded) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center"
          >
            <motion.div
              className="glass-card max-w-md p-6 text-center"
            >
              {currentStep === 0 ? (
                <>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h2 className="text-2xl font-bold text-white mb-2">Welcome to Finance</h2>
                    <p className="text-white/60 mb-6">Your personal financial dashboard with powerful insights.</p>
                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={handleTour}
                        className="glass-button"
                      >
                        Take a quick tour
                      </button>
                      <button
                        onClick={handleSkip}
                        className="px-4 py-2 text-white/60 hover:text-white"
                      >
                        Skip
                      </button>
                    </div>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="text-left"
                  >
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {spotlightSteps[currentStep].title}
                    </h3>
                    <p className="text-white/60 mb-6">
                      {spotlightSteps[currentStep].body}
                    </p>
                  </motion.div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex gap-1">
                      {spotlightSteps.map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-colors ${
                            i <= currentStep ? 'bg-purple-400' : 'bg-white/20'
                          }`}
                        />
                      ))}
                    </div>
                    <button onClick={handleNext} className="glass-button text-sm">
                      {currentStep === spotlightSteps.length - 1 ? 'Finish' : 'Next'}
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}