// A girl on a swing, seen from behind, hung from the tip of the painted moon. NightSky sets --x, --y
// and --r (the moon's centre and radius). Drawn so that 100 units = one moon radius.
export const Swing = () => (
  <svg className="swing" viewBox="-50 0 100 160" aria-hidden="true">
    <path d="M0 0L-17 111M0 0L17 111" stroke="#d8d3ea" strokeWidth="1.1" />
    <g fill="none" stroke="#e0a77f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-4.5 112L-6 137M4.5 112L4 139" />
      <path d="M-8 85L-14.5 94L-12 78M8 85L14.5 94L12 78" strokeWidth="3.2" />
    </g>
    <path d="M-7.5 81Q0 78 7.5 81L9 95L16 112Q0 118 -16 112L-9 95Z" fill="#fff" />
    <rect x="-21" y="110" width="42" height="4" rx="1" fill="#ffbe0b" />
    <path d="M0 57C-9 57 -10 65 -9.5 72C-9 83 -10 92 -7 100Q0 104 7 100C10 92 9 83 9.5 72C10 65 9 57 0 57Z" fill="#7a62ec" />
    <path d="M-9 75Q0 79 9 75" fill="none" stroke="#ffbe0b" strokeWidth="2.4" />
  </svg>
);
