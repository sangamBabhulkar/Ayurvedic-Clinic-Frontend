export default function Photos() {
  const galleryItems = [
    { id: 1, src: "/images/sickle-cell.png", title: "Ayurvedic Sickle Cell Treatment Protocol", size: "wide" },
    { id: 2, src: "/images/slide1.png", title: "Advanced PRP Hair Growth Therapy", size: "normal" },
    { id: 3, src: "/images/logo-black.png", title: "Natraj Ayurved Official Clinic Emblem", size: "normal" },
    { id: 4, src: "/images/quote-banner.png", title: "Our Core Clinical Healing Philosophy", size: "wide" },
    { id: 5, src: "/images/slide3.png", title: "PRP Collagen-Boosting Skin Rejuvenation", size: "normal" },
    { id: 6, src: "/images/slide2.png", title: "Holistic Clinical Wellness Framework", size: "normal" }
  ];

  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.9rem' }}>
          Visual Showcase
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          Clinic Gallery & Formulations
        </h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {galleryItems.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: 'white',
              borderRadius: '12px',
              border: '1px solid #e5e7eb',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              gridColumn: item.size === 'wide' ? 'span 2' : 'auto'
            }}
          >
            <div style={{ width: '100%', backgroundColor: '#f3f4f6', overflow: 'hidden' }}>
              <img src={item.src} alt={item.title} style={{ width: '100%', height: 'auto', maxHeight: '380px', objectFit: 'contain', display: 'block' }} />
            </div>
            <div style={{ padding: '1rem 1.5rem', backgroundColor: '#ffffff', borderTop: '1px solid #f3f4f6' }}>
              <p style={{ color: '#065f46', margin: '0', fontWeight: '600', fontSize: '0.95rem' }}>{item.title}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}