interface CelestialBackdropProps {
  subtle?: boolean;
}

const INFANT_PATTERN_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220" fill="none">
  <!-- Small rounded 5-point drawn star (soft yellow) -->
  <path d="M44 26l3.3 6.8 7.5 1.1-5.4 5.3 1.3 7.4L44 43.1l-6.7 3.5 1.3-7.4-5.4-5.3 7.5-1.1L44 26z" fill="#F7D889" fill-opacity="0.55" stroke="#355779" stroke-opacity="0.28" stroke-width="1.4" stroke-linejoin="round"/>
  <!-- Small drawn crescent moon (serenity blue) -->
  <path d="M164 38c-7.8 1.4-13.4 8.6-12.5 16.6.9 7.8 7.6 13.7 15.6 13.5 3.4-.1 6.5-1.2 9-3-6.8.9-13.1-3.5-14.4-10.2-1.3-6.3 2.4-12.5 8.3-14.6-1.8-1.7-3.8-2.6-6-2.3z" fill="#B8CCE1" fill-opacity="0.45" stroke="#355779" stroke-opacity="0.28" stroke-width="1.4" stroke-linejoin="round"/>
  <!-- Little fluffy drawn cloud -->
  <path d="M126 142h38c6.6 0 12-4.9 12-10.9 0-5.5-4.5-10.1-10.4-10.8-2.3-4.6-7.3-7.8-13.1-7.8-6.2 0-11.6 3.7-13.7 8.8-1.6-.7-3.4-1-5.4-1-7.1 0-12.9 5.4-12.9 12 0 .9.1 1.8.3 2.6-2.6.8-5.3 3.2-5.3 6.1 0 .6 5.4 1 12.1 1z" fill="#FFFDF8" fill-opacity="0.7" stroke="#B8CCE1" stroke-opacity="0.65" stroke-width="1.4" stroke-linejoin="round"/>
  <!-- Small drawn star (lavender detail) -->
  <path d="M58 148l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8 2.5-5.1z" fill="#E8E3EF" fill-opacity="0.8" stroke="#355779" stroke-opacity="0.24" stroke-width="1.3" stroke-linejoin="round"/>
  <!-- Tiny doodle sparkles & dots -->
  <circle cx="105" cy="76" r="2.2" fill="#F7D889" fill-opacity="0.65"/>
  <circle cx="195" cy="108" r="2" fill="#B8CCE1" fill-opacity="0.65"/>
  <circle cx="24" cy="106" r="2" fill="#B8CCE1" fill-opacity="0.6"/>
  <path d="M108 186v8M104 190h8" stroke="#355779" stroke-opacity="0.25" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M196 184v6M193 187h6" stroke="#F7D889" stroke-opacity="0.75" stroke-width="1.6" stroke-linecap="round"/>
