import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';

interface StudioContactModalProps {
  open: boolean;
  origin: { x: number; y: number } | null;
  onClose: () => void;
}

export function StudioContactModal({ open, origin, onClose }: StudioContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Brand Campaign');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [invalidFields, setInvalidFields] = useState<{
    name?: boolean;
    email?: boolean;
    notes?: boolean;
  }>({});
  const [isShaking, setIsShaking] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [shouldRender, setShouldRender] = useState(open);
  const [isExiting, setIsExiting] = useState(false);

  const triggerShake = () => {
    setIsShaking(false);
    window.requestAnimationFrame(() => {
      setIsShaking(true);
      window.setTimeout(() => setIsShaking(false), 440);
    });
  };

  useEffect(() => {
    if (open) {
      setShouldRender(true);
      setIsExiting(false);
    } else if (shouldRender) {
      setIsExiting(true);
      const timer = window.setTimeout(() => {
        setShouldRender(false);
        setIsExiting(false);
        setSubmitted(false);
        setError('');
        setInvalidFields({});
        setIsShaking(false);
      }, 490);
      return () => window.clearTimeout(timer);
    }
  }, [open, shouldRender]);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (!shouldRender) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const nextInvalid: { name?: boolean; email?: boolean; notes?: boolean } = {};

    if (!name.trim()) nextInvalid.name = true;
    if (!emailPattern.test(email.trim())) nextInvalid.email = true;
    if (notes.trim().length < 8) nextInvalid.notes = true;

    if (nextInvalid.name || nextInvalid.email || nextInvalid.notes) {
      setInvalidFields(nextInvalid);
      if (nextInvalid.name && nextInvalid.email && nextInvalid.notes) {
        setError('Please fill in your name, email, and project details.');
      } else if (nextInvalid.name) {
        setError('Please enter your name.');
      } else if (nextInvalid.email) {
        setError('Please enter a valid work email.');
      } else {
        setError('Share a quick note about your project timeline or goal.');
      }
      triggerShake();
      return;
    }

    setInvalidFields({});
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    onClose();
  };

  const dx =
    origin && typeof window !== 'undefined'
      ? Math.round(origin.x - window.innerWidth / 2)
      : 0;
  const dy =
    origin && typeof window !== 'undefined'
      ? Math.round(origin.y - window.innerHeight / 2)
      : 32;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Sievora Studio"
    >
      <div
        className={`absolute inset-0 bg-[#111317]/30 backdrop-blur-[4px] ${
          isExiting ? 'anim-backdrop-out' : 'anim-backdrop-in'
        }`}
        onClick={resetAndClose}
      />
      <div
        style={{
          ['--contact-dx' as string]: `${dx}px`,
          ['--contact-dy' as string]: `${dy}px`,
        }}
        className={`relative z-10 w-full max-w-[460px] rounded-[34px] bg-white p-7 sm:p-8 shadow-[0_32px_70px_-24px_rgba(17,24,39,0.28)] ${
          isExiting ? 'anim-contact-out' : 'anim-contact-in'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-[#111317]">
              Book a studio call
            </h2>
            <p className="mt-1 text-[14px] text-[#5b616e]">
              Reach our producers directly for custom retainers and launch timelines.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#757c87] hover:bg-[#f2f5fa] hover:text-[#111317] hover:rotate-90 transition-all duration-200 shrink-0 cursor-pointer"
            aria-label="Close contact dialog"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        {submitted ? (
          <div className="mt-7 py-6 text-center anim-pop-in">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#e9f4ff] text-[#2d62f0] inline-flex items-center justify-center">
              <Check className="w-6 h-6" strokeWidth={2.2} />
            </div>
            <h3 className="mt-4 text-[17px] font-semibold text-[#111317]">
              Inquiry received
            </h3>
            <p className="mt-1.5 text-[14px] text-[#5b616e] max-w-[300px] mx-auto">
              Thanks, {name.trim()}. Our producer team will reply to {email.trim()} within one business day.
            </p>
            <button
              type="button"
              onClick={() => {
                setName('');
                setEmail('');
                setNotes('');
                resetAndClose();
              }}
              className="mt-6 rounded-full bg-[#111317] text-white px-6 py-2.5 text-[13px] font-semibold hover:bg-[#242833] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              Back to studio
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className={`mt-6 space-y-4 ${isShaking ? 'anim-shake' : 'anim-fade-up'}`}
            noValidate
          >
            <div>
              <label htmlFor="contact-name" className="block text-[12px] font-semibold text-[#4a505c] mb-1.5">
                Full name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                aria-invalid={Boolean(invalidFields.name)}
                onChange={(e) => {
                  setName(e.target.value);
                  if (invalidFields.name) {
                    setInvalidFields((prev) => ({ ...prev, name: false }));
                  }
                }}
                placeholder="Jordan Ellis"
                className={`w-full rounded-2xl border px-4 py-2.5 text-[14px] text-[#111317] placeholder:text-[#98a0ad] focus:outline-none transition-colors ${
                  invalidFields.name
                    ? 'border-[#e03e52] bg-[#fff5f6] focus:border-[#e03e52]'
                    : 'bg-[#f5f7fb] border-[#e6ebf2] focus:border-[#43a1ff] focus:bg-white'
                }`}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-[12px] font-semibold text-[#4a505c] mb-1.5">
                Work email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                aria-invalid={Boolean(invalidFields.email)}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (invalidFields.email) {
                    setInvalidFields((prev) => ({ ...prev, email: false }));
                  }
                }}
                placeholder="jordan@company.com"
                className={`w-full rounded-2xl border px-4 py-2.5 text-[14px] text-[#111317] placeholder:text-[#98a0ad] focus:outline-none transition-colors ${
                  invalidFields.email
                    ? 'border-[#e03e52] bg-[#fff5f6] focus:border-[#e03e52]'
                    : 'bg-[#f5f7fb] border-[#e6ebf2] focus:border-[#43a1ff] focus:bg-white'
                }`}
              />
            </div>

            <div>
              <span className="block text-[12px] font-semibold text-[#4a505c] mb-1.5">
                Focus area
              </span>
              <div className="grid grid-cols-3 gap-2">
                {['3D Assets', 'Motion Film', 'Brand Campaign'].map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setScope(option)}
                    className={`rounded-xl py-2 px-2 text-[12px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                      scope === option
                        ? 'bg-[#e8f2ff] text-[#1e4de0]'
                        : 'bg-[#f5f7fb] text-[#5b616e] hover:text-[#111317]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="contact-notes" className="block text-[12px] font-semibold text-[#4a505c] mb-1.5">
                Project details
              </label>
              <textarea
                id="contact-notes"
                rows={3}
                value={notes}
                aria-invalid={Boolean(invalidFields.notes)}
                onChange={(e) => {
                  setNotes(e.target.value);
                  if (invalidFields.notes) {
                    setInvalidFields((prev) => ({ ...prev, notes: false }));
                  }
                }}
                placeholder="Share deliverables, target launch date, or reference links..."
                className={`w-full resize-none rounded-2xl border px-4 py-2.5 text-[14px] text-[#111317] placeholder:text-[#98a0ad] focus:outline-none transition-colors ${
                  invalidFields.notes
                    ? 'border-[#e03e52] bg-[#fff5f6] focus:border-[#e03e52]'
                    : 'bg-[#f5f7fb] border-[#e6ebf2] focus:border-[#43a1ff] focus:bg-white'
                }`}
              />
            </div>

            {error && (
              <p className="text-[12px] font-medium text-[#c92a44]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-b from-[#5eb5ff] to-[#3698ff] text-white py-3 px-6 text-[14px] font-semibold hover:from-[#49abff] hover:to-[#228aff] transition-all send-button-shadow cursor-pointer"
            >
              Send inquiry
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
