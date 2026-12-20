import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The link preview card shown when Kova is shared on social networks and chat apps. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px',
        background: '#FBF8F4',
        color: '#261C18',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <svg width="96" height="96" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="16" fill="#261C18" />
          <g
            fill="none"
            stroke="#FBF8F4"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 8.5V23.5" />
            <path d="M21 8.5 12.2 16.2" />
            <path d="M14.6 14.4 21.2 23.5" />
          </g>
          <path
            d="M12 14V23.5"
            stroke="#E8825F"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <div style={{ display: 'flex', marginLeft: 24, fontSize: 84, fontWeight: 700 }}>Kova</div>
      </div>

      <div style={{ display: 'flex', marginTop: 48, fontSize: 64, color: '#261C18' }}>
        <span>Pre-owned,&nbsp;</span>
        <span style={{ color: '#C45C3E', fontStyle: 'italic' }}>perfectly</span>
        <span>&nbsp;placed.</span>
      </div>

      <div style={{ display: 'flex', marginTop: 28, fontSize: 30, color: '#6B5B53' }}>
        A global marketplace with verified sellers and secure payments.
      </div>
    </div>,
    size,
  );
}
