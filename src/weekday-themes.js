export const weekdayThemes = {
  1: {
    name: "Thứ hai",
    lightBg:
      "radial-gradient(circle at 80% 18%, rgba(153, 219, 240, 0.34), transparent 46%), radial-gradient(circle at 16% 86%, rgba(12, 42, 62, 0.45), transparent 55%), linear-gradient(155deg, #256485 0%, #17445e 56%, #0f2e42 100%)",
    darkBg:
      "radial-gradient(circle at 80% 18%, rgba(92, 186, 224, 0.28), transparent 48%), linear-gradient(155deg, #1b435c 0%, #112a3b 58%, #0a1924 100%)",
    accent: "#1d5675",
    accentDark: "#67c3e6",
    shadow: "0 14px 28px rgba(18, 60, 84, 0.24)",
    motif: `<svg class="day-motif" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                  <path d="M20 145 Q100 72 180 145" stroke="#e4f6ff" stroke-width="1.2"/>
                  <path d="M40 160 Q100 104 160 160" stroke="#e4f6ff" stroke-width="0.9" stroke-dasharray="4 5"/>
                  <circle cx="100" cy="86" r="18" stroke="#e4f6ff" stroke-width="1.1"/>
                  <circle cx="100" cy="86" r="34" stroke="#e4f6ff" stroke-width="0.8" stroke-dasharray="2 5"/>
                </svg>`,
  },
  2: {
    name: "Thứ ba",
    lightBg:
      "radial-gradient(circle at 78% 18%, rgba(255, 206, 128, 0.34), transparent 46%), radial-gradient(circle at 18% 85%, rgba(122, 24, 16, 0.42), transparent 55%), linear-gradient(155deg, #c94630 0%, #9f2d1e 56%, #7d2016 100%)",
    darkBg:
      "radial-gradient(circle at 80% 18%, rgba(240, 145, 92, 0.26), transparent 48%), linear-gradient(155deg, #6e2620 0%, #421716 58%, #220d0e 100%)",
    accent: "#a93422",
    accentDark: "#f08970",
    shadow: "0 14px 28px rgba(135, 36, 22, 0.26)",
    motif: `<svg class="day-motif" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                  <circle cx="100" cy="100" r="90" stroke="#fff4e0" stroke-width="0.9" stroke-dasharray="3 6"/>
                  <circle cx="100" cy="100" r="66" stroke="#fff4e0" stroke-width="1"/>
                  <circle cx="100" cy="100" r="42" stroke="#fff4e0" stroke-width="0.9"/>
                </svg>`,
  },
  3: {
    name: "Thứ tư",
    lightBg:
      "radial-gradient(circle at 80% 16%, rgba(176, 240, 210, 0.30), transparent 46%), radial-gradient(circle at 14% 86%, rgba(8, 48, 38, 0.46), transparent 55%), linear-gradient(155deg, #21705a 0%, #134d3d 56%, #0c3329 100%)",
    darkBg:
      "radial-gradient(circle at 80% 18%, rgba(102, 206, 170, 0.26), transparent 48%), linear-gradient(155deg, #184a3d 0%, #0f2f27 58%, #091c18 100%)",
    accent: "#155947",
    accentDark: "#6fd0ae",
    shadow: "0 14px 28px rgba(14, 74, 59, 0.26)",
    motif: `<svg class="day-motif" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                  <rect x="44" y="44" width="112" height="112" rx="18" transform="rotate(45 100 100)" stroke="#e6fff4" stroke-width="1"/>
                  <rect x="64" y="64" width="72" height="72" rx="12" transform="rotate(45 100 100)" stroke="#e6fff4" stroke-width="0.9" stroke-dasharray="3 4"/>
                  <line x1="100" y1="16" x2="100" y2="184" stroke="#e6fff4" stroke-width="0.7" opacity="0.7"/>
                </svg>`,
  },
  4: {
    name: "Thứ năm",
    lightBg:
      "radial-gradient(circle at 78% 16%, rgba(255, 232, 162, 0.36), transparent 46%), radial-gradient(circle at 18% 88%, rgba(92, 50, 12, 0.44), transparent 55%), linear-gradient(155deg, #c27b27 0%, #945614 56%, #68390c 100%)",
    darkBg:
      "radial-gradient(circle at 80% 18%, rgba(235, 190, 102, 0.28), transparent 48%), linear-gradient(155deg, #5e3f18 0%, #3a2610 58%, #211509 100%)",
    accent: "#9a5d17",
    accentDark: "#e7be6d",
    shadow: "0 14px 28px rgba(140, 82, 18, 0.26)",
    motif: `<svg class="day-motif" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                  <ellipse cx="100" cy="100" rx="40" ry="76" stroke="#fff6db" stroke-width="1"/>
                  <ellipse cx="100" cy="100" rx="76" ry="40" stroke="#fff6db" stroke-width="0.9" stroke-dasharray="3 5"/>
                  <circle cx="100" cy="100" r="14" stroke="#fff6db" stroke-width="1"/>
                </svg>`,
  },
  5: {
    name: "Thứ sáu",
    lightBg:
      "radial-gradient(circle at 80% 18%, rgba(232, 192, 255, 0.30), transparent 46%), radial-gradient(circle at 18% 88%, rgba(42, 18, 58, 0.46), transparent 55%), linear-gradient(155deg, #684582 0%, #482c5f 56%, #301b42 100%)",
    darkBg:
      "radial-gradient(circle at 80% 18%, rgba(196, 152, 232, 0.26), transparent 48%), linear-gradient(155deg, #422958 0%, #281938 58%, #160e20 100%)",
    accent: "#54346c",
    accentDark: "#cfa5ec",
    shadow: "0 14px 28px rgba(68, 40, 92, 0.26)",
    motif: `<svg class="day-motif" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                  <path d="M126 42a56 56 0 1 0 32 96 44 44 0 0 1-32-96Z" stroke="#f7ebff" stroke-width="1.2"/>
                  <circle cx="138" cy="70" r="2.2" fill="#f7ebff"/>
                  <circle cx="162" cy="96" r="1.6" fill="#f7ebff"/>
                  <circle cx="148" cy="118" r="1.8" fill="#f7ebff"/>
                </svg>`,
  },
  6: {
    name: "Thứ bảy",
    lightBg:
      "radial-gradient(circle at 80% 18%, rgba(186, 206, 255, 0.30), transparent 46%), radial-gradient(circle at 16% 86%, rgba(14, 24, 52, 0.48), transparent 55%), linear-gradient(155deg, #325482 0%, #20385c 56%, #14243e 100%)",
    darkBg:
      "radial-gradient(circle at 80% 18%, rgba(142, 176, 240, 0.25), transparent 48%), linear-gradient(155deg, #21375c 0%, #14223a 58%, #0c1424 100%)",
    accent: "#26446b",
    accentDark: "#8eb1f0",
    shadow: "0 14px 28px rgba(24, 46, 82, 0.26)",
    motif: `<svg class="day-motif" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                  <path d="M10 110 Q55 82 100 110 T190 110" stroke="#e4eeff" stroke-width="1.2"/>
                  <path d="M10 132 Q55 104 100 132 T190 132" stroke="#e4eeff" stroke-width="1" stroke-dasharray="4 5"/>
                  <path d="M10 154 Q55 126 100 154 T190 154" stroke="#e4eeff" stroke-width="0.9"/>
                  <circle cx="118" cy="64" r="18" stroke="#e4eeff" stroke-width="1"/>
                </svg>`,
  },
  0: {
    name: "Chủ nhật",
    lightBg:
      "radial-gradient(circle at 78% 18%, rgba(255, 214, 200, 0.36), transparent 46%), radial-gradient(circle at 18% 86%, rgba(102, 28, 34, 0.40), transparent 55%), linear-gradient(155deg, #c45d59 0%, #963c3c 56%, #6b2628 100%)",
    darkBg:
      "radial-gradient(circle at 80% 18%, rgba(240, 152, 148, 0.26), transparent 48%), linear-gradient(155deg, #642c30 0%, #3d1b1f 58%, #210f12 100%)",
    accent: "#a24342",
    accentDark: "#f09c96",
    shadow: "0 14px 28px rgba(132, 46, 46, 0.26)",
    motif: `<svg class="day-motif" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                  <circle cx="100" cy="100" r="24" stroke="#fff0ec" stroke-width="1.1"/>
                  <ellipse cx="100" cy="100" rx="22" ry="74" stroke="#fff0ec" stroke-width="0.85"/>
                  <ellipse cx="100" cy="100" rx="22" ry="74" transform="rotate(60 100 100)" stroke="#fff0ec" stroke-width="0.85"/>
                  <ellipse cx="100" cy="100" rx="22" ry="74" transform="rotate(120 100 100)" stroke="#fff0ec" stroke-width="0.85"/>
                </svg>`,
  },
};
