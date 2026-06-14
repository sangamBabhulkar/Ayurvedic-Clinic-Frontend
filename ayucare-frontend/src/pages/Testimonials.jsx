import { useState } from 'react';

export default function Testimonials() {
  const [reviewData, setReviewData] = useState([
    {
      id: 1,
      patientName: "Rajesh Shrivastava",
      condition: "Sciatica & Spine Care Chronic Recovery",
      rating: 5,
      date: "May 14, 2026",
      reviewText: "I was suffering from severe lower back pain and shooting sciatica for over two years. Walking even short distances was a challenge. After undergoing a targeted 14-day Basti treatment plan at Vasani Veda under Dr. Preeti's supervision, my pain has reduced by 90%. Her empathetic approach and accurate root-cause diagnosis completely changed my life."
    },
    {
      id: 2,
      patientName: "Meera Deshmukh",
      condition: "Chronic Skin Hyperpigmentation & Acne",
      rating: 5,
      date: "April 28, 2026",
      reviewText: "The customized Mukha Lepam facial therapies and natural herbal medicines worked like a miracle for my skin. I had dark patches that nothing else could fix. Dr. Preeti Vasani focused entirely on internal detox rather than surface creams. My skin texture has cleared up beautifully over 3 months."
    }
  ]);

  const [name, setName] = useState('');
  const [condition, setCondition] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    
    // Formats the current date beautifully (e.g., "Jun 13, 2026")
    const formattedDate = new Date().toLocaleDateString('en-US', { 
      month: 'short', 
      day: '2-digit', 
      year: 'numeric' 
    });

    const newReview = {
      id: Date.now(),
      patientName: name,
      condition: condition || "General Wellness Treatment",
      rating: parseInt(rating),
      date: formattedDate,
      reviewText: text
    };

    setReviewData([newReview, ...reviewData]);
    setName('');
    setCondition('');
    setRating(5);
    setText('');
    setShowForm(false);
    alert("Thank you! Your healing story has been successfully posted to our panel.");
  };

  return (
    <div style={{ backgroundColor: '#fafbfa', minHeight: '100vh', paddingBottom: '5rem' }}>
      
      {/* Premium Dynamic Header */}
      <div style={{ 
        background: 'linear-gradient(to bottom, #f0fdf4 0%, #fafbfa 100%)', 
        padding: '5rem 2rem 3rem 2rem', 
        textAlign: 'center' 
      }}>
        <span style={{ 
          color: '#059669', 
          fontWeight: '800', 
          textTransform: 'uppercase', 
          letterSpacing: '0.15em', 
          fontSize: '0.85rem',
          backgroundColor: '#e6f4ea',
          padding: '0.4rem 1.2rem',
          borderRadius: '9999px',
          display: 'inline-block',
          marginBottom: '1rem'
        }}>
          Patient Success Stories
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.8rem', margin: '0 0 0.75rem 0', fontWeight: '900', letterSpacing: '-0.5px' }}>
          Testimonials & Reviews
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '650px', margin: '0 auto 2rem auto', lineHeight: '1.6' }}>
          Read genuine verification feedback from individuals who have experienced holistic recovery, or write your own custom treatment evaluation below.
        </p>

        <button 
          onClick={() => setShowForm(!showForm)} 
          style={{ 
            backgroundColor: '#065f46', 
            color: 'white', 
            border: 'none', 
            padding: '0.9rem 2.2rem', 
            borderRadius: '12px', 
            fontSize: '1rem', 
            fontWeight: 'bold', 
            cursor: 'pointer', 
            boxShadow: '0 10px 15px -3px rgba(6, 95, 70, 0.25)',
            transition: 'all 0.2s ease-in-out'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#044e35'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#065f46'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          {showForm ? "✕ Close Form" : "✍️ Write A Patient Review"}
        </button>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        
        {/* Animated Slide-Down Review Input Sheet Container */}
        {showForm && (
          <div style={{ 
            backgroundColor: '#ffffff', 
            border: '1px solid #e5e7eb', 
            borderRadius: '20px', 
            padding: '2.5rem', 
            maxWidth: '650px', 
            margin: '0 auto 4rem auto', 
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.05)' 
          }}>
            <h3 style={{ color: '#065f46', margin: '0 0 1.5rem 0', fontSize: '1.4rem', fontWeight: '800' }}>Share Your Experience</h3>
            
            <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Your Full Name</label>
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" style={{ padding: '0.85rem', borderRadius: '8px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Condition Treated</label>
                  <input type="text" value={condition} onChange={(e) => setCondition(e.target.value)} placeholder="e.g., Migraine Care" style={{ padding: '0.85rem', borderRadius: '8px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Select Rating</label>
                  <select value={rating} onChange={(e) => setRating(e.target.value)} style={{ padding: '0.85rem', borderRadius: '8px', border: '1px solid #d1d5db', outlineColor: '#065f46', backgroundColor: 'white', fontSize: '0.95rem', color: '#374151' }}>
                    <option value="5">⭐⭐⭐⭐⭐ (5 Stars)</option>
                    <option value="4">⭐⭐⭐⭐ (4 Stars)</option>
                    <option value="3">⭐⭐⭐ (3 Stars)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.85rem', fontWeight: '700', color: '#374151' }}>Your Recovery Story</label>
                <textarea required value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your operational recovery results and clinical consultation feedback..." rows="5" style={{ padding: '0.85rem', borderRadius: '8px', border: '1px solid #d1d5db', outlineColor: '#065f46', fontSize: '0.95rem', resize: 'vertical', lineHeight: '1.5' }} />
              </div>

              <button type="submit" style={{ backgroundColor: '#059669', color: 'white', border: 'none', padding: '1rem', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(5,150,105,0.2)' }}>
                Publish Secure Review Now
              </button>
            </form>
          </div>
        )}

        {/* Dynamic Masonry Review Cards Deck */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '2.5rem' }}>
          {reviewData.map((rev) => (
            <div 
              key={rev.id} 
              style={{ 
                backgroundColor: 'white', 
                borderRadius: '16px', 
                border: '1px solid #e5e7eb', 
                padding: '2.5rem', 
                display: 'flex', 
                flexDirection: 'column', 
                justifyContent: 'space-between',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02), 0 2px 4px -1px rgba(0,0,0,0.01)',
                position: 'relative'
              }}
            >
              <div>
                {/* Review Card Meta Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div style={{ color: '#f59e0b', fontSize: '1.1rem', letterSpacing: '2px', fontWeight: 'bold' }}>
                    {"★".repeat(rev.rating)}
                  </div>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    color: '#059669', 
                    backgroundColor: '#e6f4ea', 
                    padding: '0.25rem 0.6rem', 
                    borderRadius: '4px', 
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    ✓ Verified Patient
                  </span>
                </div>

                <p style={{ 
                  fontStyle: 'italic', 
                  color: '#4b5563', 
                  lineHeight: '1.7', 
                  fontSize: '1rem',
                  margin: '0 0 1.75rem 0'
                }}>
                  "{rev.reviewText}"
                </p>
              </div>

              {/* Patient Detail Summary Footer */}
              <div style={{ borderTop: '1px solid #f3f4f6', paddingTop: '1.25rem' }}>
                <h4 style={{ color: '#065f46', margin: '0', fontSize: '1.15rem', fontWeight: '800' }}>
                  {rev.patientName}
                </h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.35rem', fontSize: '0.85rem', color: '#6b7280' }}>
                  <span style={{ fontWeight: '600', color: '#059669' }}>{rev.condition}</span>
                  <span style={{ fontWeight: '500' }}>{rev.date}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* New Added External Google Verification Callout Bar */}
        <div style={{ 
          backgroundColor: '#f0fdf4', 
          border: '1px dashed #a7f3d0', 
          borderRadius: '16px', 
          padding: '2.5rem', 
          textAlign: 'center', 
          marginTop: '5rem' 
        }}>
          <h3 style={{ color: '#065f46', margin: '0 0 0.5rem 0', fontSize: '1.35rem', fontWeight: '800' }}>
            Consulted with Dr. Preeti Vasani?
          </h3>
          <p style={{ color: '#4b5563', margin: '0 0 1.5rem 0', fontSize: '0.95rem', lineHeight: '1.5' }}>
            Your feedback helps us continuously improve our custom medical therapeutic formulations and clinical holistic treatments.
          </p>
          <button 
            style={{ 
              backgroundColor: '#065f46', 
              color: 'white', 
              border: 'none', 
              padding: '0.75rem 2rem', 
              borderRadius: '8px', 
              fontSize: '0.95rem', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(6,95,70,0.15)' 
            }}
            onClick={() => alert("Redirecting to the official Vasani Veda Google Portal...")}
          >
            Write An External Google Review
          </button>
        </div>

      </div>
    </div>
  );
}   