// Centered serif page title with the purple brush stroke underneath,
// matching the Get Involved pages on the WordPress site.
export default function PageTitle({ children, eyebrow, sub }) {
  return (
    <div className="pg-title">
      {eyebrow && <span className="pg-eye">{eyebrow}</span>}
      <h1>{children}</h1>
      <svg className="pg-brush" viewBox="0 0 130 30" aria-hidden="true">
        <g fill="none" stroke="#AB4987" strokeLinecap="round">
          <path d="M8 21 C42 13 82 10 122 9" strokeWidth="7" opacity=".92" />
          <path d="M12 25 C46 18 86 15 116 14" strokeWidth="3.5" opacity=".7" />
          <path d="M6 17 C40 11 78 7 108 6" strokeWidth="2" opacity=".55" />
          <path d="M64 11 C88 9 108 8 127 7" strokeWidth="1.4" opacity=".6" />
          <path d="M20 23 C50 17 70 16 96 15" strokeWidth="1" stroke="#fff" opacity=".5" />
        </g>
      </svg>
      {sub && <p className="pg-sub">{sub}</p>}
    </div>
  );
}
