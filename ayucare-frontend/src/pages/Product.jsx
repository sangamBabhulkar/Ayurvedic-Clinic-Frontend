export default function Product() {
  const flagshipProduct = {
    name: "Saundarya Face Pack",
    tagline: "Ayurvedic Skin Radiance Formula",
    price: "₹349",
    size: "100g Pack",
    highlights: [
      "100% Ayurvedic Formulation", 
      "Natural Ingredients Only", 
      "No Parabens or Sulphates", 
      "Suitable for All Skin Types"
    ],
    description: "Formulated by Dr. Preeti Vasani, Saundarya Face Pack is a premium blend crafted to deliver healthy, radiant skin naturally. Rooted in traditional Ayurvedic clinical standards, it effectively targets uneven texture, dark spots, and hyperpigmentation using authentic botanical elements.",
    directions: "Mix 1-2 teaspoons with rose water or raw milk. Apply evenly on the face and neck, avoiding the eyes. Leave it on for 15 minutes until dry, then rinse gently with lukewarm water."
  };

  return (
    <div style={{ backgroundColor: '#fafbfa', minHeight: '100vh', paddingBottom: '5rem' }}>
      
      {/* Elegantly Styled Page Header Section */}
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
          Our Wellness Range
        </span>
        <h1 style={{ color: '#065f46', fontSize: '2.8rem', margin: '0', fontWeight: '900', letterSpacing: '-0.5px' }}>
          Vasani Veda Formulations
        </h1>
        <p style={{ color: '#6b7280', fontSize: '1.1rem', maxWidth: '600px', margin: '0.75rem auto 0 auto', lineHeight: '1.6' }}>
          Explore our professionally prepared skincare solutions, crafted carefully to bring out health, transformation, and natural beauty.
        </p>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', display: 'flex', flexDirection: 'column', gap: '5rem' }}>
        
        {/* 1. UPGRADED FLAGSHIP PRODUCT BLOCK: SPLIT ROW FEATURE LAYOUT */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', 
          gap: '3.5rem', 
          backgroundColor: '#ffffff', 
          borderRadius: '24px', 
          border: '1px solid #e5e7eb', 
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.01)',
          overflow: 'hidden',
          alignItems: 'center'
        }}>
          
          {/* Left Split Side: High-End Framed Product Image Viewport */}
          <div style={{ 
            backgroundColor: '#f4f6f4', 
            height: '100%', 
            minHeight: '550px',
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            padding: '3rem',
            position: 'relative'
          }}>
            <div style={{
              position: 'absolute',
              top: '1.5rem',
              left: '1.5rem',
              backgroundColor: '#065f46',
              color: '#ffffff',
              padding: '0.3rem 1rem',
              borderRadius: '9999px',
              fontSize: '0.75rem',
              fontWeight: '700',
              letterSpacing: '0.5px',
              textTransform: 'uppercase'
            }}>
              🌿 Flagship Release
            </div>
            
            <img 
              src="/images/saundarya-facepack.jpg" 
              alt="Vasani Veda Saundarya Face Pack" 
              style={{ 
                maxHeight: '460px', 
                maxWidth: '100%', 
                objectFit: 'contain', 
                borderRadius: '16px', 
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.12)' 
              }} 
            />
          </div>

          {/* Right Split Side: Dynamic Copywriting & Transaction Panel */}
          <div style={{ padding: '3.5rem 3.5rem 3.5rem 1rem' }}>
            <h2 style={{ color: '#065f46', fontSize: '2.25rem', margin: '0 0 0.35rem 0', fontWeight: '900', letterSpacing: '-0.5px' }}>
              {flagshipProduct.name}
            </h2>
            <p style={{ color: '#b45309', margin: '0 0 1.5rem 0', fontWeight: '700', fontSize: '1.1rem', letterSpacing: '0.2px' }}>
              {flagshipProduct.tagline}
            </p>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.75rem', borderBottom: '1px solid #f3f4f6', paddingBottom: '1.5rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: '800', color: '#111827' }}>{flagshipProduct.price}</span>
              <span style={{ color: '#6b7280', fontSize: '0.95rem', fontWeight: '600', backgroundColor: '#f3f4f6', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>{flagshipProduct.size}</span>
            </div>

            <p style={{ color: '#4b5563', lineHeight: '1.7', fontSize: '1rem', margin: '0 0 2rem 0' }}>
              {flagshipProduct.description}
            </p>

            {/* Micro Highlight Grid Matrix */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
              {flagshipProduct.highlights.map((item, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.9rem', color: '#111827', fontWeight: '600' }}>
                  <span style={{ color: '#059669', backgroundColor: '#e6f4ea', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyHeight: 'center', justifyContent: 'center', fontSize: '0.65rem' }}>✓</span> 
                  {item}
                </div>
              ))}
            </div>

            {/* Usage Instructions Drawer Accordion Box */}
            <div style={{ backgroundColor: '#f9faf9', borderLeft: '4px solid #059669', padding: '1.25rem', borderRadius: '0 12px 12px 0', marginBottom: '2.5rem' }}>
              <strong style={{ display: 'block', fontSize: '0.85rem', color: '#047857', textTransform: 'uppercase', marginBottom: '0.35rem', letterSpacing: '0.5px' }}>How to apply:</strong>
              <p style={{ margin: '0', color: '#374151', fontSize: '0.9rem', lineHeight: '1.5' }}>{flagshipProduct.directions}</p>
            </div>

            <a 
              href="https://wa.me/919370220574?text=Hello%20Vasani%20Veda%2C%20I%20am%20interested%20in%20purchasing%20the%20Saundarya%20Face%20Pack." 
              target="_blank" 
              rel="noreferrer" 
              style={{ 
                display: 'block', 
                textAlign: 'center', 
                backgroundColor: '#065f46', 
                color: 'white', 
                textDecoration: 'none', 
                padding: '1.1rem', 
                borderRadius: '12px', 
                fontWeight: 'bold', 
                fontSize: '1.05rem',
                boxShadow: '0 10px 15px -3px rgba(6, 95, 70, 0.3)',
                transition: 'all 0.2s ease-in-out',
                letterSpacing: '0.3px'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#044e35'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#065f46'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              💬 Order directly on WhatsApp
            </a>
          </div>
        </div>

        {/* 2. UPCOMING RELEASES CARD BLOCK: TEASER JUMBOTRON DESIGN */}
        <div style={{ 
          backgroundColor: '#ffffff', 
          borderRadius: '24px', 
          border: '1px solid #e5e7eb', 
          boxShadow: '0 10px 15px -3px rgba(0,0,0,0.03)', 
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          alignItems: 'center',
          gap: '2rem'
        }}>
          
          <div style={{ padding: '4rem' }}>
            <span style={{ 
              backgroundColor: '#fff7ed', 
              color: '#c2410c', 
              padding: '0.3rem 1rem', 
              borderRadius: '9999px', 
              fontSize: '0.75rem', 
              fontWeight: '700', 
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              display: 'inline-block',
              marginBottom: '1.25rem'
            }}>
              🔥 Product Teaser
            </span>
            <h2 style={{ color: '#c2410c', fontSize: '2.25rem', margin: '0 0 0.5rem 0', fontWeight: '900', letterSpacing: '-0.5px' }}>
              Something Pure is Coming
            </h2>
            <p style={{ color: '#6b7280', fontSize: '1.1rem', fontWeight: '500', marginBottom: '1.5rem' }}>
              Something Natural. Something Transformational.
            </p>
            <p style={{ color: '#4b5563', lineHeight: '1.7', fontSize: '1rem', margin: '0 0 2rem 0' }}>
              We are working behind the scenes to launch a complete specialized range of organic clinical formulations, active scalp serums, and skin rejuvenation oils prepared directly under the empirical guidance of Dr. Preeti Vasani.
            </p>
            <div style={{ 
              backgroundColor: '#fff7ed', 
              border: '1px dashed #f97316', 
              padding: '1.25rem', 
              borderRadius: '12px', 
              color: '#7c2d12', 
              fontWeight: '600', 
              fontSize: '0.95rem',
              lineHeight: '1.5' 
            }}>
              ✨ Want early priority access or testing alerts? Ask about product launches during your next offline clinic appointment!
            </div>
          </div>

          <div style={{ 
            backgroundColor: '#fffbeb', 
            height: '100%', 
            minHeight: '450px', 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center',
            padding: '2rem' 
          }}>
            <img 
              src="/images/product-launch-teaser.jpg" 
              alt="Vasani Veda Product Launch Teaser" 
              style={{ 
                maxHeight: '380px', 
                maxWidth: '900%', 
                objectFit: 'contain', 
                borderRadius: '16px',
                boxShadow: '0 20px 25px -5px rgba(0,0,0,0.06)'
              }} 
            />
          </div>

        </div>

      </div>
    </div>
  );
}