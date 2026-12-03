import { ImageResponse } from 'next/og';

export const alt = 'Joylan Dsouza — Full-Stack Software Engineer, Udupi & Mangalore';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1c1c24 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ fontSize: 34, opacity: 0.7, letterSpacing: 4 }}>PORTFOLIO</div>
        <div style={{ fontSize: 104, fontWeight: 700, marginTop: 16 }}>Joylan Dsouza</div>
        <div style={{ fontSize: 46, marginTop: 12, opacity: 0.9 }}>Full-Stack Software Engineer</div>
        <div style={{ fontSize: 32, marginTop: 28, opacity: 0.65 }}>
          Next.js · Node.js · PostgreSQL · AI · Udupi & Mangalore, India
        </div>
        <div style={{ fontSize: 30, marginTop: 'auto', opacity: 0.8 }}>joylan.dpdns.org</div>
      </div>
    ),
    size,
  );
}
