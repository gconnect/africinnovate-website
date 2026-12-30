// Two edge-mounted ribbons share one drawing. The centre stays clear for copy.
const strands = Array.from({ length: 11 }, (_, i) =>
  `M-24 ${42 + 15*i} C130 ${36 + 22*i} 44 ${421 - 26*i} 188 ${292 - 9*i} S274 ${142 + 18*i} 428 ${249 + 2*i}`
)

export default function Signal() {
  return (
    <div className="afr-signal" aria-hidden="true">
      <svg viewBox="0 0 430 460" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="afr-thread">
            <stop stopColor="#668cff" />
            <stop offset=".44" stopColor="#91baff" />
            <stop offset=".76" stopColor="#ffbe0b" stopOpacity=".52" />
            <stop offset="1" stopColor="#ffbe0b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g id="afr-ribbon" fill="none" stroke="url(#afr-thread)">
          {strands.map((d, i) => (
            <path key={i} d={d} pathLength="1" strokeOpacity={i % 5 ? .4 : .88} />
          ))}
          <path className="afr-pulse" d={strands[5]} pathLength="1" stroke="#ffbe0b" strokeWidth="2" />
          {[0, 5, 10].map(i => (
            <circle key={i} cx="188" cy={292 - 9*i} r="3" fill="#ffbe0b" />
          ))}
        </g>
      </svg>
      <svg viewBox="0 0 430 460" preserveAspectRatio="none" focusable="false">
        <use href="#afr-ribbon" />
      </svg>
    </div>
  )
}
