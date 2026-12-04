interface BrandMarkProps {
  className?: string;
}

export function BrandMark({className = 'h-7 w-7'}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="17" fill="#F2E9DD" stroke="#B8CCE1" strokeWidth="1.2" />
      <path
        d="M22.8 23.4A8.2 8.2 0 0 1 12.6 11.2a8.2 8.2 0 1 0 10.2 12.2Z"
        fill="#F7D889"
        stroke="#355779"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.2 10.2 25 12.6 27.4 13.4 25 14.2 24.2 16.6 23.4 14.2 21 13.4 23.4 12.6 24.2 10.2Z"
        fill="#355779"
      />
    </svg>
  );
}
