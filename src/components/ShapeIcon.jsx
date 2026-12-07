export function ShapeIcon({ shape, className = 'w-7 h-7' }) {
  const common = {
    viewBox: '0 0 40 40',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.3',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
  };

  switch (shape) {
    case 'Round':
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="14" />
          <polygon points="20,9 28,14 31,20 28,26 20,31 12,26 9,20 12,14" />
          <circle cx="20" cy="20" r="5" />
        </svg>
      );
    case 'Oval':
      return (
        <svg {...common}>
          <ellipse cx="20" cy="20" rx="11" ry="15" />
          <ellipse cx="20" cy="20" rx="6" ry="9" />
        </svg>
      );
    case 'Emerald':
      return (
        <svg {...common}>
          <polygon points="12,6 28,6 32,10 32,30 28,34 12,34 8,30 8,10" />
          <rect x="13" y="11" width="14" height="18" rx="1" />
        </svg>
      );
    case 'Cushion':
      return (
        <svg {...common}>
          <rect x="7" y="7" width="26" height="26" rx="7" />
          <rect x="13" y="13" width="14" height="14" rx="3" />
        </svg>
      );
    case 'Pear':
      return (
        <svg {...common}>
          <path d="M20 5 C20 5 31 18 31 25 A11 11 0 1 1 9 25 C9 18 20 5 20 5 Z" />
          <path d="M20 12 C20 12 26 20 26 25 A6 6 0 1 1 14 25 C14 20 20 12 20 12 Z" />
        </svg>
      );
    case 'Princess':
      return (
        <svg {...common}>
          <rect x="7" y="7" width="26" height="26" />
          <line x1="7" y1="7" x2="33" y2="33" />
          <line x1="33" y1="7" x2="7" y2="33" />
          <rect x="13" y="13" width="14" height="14" />
        </svg>
      );
    case 'Radiant':
      return (
        <svg {...common}>
          <polygon points="11,6 29,6 33,10 33,30 29,34 11,34 7,30 7,10" />
          <line x1="11" y1="6" x2="29" y2="34" />
          <line x1="29" y1="6" x2="11" y2="34" />
        </svg>
      );
    case 'Marquise':
      return (
        <svg {...common}>
          <path d="M20 4 Q32 20 20 36 Q8 20 20 4 Z" />
          <path d="M20 11 Q26 20 20 29 Q14 20 20 11 Z" />
        </svg>
      );
    case 'Asscher':
      return (
        <svg {...common}>
          <polygon points="13,6 27,6 34,13 34,27 27,34 13,34 6,27 6,13" />
          <polygon points="15,11 25,11 29,15 29,25 25,29 15,29 11,25 11,15" />
          <rect x="16" y="16" width="8" height="8" />
        </svg>
      );
    case 'Heart':
      return (
        <svg {...common}>
          <path d="M20 33 C20 33 7 24 7 15 A6.5 6.5 0 0 1 20 12 A6.5 6.5 0 0 1 33 15 C33 24 20 33 20 33 Z" />
          <path d="M20 27 C20 27 13 21 13 16 A3.5 3.5 0 0 1 20 14.5 A3.5 3.5 0 0 1 27 16 C27 21 20 27 20 27 Z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="14" />
        </svg>
      );
  }
}
