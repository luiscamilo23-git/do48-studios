export default function Sparkle({ size = 24, className = "" }) {
  return (
    <svg className={`sparkle ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="chr" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#9a9aa2" />
          <stop offset=".55" stopColor="#f4f4f6" /><stop offset="1" stopColor="#6c6c74" />
        </linearGradient>
      </defs>
      <path d="M50 0 C53 38 62 47 100 50 C62 53 53 62 50 100 C47 62 38 53 0 50 C38 47 47 38 50 0Z" fill="url(#chr)" />
    </svg>
  );
}
