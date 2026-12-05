function BackCloudsTile() {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className="h-full w-1/2 shrink-0"
      fill="none"
    >
      <path
        d="M0 120V88C24 72 58 72 82 86C106 58 156 58 182 84C204 70 238 72 256 90C284 62 340 62 368 88C394 74 432 76 452 94C484 60 546 58 580 86C610 68 654 70 678 90C710 62 768 62 798 88C826 72 864 74 886 92C918 62 978 60 1012 88C1040 70 1084 72 1108 90C1134 72 1174 72 1200 88V120H0Z"
        fill="#FFFDF8"
        fillOpacity="0.48"
      />
    </svg>
  );
}

function FrontCloudsTile() {
  return (
    <svg
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className="h-full w-1/2 shrink-0"
      fill="none"
    >
      <path
        d="M0 120V100C18 84 48 84 66 96C88 68 136 68 158 94C178 82 208 84 224 98C252 72 302 72 330 96C354 84 388 86 406 100C434 70 492 70 522 96C548 80 588 82 610 98C642 70 700 70 732 96C758 82 794 84 814 100C844 72 900 70 930 96C956 80 996 82 1018 98C1048 70 1106 70 1138 96C1158 84 1182 86 1200 100V120H0Z"
        fill="#FFFDF8"
        fillOpacity="0.92"
      />
      <path
        d="M0 100C18 84 48 84 66 96C88 68 136 68 158 94C178 82 208 84 224 98C252 72 302 72 330 96C354 84 388 86 406 100C434 70 492 70 522 96C548 80 588 82 610 98C642 70 700 70 732 96C758 82 794 84 814 100C844 72 900 70 930 96C956 80 996 82 1018 98C1048 70 1106 70 1138 96C1158 84 1182 86 1200 100"
        stroke="#F2E9DD"
        strokeWidth="1.5"
      />
    </svg>
  );
}

const STARS = [
  {left: '5%', top: '24%', size: 13, color: '#F7D889', delay: '0s', duration: '4.1s', kind: 'four'},
  {left: '11%', top: '52%', size: 10, color: '#EAF2FA', delay: '1.2s', duration: '4.8s', kind: 'five'},
  {left: '17%', top: '18%', size: 15, color: '#355779', delay: '0.6s', duration: '5.3s', kind: 'four'},
  {left: '24%', top: '42%', size: 12, color: '#F7D889', delay: '2.1s', duration: '4.4s', kind: 'five'},
  {left: '31%', top: '22%', size: 9, color: '#FFFDF8', delay: '0.9s', duration: '3.9s', kind: 'four'},
  {left: '38%', top: '46%', size: 14, color: '#F7D889', delay: '1.7s', duration: '5.0s', kind: 'four'},
  {left: '45%', top: '20%', size: 11, color: '#355779', delay: '0.4s', duration: '4.7s', kind: 'five'},
  {left: '53%', top: '40%', size: 13, color: '#F7D889', delay: '2.4s', duration: '4.2s', kind: 'four'},
  {left: '60%', top: '18%', size: 10, color: '#EAF2FA', delay: '1.1s', duration: '5.2s', kind: 'five'},
  {left: '68%', top: '48%', size: 12, color: '#355779', delay: '0.7s', duration: '4.6s', kind: 'four'},
  {left: '74%', top: '22%', size: 14, color: '#F7D889', delay: '1.9s', duration: '4.0s', kind: 'five'},
  {left: '89%', top: '20%', size: 11, color: '#EAF2FA', delay: '0.5s', duration: '4.9s', kind: 'four'},
  {left: '94%', top: '44%', size: 13, color: '#F7D889', delay: '1.5s', duration: '4.3s', kind: 'five'},
];

const SPARKLE_DOTS = [
  {left: '8%', top: '38%', color: '#FFFDF8', delay: '0.3s'},
  {left: '21%', top: '28%', color: '#F7D889', delay: '1.4s'},
  {left: '34%', top: '34%', color: '#355779', delay: '2.0s'},
  {left: '49%', top: '26%', color: '#FFFDF8', delay: '0.8s'},
  {left: '57%', top: '54%', color: '#F7D889', delay: '1.6s'},
  {left: '64%', top: '32%', color: '#355779', delay: '2.5s'},
  {left: '77%', top: '46%', color: '#FFFDF8', delay: '1.1s'},
  {left: '91%', top: '30%', color: '#355779', delay: '0.2s'},
  {left: '96%', top: '26%', color: '#FFFDF8', delay: '1.9s'},
];

export function FooterSkyStrip() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 h-[86px] w-full overflow-hidden border-t border-[#B8CCE1]/60 bg-gradient-to-b from-[#C7D8EA] via-[#B8CCE1] to-[#A4BED9] sm:h-[106px] lg:h-[122px]"
    >
      {/* Subtle luminous radial glow behind the moon */}
      <div
        className="pointer-events-none absolute top-1/2 right-[8%] h-28 w-28 -translate-y-1/2 rounded-full opacity-55 sm:right-[12%] sm:h-36 sm:w-36"
        style={{
          background:
            'radial-gradient(circle, rgba(247, 216, 137, 0.5) 0%, rgba(255, 253, 248, 0.18) 48%, rgba(184, 204, 225, 0) 75%)',
        }}
      />

      {/* Twinkling Sparkle Dots */}
      {SPARKLE_DOTS.map((dot, idx) => (
        <span
          key={idx}
          className="animate-star-glow pointer-events-none absolute h-1.5 w-1.5 rounded-full"
          style={{
            left: dot.left,
            top: dot.top,
            backgroundColor: dot.color,
            animationDelay: dot.delay,
          }}
        />
      ))}

      {/* Twinkling Yellow & Blue Stars */}
      {STARS.map((star, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          fill={star.color}
          className="animate-star-glow pointer-events-none absolute"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        >
          {star.kind === 'four' ? (
            <path d="M12 2 14.2 9.8 22 12 14.2 14.2 12 22 9.8 14.2 2 12 9.8 9.8 12 2Z" />
          ) : (
            <path d="M12 2.4 14.7 8.4 21.2 9.1 16.3 13.5 17.7 19.9 12 16.5 6.3 19.9 7.7 13.5 2.8 9.1 9.3 8.4 12 2.4Z" />
          )}
        </svg>
      ))}

      {/* Back Cloud Parallax Track (seamless loop) */}
      <div className="animate-sky-drift-slow pointer-events-none absolute inset-x-0 bottom-0 flex h-[68%] w-[200%] will-change-transform">
        <BackCloudsTile />
        <BackCloudsTile />
      </div>

      {/* Gentle Swaying Crescent Moon (official brand illustration without alteration or filters) */}
      <div className="animate-moon-sway pointer-events-none absolute top-1/2 right-[9%] z-10 -translate-y-1/2 sm:right-[13%]">
        <img
          src="/images/logo-meu-bebe-dorme.png"
          alt=""
          className="h-[64px] w-auto object-contain select-none sm:h-[82px] lg:h-[96px]"
        />
      </div>

      {/* Front Fluffy White Clouds Track (seamless loop) */}
      <div className="animate-sky-drift pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[52%] w-[200%] will-change-transform">
        <FrontCloudsTile />
        <FrontCloudsTile />
      </div>
    </div>
  );
}
