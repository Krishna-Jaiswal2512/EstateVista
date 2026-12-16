import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { usePropertyContext } from '../context/PropertyContext';

export const ScheduleVisitModal: React.FC = () => {
  const { visitModalTarget, closeVisitModal } = usePropertyContext();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [visitDate, setVisitDate] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!visitModalTarget) return null;

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    closeVisitModal();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[\s\-+]/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!visitDate) {
      setError('Please choose a preferred visit date.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-visit-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 backdrop-blur-[2px] p-4"
    >
      <div className="bg-white border border-[#E5E0D8] w-full max-w-lg p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center text-[#525B6B] hover:text-[#0F172A] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="w-12 h-12 text-[#8C6D46] mx-auto mb-4" strokeWidth={1.5} />
            <h3 id="schedule-visit-title" className="font-display text-3xl font-semibold text-[#0F172A]">
              Visit Request Recorded (Demo)
            </h3>
            <p className="mt-3 text-sm text-[#525B6B] leading-relaxed">
              Thank you, <strong className="text-[#0F172A]">{name}</strong>. Your private viewing request for{' '}
              <strong className="text-[#0F172A]">{visitModalTarget.title}</strong> on{' '}
              <strong className="text-[#0F172A]">{visitDate}</strong> has been validated in this demo.
            </p>
            <p className="mt-3 text-xs text-[#525B6B] bg-[#F2EFE9] p-3 border border-[#E5E0D8]">
              Demo Notice: This frontend showcase does not transmit form submissions to a live server or CRM.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 px-6 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] transition-colors cursor-pointer"
            >
              Return to Browsing
            </button>
          </div>
        ) : (
          <div>
            <p className="text-xs font-medium tracking-wide text-[#8C6D46]">
              Private Viewing Request
            </p>
            <h3 id="schedule-visit-title" className="font-display text-3xl font-semibold text-[#0F172A] mt-1">
              {visitModalTarget.title}
            </h3>
            {visitModalTarget.location && (
              <p className="text-sm text-[#525B6B] mt-1">{visitModalTarget.location}</p>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {error && (
                <div role="alert" className="p-3 text-xs text-red-800 bg-red-50 border border-red-200">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="visit-name" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                  Full Name
                </label>
                <input
                  id="visit-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rohan Deshmukh"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="visit-phone" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="visit-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="visit-date" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                    Preferred Visit Date
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="visit-email" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                  Email Address
                </label>
                <input
                  id="visit-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label htmlFor="visit-notes" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                  Preferences (Optional)
                </label>
                <textarea
                  id="visit-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred time slot or specific questions..."
                  className="w-full px-3.5 py-2 text-sm bg-[#F9F8F6] border border-[#E5E0D8] focus:border-[#0F172A] focus:outline-none"
                />
              </div>

              <p className="text-[11px] text-[#525B6B]">
                Demo Notice: Enquiries are validated locally and are not sent to an external server.
              </p>

              <button
                type="submit"
                className="w-full py-3 px-5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] transition-colors cursor-pointer"
              >
                Confirm Visit Request
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
