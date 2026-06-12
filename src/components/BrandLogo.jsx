export default function BrandLogo({ wordmark = true, compact = false }) {
  return (
    <span className={`brand-logo ${compact ? "compact" : ""}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true" className="brand-logo-icon">
        <defs>
          <linearGradient id="meetSignalGradient" x1="8" y1="8" x2="40" y2="40">
            <stop stopColor="#0f8f7f" />
            <stop offset="1" stopColor="#315fdc" />
          </linearGradient>
        </defs>
        <path
          d="M24 5c8.8 0 16 6.2 16 13.9 0 5.3-3.5 10.1-8.8 12.4L25 42l-2.9-8.9C14.1 32.3 8 26.4 8 18.9 8 11.2 15.2 5 24 5Z"
          fill="url(#meetSignalGradient)"
        />
        <circle cx="18" cy="20" r="3.1" fill="#fff" />
        <circle cx="30" cy="20" r="3.1" fill="#fff" />
        <path d="M18 20h12M30 20c4.2-3.4 8.1-4.2 11.6-2.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      {wordmark && (
        <span className="brand-wordmark">
          <strong>MeetSignal</strong>
          <small>Stop networking at random.</small>
        </span>
      )}
    </span>
  );
}
