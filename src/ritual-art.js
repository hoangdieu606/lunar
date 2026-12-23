export function cardBackSvg() {
  return `
        <svg width="100%" height="100%" viewBox="0 0 120 190" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="108" height="178" rx="11" stroke="#d6b267" stroke-width="1.2" opacity="0.75"/>
          <rect x="11" y="11" width="98" height="168" rx="8" stroke="#d6b267" stroke-width="0.7" stroke-dasharray="3 3" opacity="0.6"/>
          <circle cx="60" cy="95" r="28" stroke="#d6b267" stroke-width="1.1" opacity="0.8"/>
          <circle cx="60" cy="95" r="18" stroke="#e8cd8b" stroke-width="0.8" opacity="0.7"/>
          <path d="M60 54l4.5 34.5L96 95l-31.5 6.5L60 136l-4.5-34.5L24 95l31.5-6.5Z" fill="#d6b267" fill-opacity="0.22" stroke="#e8cd8b" stroke-width="1"/>
          <circle cx="60" cy="34" r="3" fill="#e8cd8b" opacity="0.75"/>
          <circle cx="60" cy="156" r="3" fill="#e8cd8b" opacity="0.75"/>
        </svg>`;
}

export const tube = `<svg width="176" height="232" viewBox="0 0 176 232" fill="none" aria-label="Ống xăm Khổng Minh">
              <defs>
                <linearGradient id="lacquer" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#691c15"/>
                  <stop offset="34%" stop-color="#ad3424"/>
                  <stop offset="68%" stop-color="#8b261a"/>
                  <stop offset="100%" stop-color="#4e130e"/>
                </linearGradient>
                <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#9e7426"/>
                  <stop offset="45%" stop-color="#f5dc96"/>
                  <stop offset="100%" stop-color="#8d651d"/>
                </linearGradient>
              </defs>

              <!-- Independent bamboo fortune sticks -->
              <g>
                <g class="stick-a">
                  <rect x="52" y="34" width="9" height="84" rx="4" fill="#e3c58a" stroke="#9e7430" stroke-width="1.2"/>
                  <rect x="52" y="34" width="9" height="12" rx="3" fill="#b83c28"/>
                </g>
                <g class="stick-b">
                  <rect x="68" y="24" width="9" height="90" rx="4" fill="#ecd39d" stroke="#9e7430" stroke-width="1.2"/>
                  <rect x="68" y="24" width="9" height="14" rx="3" fill="#b83c28"/>
                </g>
                <g class="stick-c">
                  <rect x="83" y="18" width="10" height="98" rx="4" fill="#f7e3b7" stroke="#a83222" stroke-width="1.5"/>
                  <rect x="83" y="18" width="10" height="17" rx="4" fill="#a83222"/>
                  <circle cx="88" cy="46" r="1.4" fill="#a83222"/>
                  <circle cx="88" cy="54" r="1.4" fill="#a83222"/>
                </g>
                <g class="stick-d">
                  <rect x="99" y="28" width="9" height="86" rx="4" fill="#e3c58a" stroke="#9e7430" stroke-width="1.2"/>
                  <rect x="99" y="28" width="9" height="13" rx="3" fill="#b83c28"/>
                </g>
                <g class="stick-e">
                  <rect x="112" y="38" width="9" height="80" rx="4" fill="#d8b778" stroke="#9e7430" stroke-width="1.2"/>
                  <rect x="112" y="38" width="9" height="12" rx="3" fill="#b83c28"/>
                </g>
              </g>

              <!-- Lacquer & brass tube body -->
              <path d="M42 88h92l-8 124c-.5 6-5 10-11 10H61c-6 0-10.5-4-11-10L42 88Z" fill="url(#lacquer)" stroke="#4c1510" stroke-width="1.5"/>
              <!-- Brass rims -->
              <rect x="39" y="84" width="98" height="10" rx="5" fill="url(#brass)"/>
              <rect x="46" y="154" width="84" height="5" rx="2.5" fill="url(#brass)" opacity="0.92"/>
              <rect x="49" y="210" width="78" height="8" rx="4" fill="url(#brass)"/>
              <!-- Decorative center medallion on tube -->
              <circle cx="88" cy="126" r="18.5" fill="#5d1812" stroke="#e8c87a" stroke-width="1.6"/>
              <path d="M78 121h20M78 126h8M90 126h8M78 131h20" stroke="#f3d997" stroke-width="1.8" stroke-linecap="round"/>
            </svg>`;
