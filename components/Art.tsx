/** Original line art drawn for this site. */
const INK = "#1d2b53";

export function Globe({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <circle cx="122" cy="82" r="66" fill="#4f9fd0" />
        <path d="M83 40c18-12 38-6 38 7s-22 8-21 22-23 20-31 9 0-30 14-38zM138 70c14-8 38-3 44 12-3 20-15 37-27 36s-3-18-14-24-14-17-3-24z" fill="#7fae4a" />
        <rect x="26" y="148" width="164" height="28" rx="6" fill={INK} />
        <rect x="38" y="122" width="148" height="26" rx="6" fill="#c61f1a" />
        <rect x="32" y="176" width="156" height="26" rx="6" fill="#f2b34c" />
        <path d="M52 130h122M40 157h138M46 185h128" stroke="#fff" strokeWidth="5" />
        <path d="M44 122l-8-62 7-14 10 12 6 63z" fill="#f29a94" />
        <path d="M60 122l4-56 9-12 7 13-5 55z" fill="#8fc6d0" />
      </g>
    </svg>
  );
}

export function Books({ className }: { className?: string }) {
  const rows = [["#8fc6d0", 22, 168, 150], ["#c61f1a", 34, 142, 138], ["#f2b34c", 20, 116, 146], ["#7fae4a", 38, 90, 128], ["#1d2b53", 28, 64, 140]] as const;
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        {rows.map(([fill, x, y, w]) => (
          <g key={y}>
            <rect x={x} y={y} width={w} height="26" rx="5" fill={fill} />
            <rect x={x + w - 30} y={y + 5} width="30" height="16" fill="#fbf4e4" />
          </g>
        ))}
        <path d="M100 26c-12-9-34-4-34 15 0 14 12 27 22 23q12-4 24 0c10 4 22-9 22-23 0-19-22-24-34-15z" fill="#c61f1a" />
        <path d="M100 26q-2-12 4-18" fill="none" />
        <path d="M104 16c3-10 13-13 21-10-3 9-11 13-21 10z" fill="#7fae4a" />
      </g>
    </svg>
  );
}

const paths: Record<string, string> = {
  book: "M4 8c7-3 13-2 16 1 3-3 9-4 16-1v24c-7-3-13-2-16 1-3-3-9-4-16-1zM20 9v24",
  speech: "M6 9h28v18H20l-9 7v-7H6zM13 18h1M20 18h1M27 18h1",
  chat: "M4 7h22v15H14l-6 5v-5H4zM30 15h6v15h-4v5l-6-5H16v-3",
  pencil: "M7 33l3-9L27 7l6 6-17 17zM24 10l6 6",
  glasses: "M10 17a7 7 0 100 14 7 7 0 000-14zM30 17a7 7 0 100 14 7 7 0 000-14zM17 22q3-3 6 0M3 22L8 9M37 22L32 9",
  mic: "M20 5a6 6 0 00-6 6v9a6 6 0 0012 0v-9a6 6 0 00-6-6zM9 19c0 15 22 15 22 0M20 31v5M13 36h14",
  pen: "M8 32l4-12L28 4l8 8-16 16zM8 32l9-9M5 37q10-5 18 0t13-2",
  star: "M20 4l5 10 11 2-8 8 2 12-10-6-10 6 2-12-8-8 11-2z",
};

export function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name] ?? paths.star} />
    </svg>
  );
}
