import { useEffect } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <div className={`booking-modal ${isOpen ? 'active' : ''}`}>
      <div className="booking-modal-overlay" onClick={onClose} />
      <div className="booking-modal-content">
        <button className="booking-modal-close" onClick={onClose} aria-label="Закрыть">
          <i className="fas fa-times"></i>
        </button>
        {isOpen && (
          <iframe
            src="https://homereserve.ru/CxZm5v6egG"
            frameBorder="0"
            allowFullScreen
            title="Бронирование"
          ></iframe>
        )}
      </div>
    </div>
  );
}