</svg>
`);

function HandDrawnStar({
  className = '',
  fill = '#F7D889',
  stroke = '#355779',
  sleepy = false,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
  sleepy?: boolean;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 7.5c1.7 0 3.2 1 3.9 2.5l4.9 10.2c.6 1.2 1.7 2 3 2.2l11.2 1.6c3.4.5 4.7 4.7 2.3 7l-8.1 7.9c-1 1-1.4 2.3-1.2 3.6l1.9 11.2c.6 3.4-3 6-6 4.4L34 52.8c-1.2-.6-2.7-.6-3.9 0l-10 5.3c-3 1.6-6.6-1-6-4.4l1.9-11.2c.2-1.3-.2-2.6-1.2-3.6L6.7 31c-2.4-2.3-1.1-6.5 2.3-7l11.2-1.6c1.3-.2 2.4-1 3-2.2L28.1 10c.7-1.5 2.2-2.5 3.9-2.5Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {sleepy && (
        <>
          <path
            d="M24.5 31.5c1.2 1.6 3.2 1.6 4.4 0M35.1 31.5c1.2 1.6 3.2 1.6 4.4 0"
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M29.6 37.2c1.4 1.3 3.4 1.3 4.8 0"
            stroke={stroke}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

function HandDrawnMoon({
  className = '',
  fill = '#F7D889',
  stroke = '#355779',
}: {
  className?: string;
  fill?: string;
  stroke?: string;
}) {
  return (
    <svg viewBox="0 0 88 88" fill="none" className={className} aria-hidden="true">
      <path
        d="M54.5 14.5c-15.6 2.8-27 17.2-25.2 33.4 1.7 15.6 15.1 27.6 31.1 27.2 6.8-.2 13-2.4 18.1-6.1-13.5 1.8-26.2-7.1-28.9-20.5-2.6-12.7 4.7-25.2 16.7-29.4-3.7-3.4-7.6-5.2-11.8-4.6Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M37 43c2.2 2 5.2 1.8 7-.4"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M42.5 52.5c2.1 1.6 4.7 1.4 6.5-.3"
        stroke={stroke}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M66 19v11"
        stroke={stroke}
        strokeWidth="1.6"
        strokeDasharray="2.5 3"
        strokeLinecap="round"
      />
      <path
        d="M66 32l1.8 3.8 4.1.6-3 2.9.7 4.1-3.6-1.9-3.6 1.9.7-4.1-3-2.9 4.1-.6L66 32Z"
        fill="#FFFDF8"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HandDrawnCloud({
  className = '',
  fill = '#FFFDF8',
  stroke = '#B8CCE1',
  withHangingStar = false,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
  withHangingStar?: boolean;
}) {
  return (
    <svg viewBox="0 0 180 115" fill="none" className={className} aria-hidden="true">
      <path
        d="M42 78h94c16.5 0 30-12.2 30-27.3 0-13.8-11.3-25.3-26-27-5.8-11.5-18.3-19.5-32.8-19.5-15.6 0-29 9.2-34.2 22.1-4.1-1.7-8.6-2.6-13.4-2.6-17.8 0-32.2 13.4-32.2 30 0 2.3.3 4.5.8 6.6C18.6 62.1 12 68.2 12 75.5 12 77 25.4 78 42 78Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {withHangingStar && (
        <>
          <path
            d="M122 78v16"
            stroke="#355779"
            strokeOpacity="0.45"
            strokeWidth="1.6"
            strokeDasharray="2.5 3"
            strokeLinecap="round"
          />
          <path
            d="M122 94l2 4.2 4.6.7-3.3 3.2.8 4.6-4.1-2.2-4.1 2.2.8-4.6-3.3-3.2 4.6-.7 2-4.2Z"
            fill="#F7D889"
            stroke="#355779"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

export function CelestialBackdrop({subtle = false}: CelestialBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-transparent"
    >
      {/* Seamless transparent repeating infantile star/moon/cloud pattern */}
      <div
        className={`absolute inset-0 ${subtle ? 'opacity-45' : 'opacity-80'}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,${INFANT_PATTERN_SVG}")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '220px 220px',
        }}
      />

      {/* Cute hand-drawn sleepy crescent moon in upper-right sky */}
      <div className="animate-float-gentle absolute top-20 right-[3%] opacity-85 sm:top-24 sm:right-[6%] lg:right-[8%]">
        <HandDrawnMoon
          className="h-20 w-20 sm:h-24 sm:w-24"
          fill="#F7D889"
          stroke="#355779"
        />
      </div>

      {/* Cute hand-drawn crescent moon in lower-left area */}
      <div className="animate-float-slow absolute bottom-16 left-[2%] hidden opacity-70 sm:block">
        <HandDrawnMoon
          className="h-16 w-16 -scale-x-100"
          fill="#F2E9DD"
          stroke="#355779"
        />
      </div>

      {/* Cute hand-drawn clouds with soft outlines */}
      <div className="animate-float-slow absolute top-24 -left-4 opacity-85 sm:left-[1.5%]">
        <HandDrawnCloud
          className="w-36 sm:w-44"
          fill="#FFFDF8"
          stroke="#B8CCE1"
          withHangingStar
        />
      </div>

      <div className="animate-float-gentle absolute top-[43%] -right-4 hidden opacity-80 md:block lg:right-[1.5%]">
        <HandDrawnCloud
          className="w-40 lg:w-48"
          fill="#F2E9DD"
          stroke="#B8CCE1"
          withHangingStar
        />
      </div>

      <div className="animate-float-slow absolute bottom-8 right-[4%] opacity-75">
        <HandDrawnCloud
          className="w-32 sm:w-40"
          fill="#FFFDF8"
          stroke="#B8CCE1"
        />
      </div>

      <div className="animate-float-gentle absolute top-[68%] -left-5 hidden opacity-75 lg:block">
        <HandDrawnCloud
          className="w-40"
          fill="#E8E3EF"
          stroke="#B8CCE1"
        />
      </div>

      {!subtle && (
        <>
          {/* Cute drawn 5-point cartoon stars */}
          <HandDrawnStar
            className="animate-twinkle absolute top-24 left-[20%] h-8 w-8 opacity-85"
            fill="#F7D889"
            stroke="#355779"
            sleepy
          />
          <HandDrawnStar
            className="animate-twinkle-delayed absolute top-16 right-[25%] h-6 w-6 opacity-80"
            fill="#B8CCE1"
            stroke="#355779"
          />
          <HandDrawnStar
            className="animate-twinkle absolute top-[34%] left-[3%] h-7 w-7 opacity-80"
            fill="#F7D889"
            stroke="#355779"
          />
          <HandDrawnStar
            className="animate-twinkle-delayed absolute top-[26%] right-[12%] hidden h-6 w-6 opacity-75 sm:block"
            fill="#E8E3EF"
            stroke="#355779"
          />
          <HandDrawnStar
            className="animate-twinkle absolute top-[54%] left-[6%] hidden h-8 w-8 opacity-80 md:block"
            fill="#B8CCE1"
            stroke="#355779"
            sleepy
          />
          <HandDrawnStar
            className="animate-twinkle-delayed absolute top-[58%] right-[6%] h-7 w-7 opacity-85"
            fill="#F7D889"
            stroke="#355779"
          />
          <HandDrawnStar
            className="animate-twinkle absolute top-[78%] right-[14%] hidden h-8 w-8 opacity-80 sm:block"
            fill="#F7D889"
            stroke="#355779"
            sleepy
          />
          <HandDrawnStar
            className="animate-twinkle-delayed absolute bottom-12 left-[16%] h-6 w-6 opacity-75"
            fill="#B8CCE1"
            stroke="#355779"
          />
        </>
      )}
    </div>
  );
}
