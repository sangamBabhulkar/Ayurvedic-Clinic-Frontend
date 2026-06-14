import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav style={{ backgroundColor: '#065f46', color: 'white', position: 'sticky', top: '0', zIndex: '100', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0.75rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* HIGH-RES CSS DIGITAL EMBLEM BRANDING */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', color: 'white', textDecoration: 'none', fontSize: '1.6rem', fontWeight: 'bold' }}>
          
          {/* Custom Pure-CSS Premium Logo Circle */}
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            border: '2px solid #b45309',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            <span style={{
              color: '#065f46',
              fontSize: '1.35rem',
              fontWeight: '900',
              fontFamily: 'serif',
              letterSpacing: '-2px',
              position: 'relative',
              left: '-1px',
              display: 'inline-block'
            }}>
              V
            </span>
            <span style={{
              color: '#b45309',
              fontSize: '1.15rem',
              fontWeight: '800',
              fontFamily: 'serif',
              position: 'relative',
              top: '2px',
              left: '-1px',
              display: 'inline-block'
            }}>
              W
            </span>
            
            <div style={{
              position: 'absolute',
              top: '5px',
              width: '5px',
              height: '5px',
              backgroundColor: '#059669',
              borderRadius: '50%'
            }} />
          </div>

          {/* Text Brand Stack */}
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
            <span style={{ fontSize: '1.45rem', fontWeight: '900', letterSpacing: '0.5px' }}>Vasani Veda</span>
            <span style={{ fontSize: '0.65rem', fontWeight: '600', color: '#a7f3d0', textTransform: 'uppercase', letterSpacing: '1px' }}>Ayurveda & Aesthetics</span>
          </div>

        </Link>
        
        {/* Navigation Item Links Matrix */}
        <div style={{ display: 'flex', gap: '1.75rem', alignItems: 'center', fontSize: '1rem', position: 'relative' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
          <Link to="/about" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: '500' }}>About</Link>
          
          {/* Services Hover Dropdown Menu */}
          <div
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
            style={{ position: 'relative', cursor: 'pointer', padding: '0.5rem 0' }}
          >
            <span style={{ color: '#e2e8f0', fontWeight: '500' }}>Our Services ▾</span>
            
            {dropdownOpen && (
              <div style={{
                position: 'absolute', top: '100%', left: '0', backgroundColor: 'white',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', borderRadius: '6px',
                padding: '0.5rem 0', minWidth: '180px', display: 'flex', flexDirection: 'column', zIndex: '10'
              }}>
                <Link to="/services/ayurvedic" style={{ color: '#1f2937', padding: '0.6rem 1.2rem', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>
                  🌿 Ayurvedic
                </Link>
                <Link to="/services/cosmetic-hair" style={{ color: '#1f2937', padding: '0.6rem 1.2rem', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>
                  ✨ Cosmetic / Hair
                </Link>
              </div>
            )}
          </div>

          <Link to="/diet" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: '500' }}>Ayurvedic Diet</Link>
          <Link to="/blogs" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: '500' }}>Blogs</Link>
          <Link to="/photos" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: '500' }}>Photos</Link>
          <Link to="/product" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: '500' }}>Product</Link>
          <Link to="/testimonials" style={{ color: '#e2e8f0', textDecoration: 'none', fontWeight: '500' }}>Testimonials</Link>
          
          <Link to="/contact" style={{ color: 'white', textDecoration: 'none', backgroundColor: '#059669', padding: '0.5rem 1.2rem', borderRadius: '6px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}