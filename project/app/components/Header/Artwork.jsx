import Image from "next/image";
import styles from "./Artwork.module.css";

// Temporary color studies using the one supplied product photo.
export function ProductArt({ tone }) {
  const tones = tone === "box" ? ["berry", "grapefruit", "melon", "tropical"] : [tone];
  return (
    <span className={styles.frame} data-tone={tone} aria-hidden="true">
      <span className={styles.products} data-foreground="">
        {tones.map((color) => (
          <span key={color} className={styles.can} data-color={color}>
            <Image src="/images/hero/grapefruit-product.jpg" width={710} height={840}
              sizes="(max-width: 900px) 65vw, 23vw" alt="" />
          </span>
        ))}
      </span>
    </span>
  );
}

function Pin({ x, y, scale, color }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="6" rx="35" ry="15" fill="none" stroke="white" />
      <ellipse cy="6" rx="27" ry="11" fill="black" />
      <path fill={color} fillRule="evenodd" d="M0 5Q-55-82-55-111a55 55 0 1 1 110 0Q55-82 0 5M0-148a36 36 0 1 0 0 72 36 36 0 1 0 0-72" />
    </g>
  );
}

function Plant() {
  return (
    <>
      <ellipse cx="198" cy="251" rx="55" ry="4" />
      <path stroke="#a4cc79" strokeWidth="10" d="M150 80v172" />
      <path fill="#287c39" d="M150 88Q110 47 150 8Q191 47 150 88" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(150 ${107+i*51}) scale(${0.74+i*0.14})`}>
          {[-1, 1].map((side) => (
            <g key={side} transform={`scale(${side} 1)`}>
              <path fill="#347f39" d="M0 0Q22-72 101-51Q70 18 0 0" />
              <path fill="none" stroke="#bfd67c" d="M0 0 94-48" />
            </g>
          ))}
        </g>
      ))}
      {[[144,99],[164,114],[146,131],[156,177],[139,198]].map(([x,y]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(18)`}>
          <circle r="17" cx="3" cy="3" /><circle r="17" fill="#ec1554" />
          <path stroke="#251534" strokeWidth="2" fill="none" d="M-10-4q3 5 7 0m5 0q4 5 7 0M-4 3q4 6 8 0" />
        </g>
      ))}
    </>
  );
}

function Question() {
  return (
    <>
      <path fill="#28386c" d="M90 69h120q26 0 26 26v82q0 24-24 24h-60l-41 31q-9 5-8-7l3-24H90q-24 0-24-24V95q0-26 24-26" />
      <path fill="#f3b1cf" d="M85 62h119q24 0 24 24v84q0 24-24 24h-60l-40 30 3-30H85q-25 0-25-24V86q0-24 25-24" />
      {[118,174].map(x => <g key={x}><circle cx={x} cy="62" r="21" fill="white" /><circle cx={x} cy="62" r="7" /></g>)}
      <path fill="#28386c" d="m225 34 8 16 11-11-2 17 14 8-17 5 2 17-11-8-11 19 1-19-17 2 10-13-14-6 16-2-2-18 10 10Z" />
      <text x="146" y="176" textAnchor="middle" fill="white" fontSize="115" fontWeight="bold" stroke="#344574" strokeWidth="2">?</text>
    </>
  );
}

function MailBird() {
  return (
    <g strokeLinejoin="round">
      <path stroke="#bc2556" strokeWidth="5" fill="none" d="M151 172v62l-17 6m17-6 15 8m5-66v55l17 8m-17-8-11 10" />
      <path fill="#82a8db" d="M101 127 92 43Q94 5 124 25L135 96 222 108Q197 51 215 66L225 87Q226 31 237 73L237 89Q280 32 244 112Q236 200 157 192Q100 192 101 127" />
      <path fill="#283870" d="M123 93 244 104Q242 162 188 165Q139 163 123 93" />
      <path d="M145 113q31 56 24 3 28 54 23 5 20 44 24 3" fill="none" stroke="#85a8d7" strokeWidth="2" />
      <circle cx="109" cy="43" r="10" fill="white" /><circle cx="109" cy="43" r="3" />
      <path fill="#e41a55" d="M92 34 62 47 93 54M68 134l75-12v54l-75 9z" />
      <path d="M142 96Q130 136 89 144" fill="none" stroke="#e41a55" strokeWidth="10" />
      <path fill="#fff" d="m65 118 48-15 9 23-50 9zM35 42l28-11-7 16 23 8-17 18Z" />
      <path fill="none" stroke="#7199c9" d="m65 118 26 7 22-22" />
      <ellipse cx="104" cy="22" rx="20" ry="6" fill="#273869" transform="rotate(18 104 22)" />
    </g>
  );
}

export function TopicArt({ art }) {
  return (
    <svg className={styles.frame} data-art={art} viewBox="0 0 300 260" aria-hidden="true">
      <g data-foreground="">
        {art === "pins" && <>
          <Pin x={54} y={147} color="white" scale={0.45} />
          <Pin x={246} y={147} color="white" scale={0.45} />
          <Pin x={153} y={209} color="#ff6041" scale={1.04} />
          <Pin x={147} y={206} color="#ffd36c" scale={1.04} />
          <path stroke="#111" strokeWidth="1.5" d="M150 27V12m-18 16-6-10m42 10 6-10" />
        </>}
        {art === "plant" && <Plant />}
        {art === "question" && <Question />}
        {art === "mail" && <MailBird />}
      </g>
    </svg>
  );
}
