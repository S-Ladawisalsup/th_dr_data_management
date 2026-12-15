// รูปโปรไฟล์จำลอง (SVG) ไม่ต้องพึ่งไฟล์รูปภายนอก
export default function Avatar({ size = 25, className = '' }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 100 100" aria-label="profile">
      <circle cx="50" cy="50" r="50" fill="#b2dfdb" />
      <circle cx="50" cy="40" r="18" fill="#f5d0b5" />
      <path d="M32 36c0-14 8-20 18-20s18 6 18 20c-4-6-10-8-18-8s-14 2-18 8z" fill="#3e2723" />
      <path d="M16 90c4-18 18-28 34-28s30 10 34 28a50 50 0 0 1-68 0z" fill="#fff" />
      <path d="M44 62l6 12 6-12" fill="#00897b" />
      <rect x="62" y="72" width="10" height="3" rx="1.5" fill="#00897b" />
    </svg>
  );
}
