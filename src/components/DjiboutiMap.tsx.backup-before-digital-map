/**
 * Decorative map of Djibouti for the footer: the country filled with dots, a glowing outline,
 * a pulse on Djibouti city and submarine cables leaving it, with packets travelling along them.
 * Pure SVG + CSS; motion uses `motion-safe:` so reduced-motion settings are respected.
 *
 * Outline: Natural Earth 1:10m country borders (public domain, naturalearthdata.com),
 * simplified from 209 to 122 points. Projection: x = (lon − 41.65) × 100 × cos(11.8°),
 * y = (12.75 − lat) × 100.
 */

const OUTLINE =
  "M155.7 126.2L124.7 175.1L123.2 174.6L121.2 176.6L119.7 177.2L109.8 175.4L108.1 173.9L105.7 168.5L94.5 166.0L90.0 166.4L81.2 169.1L72.6 174.4L67.4 173.4L64.2 174.5L60.8 174.6L56.0 176.6L49.1 175.4L43.7 176.0L41.1 176.8L38.0 180.0L29.8 180.9L28.1 182.0L26.7 181.4L26.1 180.3L12.1 177.0L10.9 175.4L12.7 172.5L13.3 168.3L13.5 149.0L12.3 138.2L9.8 126.7L9.7 121.2L12.6 112.1L13.9 104.6L15.5 101.4L20.8 98.7L22.3 96.0L25.6 94.4L28.0 92.3L39.9 75.4L43.8 68.0L47.2 65.7L49.5 60.8L62.5 42.9L65.5 36.4L71.4 28.4L76.4 23.0L78.2 22.7L80.8 23.4L85.3 25.4L100.7 39.0L101.9 37.1L105.5 36.1L107.7 33.3L111.8 32.1L112.4 29.4L111.1 23.3L115.4 19.2L117.7 13.8L119.3 12.4L122.4 13.4L143.7 4.2L145.3 5.3L148.0 10.7L157.6 21.7L161.3 26.8L162.8 27.2L164.4 26.1L164.6 31.3L167.4 36.7L168.2 44.3L172.4 50.8L173.1 65.9L172.6 69.1L171.2 72.0L169.1 74.5L166.4 76.2L163.0 76.9L160.4 78.3L152.4 79.2L149.2 81.5L141.7 90.5L138.9 92.0L137.6 94.6L130.9 95.4L126.5 97.6L123.9 96.6L122.0 96.9L112.9 100.2L110.3 101.8L108.1 104.2L101.2 116.8L99.6 118.1L95.7 119.1L90.0 118.7L88.0 116.6L85.8 116.8L84.7 117.6L84.7 118.3L86.0 118.0L87.0 124.7L90.2 126.0L93.4 128.2L97.4 126.2L100.1 127.0L101.0 126.5L101.6 125.3L99.4 123.4L100.2 121.8L102.2 120.4L106.7 118.7L115.4 117.3L118.0 115.4L119.9 116.6L140.2 116.0L142.3 117.3L144.2 116.9L146.0 114.1L147.0 113.8L149.0 120.7L150.1 122.3Z";

// Djibouti city (43.145°E, 11.588°N) in the same projection.
const CITY_X = 146.3;
const CITY_Y = 116.2;

// Cables from Djibouti city out to sea (towards the Red Sea, the Gulf of Aden and the Indian Ocean).
const CABLES = [
  { d: `M${CITY_X} ${CITY_Y}C190 90 230 20 290 0`, green: false, duration: 3.4 },
  { d: `M${CITY_X} ${CITY_Y}C195 110 240 80 290 70`, green: true, duration: 2.8 },
  { d: `M${CITY_X} ${CITY_Y}C195 130 240 150 290 140`, green: false, duration: 3.8 },
  { d: `M${CITY_X} ${CITY_Y}C180 150 220 180 270 195`, green: true, duration: 4.2 },
];

export function DjiboutiMap({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" className={className} viewBox="0 0 290 195">
      <defs>
        <pattern id="map-dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" fill="#fff" />
        </pattern>
        <clipPath id="map-shape">
          <path d={OUTLINE} />
        </clipPath>
        <filter id="map-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* Country: dots clipped to the outline, then a blurred and a sharp outline. */}
      <rect width="290" height="195" fill="url(#map-dots)" clipPath="url(#map-shape)" opacity="0.35" />
      <path d={OUTLINE} fill="none" stroke="var(--color-primary-500)" strokeWidth="4" filter="url(#map-glow)" opacity="0.8" />
      <path d={OUTLINE} fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="0.8" strokeLinejoin="round" />

      {/* Submarine cables with travelling packets. */}
      {CABLES.map(({ d, green, duration }, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="#fff" strokeOpacity="0.18" strokeDasharray="2 4" />
          <path
            d={d}
            pathLength={100}
            fill="none"
            stroke={green ? "var(--color-secondary-500)" : "var(--color-primary-500)"}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="7 93"
            strokeDashoffset="100"
            className="opacity-0 motion-safe:animate-packet motion-safe:opacity-100"
            style={{ animationDuration: `${duration}s`, animationDelay: `${-i * 0.9}s` }}
          />
        </g>
      ))}

      {/* Djibouti city. */}
      <circle
        cx={CITY_X}
        cy={CITY_Y}
        r="10"
        fill="none"
        stroke="var(--color-secondary-500)"
        strokeWidth="1.5"
        className="origin-center opacity-0 [transform-box:fill-box] motion-safe:animate-ping-node"
      />
      <circle cx={CITY_X} cy={CITY_Y} r="4" fill="var(--color-secondary-500)" />
      <circle cx={CITY_X} cy={CITY_Y} r="1.6" fill="#fff" />
    </svg>
  );
}
