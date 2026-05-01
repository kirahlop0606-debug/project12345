import { useState, useEffect, useCallback } from 'react';

const images = [
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777122908/1_ao4itv.jpg', label: '', wide: true },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777126603/2_ir47u8.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777128396/10_fu7cnx.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777126718/3_p4ntb4.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1775771928/6_yvrh30.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777126784/4_hh2of1.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1775771928/4_bqlf1y.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777128055/9_t60xxt.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777126848/5_jmcwas.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1775771928/8_sd4peq.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1775771928/7_lhchak.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777127017/7_g4yyqg.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777127892/8_t8i3pg.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777129262/13_1_idujhw.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1775771928/9_sn0b7d.jpg', label: '' },
  { src: 'https://res.cloudinary.com/dk8kxkt43/image/upload/q_auto/f_auto/v1777129074/11_1_i2tyx8.jpg', label: '' },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  };

  const prevImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + images.length) % images.length);
  }, [lightboxIndex]);

  const nextImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % images.length);
  }, [lightboxIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, prevImage, nextImage]);

  return (
    <>
      <section className="section" id="gallery">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Фото</span>
            <h2 className="section-title">Галерея</h2>
            <p className="section-subtitle">Дом, баня, чан, бассейн и территория</p>
          </div>

          <div className="gallery-grid">
            {images.map((img, i) => (
              <div
                key={i}
                className={`gallery-item ${img.wide ? 'gallery-item-wide' : ''}`}
                onClick={() => openLightbox(i)}
              >
                <img src={img.src} alt={img.label} loading="lazy" />
                <div className="gallery-item-overlay">
                  <span>{img.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <div className={`lightbox ${lightboxIndex !== null ? 'active' : ''}`} onClick={closeLightbox}>
        {lightboxIndex !== null && (
          <>
            <img
              className="lightbox-img"
              src={images[lightboxIndex].src}
              alt={images[lightboxIndex].label}
              onClick={(e) => e.stopPropagation()}
            />
            <button className="lightbox-close" onClick={closeLightbox}>
              <i className="fas fa-times"></i>
            </button>
            <button className="lightbox-nav lightbox-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
              <i className="fas fa-chevron-left"></i>
            </button>
            <button className="lightbox-nav lightbox-next" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
              <i className="fas fa-chevron-right"></i>
            </button>
            <div className="lightbox-caption">
              {images[lightboxIndex].label} · {lightboxIndex + 1} / {images.length}
            </div>
          </>
        )}
      </div>
    </>
  );
}
