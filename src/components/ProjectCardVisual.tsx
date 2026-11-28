import type { ProjectItem } from '../data/portfolioData';

interface ProjectCardVisualProps {
  project: ProjectItem;
  featured?: boolean;
}

export function ProjectCardVisual({ project, featured = false }: ProjectCardVisualProps) {
  const isDark = project.surfaceVariant === 'obsidian';

  const bgClass =
    project.surfaceVariant === 'sand'
      ? 'bg-[#c5b598] text-[#171716]'
      : project.surfaceVariant === 'oat'
        ? 'bg-[#d5c7ad] text-[#171716]'
        : 'bg-[#1d1c1a] text-[#e9dfca]';

  const strokeColor = isDark ? 'rgba(233, 223, 202, 0.16)' : 'rgba(23, 23, 22, 0.14)';
  const accentStroke = isDark ? 'rgba(185, 168, 139, 0.45)' : 'rgba(23, 23, 22, 0.35)';

  return (
    <div
      className={`relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 ${
        featured ? 'min-h-[280px] lg:min-h-[380px]' : 'h-[260px] sm:h-[290px]'
      } ${bgClass}`}
    >
      {/* Architectural Domain Blueprint SVG */}
      {project.id === 'etb-verify' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 360"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          fill="none"
        >
          <rect
            x="44"
            y="42"
            width="512"
            height="276"
            rx="14"
            stroke={strokeColor}
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
          <rect
            x="64"
            y="62"
            width="472"
            height="236"
            rx="8"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <circle cx="430" cy="180" r="88" stroke={strokeColor} strokeWidth="1.2" />
          <circle
            cx="430"
            cy="180"
            r="60"
            stroke={accentStroke}
            strokeWidth="1.2"
            strokeDasharray="4 5"
          />
          <circle cx="430" cy="180" r="24" stroke={accentStroke} strokeWidth="1.5" />
          <line x1="430" y1="74" x2="430" y2="286" stroke={strokeColor} strokeWidth="1" />
          <line x1="324" y1="180" x2="536" y2="180" stroke={strokeColor} strokeWidth="1" />
          {/* Verification reticle corners */}
          <path d="M110 116 H134 M110 116 V140" stroke={accentStroke} strokeWidth="2" />
          <path d="M250 116 H226 M250 116 V140" stroke={accentStroke} strokeWidth="2" />
          <path d="M110 244 H134 M110 244 V220" stroke={accentStroke} strokeWidth="2" />
          <path d="M250 244 H226 M250 244 V220" stroke={accentStroke} strokeWidth="2" />
        </svg>
      )}

      {project.id === 'web-portfolio' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 360"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          fill="none"
        >
          {/* Editorial Wireframe Grid */}
          <rect
            x="48"
            y="44"
            width="504"
            height="272"
            rx="10"
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <line x1="48" y1="84" x2="552" y2="84" stroke={strokeColor} strokeWidth="1.2" />
          <circle cx="72" cy="64" r="4" fill={accentStroke} />
          <circle cx="88" cy="64" r="4" fill={strokeColor} />
          <circle cx="104" cy="64" r="4" fill={strokeColor} />
          <line x1="216" y1="84" x2="216" y2="316" stroke={strokeColor} strokeWidth="1" />
          <line x1="384" y1="84" x2="384" y2="316" stroke={strokeColor} strokeWidth="1" />
          <rect
            x="72"
            y="108"
            width="120"
            height="184"
            rx="6"
            stroke={accentStroke}
            strokeWidth="1.2"
          />
          <rect
            x="240"
            y="108"
            width="288"
            height="86"
            rx="6"
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <rect
            x="240"
            y="214"
            width="132"
            height="78"
            rx="6"
            stroke={strokeColor}
            strokeWidth="1.2"
          />
          <rect
            x="396"
            y="214"
            width="132"
            height="78"
            rx="6"
            stroke={accentStroke}
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
        </svg>
      )}

      {project.id === 'network-project' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 600 360"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          fill="none"
        >
          {/* Network Topology Graph */}
          <line x1="120" y1="95" x2="300" y2="180" stroke={accentStroke} strokeWidth="1.5" />
          <line x1="480" y1="95" x2="300" y2="180" stroke={accentStroke} strokeWidth="1.5" />
          <line x1="120" y1="265" x2="300" y2="180" stroke={strokeColor} strokeWidth="1.5" />
          <line x1="480" y1="265" x2="300" y2="180" stroke={strokeColor} strokeWidth="1.5" />
          <line
            x1="120"
            y1="95"
            x2="480"
            y2="95"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray="5 5"
          />
          <line
            x1="120"
            y1="265"
            x2="480"
            y2="265"
            stroke={strokeColor}
            strokeWidth="1"
            strokeDasharray="5 5"
          />
          {/* Core Router Node */}
          <circle cx="300" cy="180" r="34" stroke={accentStroke} strokeWidth="1.5" />
          <circle cx="300" cy="180" r="10" fill={accentStroke} />
          {/* Subnet Nodes */}
          <circle cx="120" cy="95" r="18" stroke={accentStroke} strokeWidth="1.4" />
          <circle cx="120" cy="95" r="5" fill={accentStroke} />
          <circle cx="480" cy="95" r="18" stroke={accentStroke} strokeWidth="1.4" />
          <circle cx="480" cy="95" r="5" fill={accentStroke} />
          <circle cx="120" cy="265" r="18" stroke={strokeColor} strokeWidth="1.4" />
          <circle cx="120" cy="265" r="5" fill={strokeColor} />
          <circle cx="480" cy="265" r="18" stroke={strokeColor} strokeWidth="1.4" />
          <circle cx="480" cy="265" r="5" fill={strokeColor} />
        </svg>
      )}

      {/* Top Metadata Strip */}
      <div className="relative z-10 flex items-center justify-between gap-4 text-xs font-medium opacity-80 tabular-nums">
        <span>
          {project.number} · {project.categoryLabel}
        </span>
        <span>{project.year}</span>
      </div>

      {/* Center Display Title */}
      <div className="relative z-10 my-auto py-4">
        <h3
          className="font-display font-black uppercase leading-[0.9] tracking-[-0.04em] transition-transform duration-300 ease-out group-hover:translate-x-1"
          style={{
            fontSize: featured ? 'clamp(2.5rem, 5vw, 4.25rem)' : 'clamp(2rem, 3.8vw, 3.1rem)',
          }}
        >
          {project.codeTitleTop}
          <br />
          {project.codeTitleBottom}
        </h3>
      </div>

      {/* Bottom Stack Strip */}
      <div className="relative z-10 text-[11px] sm:text-xs font-medium opacity-75 truncate">
        {project.stack}
      </div>
    </div>
  );
}
