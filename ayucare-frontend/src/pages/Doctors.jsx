export default function Doctors() {
  return (
    <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif', color: '#1f2937' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span style={{ color: '#059669', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '0.9rem' }}>
          Medical Director
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.5rem', margin: '0.5rem 0 0.75rem 0', fontWeight: '800' }}>
          Our Expert Healthcare Professionals
        </h1>
      </div>

      <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #e5e7eb', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', padding: '2.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', borderRight: '1px solid #e5e7eb', paddingRight: '2rem' }}>
          <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&q=80" alt="Dr. Preeti Vasani" style={{ width: '200px', height: '200px', borderRadius: '50%', objectFit: 'cover', border: '5px solid #f0fdf4' }} />
          <h2 style={{ color: '#065f46', fontSize: '1.5rem', fontWeight: '800', marginTop: '1rem' }}>Dr. Preeti Vasani</h2>
          <p style={{ color: '#059669', fontWeight: '600' }}>(Chaudhary)</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <p style={{ lineHeight: '1.7', color: '#4b5563' }}>
            Dr. Preeti Vasani (Chaudhary) is a highly dedicated and compassionate healthcare professional known for her expertise in patient-centered medical care and holistic healing approaches.
          </p>
          <p style={{ lineHeight: '1.7', color: '#4b5563' }}>
            Her approach emphasizes treating the root cause of health concerns while promoting long-term wellness through safe, effective, and evidence-based treatments.
          </p>
        </div>
      </div>

    </div>
  );
}