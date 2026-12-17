import { useEffect, useState } from 'react';

export default function BookingModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Website Development');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={handleClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" aria-label="Close modal" onClick={handleClose}>
          ×
        </button>

        {submitted ? (
          <div className="modal-success">
            <h3>Request received</h3>
            <p>
              Thanks, {name || 'there'}. This preview form recorded your inquiry for{' '}
              <strong>{service}</strong>. Connect a form endpoint before launch to receive emails.
            </p>
            <button type="button" className="btn-primary" onClick={handleClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <h3>Book a Discovery Call</h3>
            <p className="modal-subtitle">Share a few details about what you are building.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="booking-name">Name</label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="booking-email">Email</label>
                <input
                  id="booking-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="booking-service">Service</label>
                <select
                  id="booking-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                >
                  <option>Website Development</option>
                  <option>App Development</option>
                  <option>Custom Services</option>
                  <option>AI Driven Solutions</option>
                  <option>Digital Marketing</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="booking-notes">Project Brief</label>
                <textarea
                  id="booking-notes"
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Goals, timeline, or Figma link..."
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '6px' }}>
                Send Inquiry
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}