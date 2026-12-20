interface BrandLogoProps {
  className?: string;
}

/**
 * Vector recreation of the Suvignya Montessori emblem shown on the campus signage:
 * two joyful blue children framed by golden arcs beneath three stars.
 */
export function BrandLogo({ className = 'w-9 h-9' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Golden flanking arcs */}
      <path
        d="M23 19C12 27 8.5 41.5 14 55C16.8 61.8 21.8 67 27.5 70C20.5 64 17 55 17 44C17 33.8 19.4 25.2 23 19Z"
        fill="#E5A910"
      />
      <path
        d="M57 19C68 27 71.5 41.5 66 55C63.2 61.8 58.2 67 52.5 70C59.5 64 63 55 63 44C63 33.8 60.6 25.2 57 19Z"
        fill="#E5A910"
      />

      {/* Three golden stars arching above */}
      <path
        d="M40 7L41.8 11.4L46.5 11.7L42.9 14.8L44 19.4L40 16.9L36 19.4L37.1 14.8L33.5 11.7L38.2 11.4L40 7Z"
        fill="#E5A910"
      />
      <path
        d="M26.5 13L27.7 15.9L30.8 16.1L28.4 18.1L29.1 21.2L26.5 19.5L23.9 21.2L24.6 18.1L22.2 16.1L25.3 15.9L26.5 13Z"
        fill="#E5A910"
      />
      <path
        d="M53.5 13L54.7 15.9L57.8 16.1L55.4 18.1L56.1 21.2L53.5 19.5L50.9 21.2L51.6 18.1L49.2 16.1L52.3 15.9L53.5 13Z"
        fill="#E5A910"
      />

      {/* Left child silhouette (blue) */}
      <circle cx="31.5" cy="31.5" r="4.6" fill="#1D4ED8" />
      <path
        d="M25.2 31.8C24 33.4 23.8 35.6 24.4 37.3C25.9 36.2 26.8 34.8 27.1 33.1L25.2 31.8Z"
        fill="#1D4ED8"
      />
      <path
        d="M22.2 39.2C23.5 38.2 25.4 39 27.2 40.3L28.6 38.8C30 37.5 32.5 37.5 34.1 38.8L37.4 33.4C38.4 31.8 40.8 32.8 40.1 34.8L36.2 44.5L38.8 54.4C39.2 55.9 38.2 57.2 36.7 57.2H35.2V64.5C35.2 66.2 32.6 66.2 32.6 64.5V57.2H30.3V64.5C30.3 66.2 27.7 66.2 27.7 64.5V57.2H26.2C24.8 57.2 23.8 55.8 24.2 54.4L26.7 45.6L21.9 42.3C20.8 41.5 21 40 22.2 39.2Z"
        fill="#1D4ED8"
      />

      {/* Right child silhouette (blue) */}
      <circle cx="49" cy="32.5" r="4.5" fill="#1D4ED8" />
      <path
        d="M42.8 28.5C43.8 27.3 45.6 27.7 46 29.2L47.3 38.6C48.8 37.5 51.3 37.5 52.8 38.7L57.1 32.8C58.2 31.3 60.4 32.6 59.5 34.4L54.2 44.4L54.8 53.5L56.5 64C56.8 65.8 54.1 66.2 53.6 64.5L51.3 54.8H48.2L46.1 64.5C45.7 66.2 43 65.8 43.3 64L45 53.5L44.2 43.2L42.5 31.2C42.3 30 42.3 29.1 42.8 28.5Z"
        fill="#1D4ED8"
      />
    </svg>
  );
}
