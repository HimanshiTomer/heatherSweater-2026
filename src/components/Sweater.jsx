import { forwardRef } from "react";

const BODY = "M105 38 Q150 66 195 38 L248 60 L288 192 L250 208 L224 134 L224 266 L76 266 L76 134 L50 208 L12 192 L52 60 Z";

const Sweater = forwardRef(function Sweater(_, ref) {
  return (
    <svg ref={ref} className="sweater" viewBox="0 0 300 290" role="img" aria-label="A misty blue heather sweater with a small stitched heart">
      <defs>
        <clipPath id="sw"><path d={BODY} /></clipPath>
        <filter id="speck" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 .96  0 0 0 0 .98  0 0 0 0 1  0 0 0 1.6 -.72" />
        </filter>
        <filter id="speck2" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="9" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 .3  0 0 0 0 .4  0 0 0 0 .5  0 0 0 1.5 -.78" />
        </filter>
        <pattern id="rib" width="7" height="10" patternUnits="userSpaceOnUse">
          <rect width="7" height="10" fill="#7d97aa" />
          <rect width="3" height="10" fill="#6c8699" />
        </pattern>
      </defs>
      <path d={BODY} fill="#93abbc" stroke="#6c8699" strokeWidth="3" strokeLinejoin="round" />
      <g clipPath="url(#sw)">
        <rect width="300" height="290" filter="url(#speck)" opacity=".9" />
        <rect width="300" height="290" filter="url(#speck2)" opacity=".7" />
        <rect x="70" y="246" width="160" height="22" fill="url(#rib)" />
        <rect x="10" y="186" width="44" height="26" fill="url(#rib)" transform="rotate(-18 32 199)" />
        <rect x="246" y="186" width="44" height="26" fill="url(#rib)" transform="rotate(18 268 199)" />
        <path d="M138 86 q8 12 0 24 t0 24 t0 24 t0 24" fill="none" stroke="#7d97aa" strokeWidth="3" opacity=".7" />
        <path d="M162 86 q-8 12 0 24 t0 24 t0 24 t0 24" fill="none" stroke="#7d97aa" strokeWidth="3" opacity=".7" />
      </g>
      <path d="M105 38 Q150 66 195 38" fill="none" stroke="#5f788b" strokeWidth="9" strokeLinecap="round" />
      <path d="M150 176 c-14 -10 -18 -22 -9 -28 c5 -3 9 0 9 5 c0 -5 4 -8 9 -5 c9 6 5 18 -9 28 z" fill="#f0dfa8" stroke="#d6c27d" strokeWidth="1.5" strokeDasharray="3 2" />
    </svg>
  );
});

export default Sweater;
