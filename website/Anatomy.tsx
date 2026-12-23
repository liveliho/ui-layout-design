import { useState } from 'react'

const project = 'matrix(1 -.333 .89 .515 76 130)'
function Plate({top, edge, thickness, line}: {top: string, edge: string, thickness: number, line: string}) {
  return <>
    <g transform={project}>
      {Array.from({length: thickness}, (_, i) =>
        <rect key={i} width="312" height="156" rx="13" y={i + 1}
          transform={`translate(${-(thickness-i)*1.1} ${(thickness-i)*1.24 - i - 1})`} fill={edge} />)}
      <rect width="312" height="156" rx="13" fill={top} stroke={line} strokeWidth="1.5" />
    </g>
  </>
}
function Handles() {
  return <g fill="#fff" stroke="#2f62f2" strokeWidth="1.5">
    {[[0,0],[0,156],[312,0],[312,156]].map(([x,y]) =>
      <rect key={x+':'+y} x={x-3.5} y={y-3.5} width="7" height="7"/>)}
  </g>
}
function Marks({x,y,d,caption,angle = 0}: {x:number, y:number, d:number, caption:string, angle?:number}) {
  return <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path d={`M0 -5V5 M0 0H${d} M${d} -5V5`} stroke="currentColor" fill="none" strokeWidth="1.25"/>
    <text x={d/2} y="-7" textAnchor="middle" fill="currentColor" fontSize="15" fontWeight="700">{caption}</text>
  </g>
}

export function Anatomy() {
  const [compact, setCompact] = useState(false)
  return <button type="button" className="anatomy" aria-label={compact ? '展开布局图层' : '合并布局图层'}
    aria-pressed={compact} title={compact ? '展开布局图层' : '合并布局图层'} onClick={() => setCompact(v => !v)}>
    <svg viewBox="0 0 600 336" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="chassis" x1="0" y1="0" x2="1" y2=".85">
          <stop stopColor="#88aaff"/><stop offset=".5" stopColor="#477dff"/><stop offset="1" stopColor="#2858ed"/>
        </linearGradient>
        <linearGradient id="face"><stop stopColor="#f5f9ff"/><stop offset=".55" stopColor="#fff"/><stop offset="1" stopColor="#eff5ff"/></linearGradient>
        <linearGradient id="graph" x1=".5" x2=".5" y1="0" y2="1"><stop stopColor="#5386ff" stopOpacity=".36"/><stop offset="1" stopColor="#6695ff" stopOpacity="0"/></linearGradient>
        <pattern id="paper" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M13 0H0V13" stroke="#aec7ff" strokeWidth=".9" /></pattern>
        <filter id="softness" x="-40%" y="-50%" width="180%" height="250%"><feGaussianBlur stdDeviation="10"/></filter>
        <filter id="medium-shadow" x="-40%" y="-40%" width="180%" height="220%"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth=".8" opacity=".26">
        <path d="M10 244 584 53M19 285l565-188M168 322l402-134M21 169 288 324M238 38l340 197M303 7l286 166"/>
        <path d="m69 124 162 94m-2 88 332-111M32 229l120 69M53 115l159-53m181-17 162 93" strokeDasharray="4 5"/>
      </g>
      <g className="guide-lines" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4">
        <path d="M76 130v105M388 26v90M527 106v110M215 210v92" />
      </g>
      <path d="m82 230 304-99 152 85-319 103z" fill="#1653db" filter="url(#softness)" opacity=".26"/>
      <g className="layer-base">
        <Plate top="url(#chassis)" edge="#204ac5" thickness={8} line="#3263ef"/>
        <g transform={project} stroke="#c6d9ff" strokeWidth="1" opacity=".72">
          {Array.from({length:23},(_,i)=><path key={i} d={`M${(i+1)*13} 5v146`}/>)}
          {[26,52,78,104,130].map(y=><path key={y} d={`M4 ${y}h304`}/>)}
        </g>
      </g>
      <g className="layer-grid">
        <g transform="translate(0 14)" filter="url(#medium-shadow)" opacity=".28"><path d="M76 130 388 26 527 107 215 210Z" fill="#1034bc"/></g>
        <Plate top="#e6efff" edge="#97baff" thickness={5} line="#719efa"/>
        <g transform={project}>
          <rect width="312" height="156" fill="url(#paper)" rx="13"/>
          {Array.from({length:12},(_,i)=><rect key={i} x={13+i*24} y="13" width="21" height="130" rx="2" fill="#80a8ff" opacity=".65"/>)}
          <rect x="12.5" y="12" width="285" height="132" stroke="#275df1" strokeDasharray="6 4" />
        </g>
      </g>
      <g className="layer-top">
        <g transform="translate(0 13)" filter="url(#medium-shadow)" opacity=".22"><path d="M76 130 388 26 527 107 215 210Z" fill="#1744ad"/></g>
        <Plate top="url(#face)" edge="#b3caff" thickness={6} line="#86a8f7" />
        <g transform={project}>
          <path d="M0 28H312M80 28V155" stroke="#c7d8ff" strokeWidth="1.2"/>
          {[15,24,33].map(cx=><circle key={cx} cx={cx} cy="15" r="2.6" fill="#5580eb"/>)}
          <rect x="105" y="10" width="126" height="10" rx="5" fill="#e4edff"/>
          <rect x="265" y="12" width="20" height="5" rx="2.5" fill="#94b0eb"/>
          <circle cx="296" cy="14" r="6" fill="#437aff"/>
          <rect x="10" y="40" width="60" height="19" rx="5" fill="#326aff"/>
          {[46,72,94,116].map((y,i)=><g key={y} fill={i ? '#a9bef0' : '#fff'}>
            <rect x="17" y={y} width="7" height="7" rx="2"/><rect x="29" y={y+1} width={i===2?24:32} height="5" rx="2.5"/>
          </g>)}
          <rect x="96" y="41" width="67" height="7.5" rx="3" fill="#6f93e7"/>
          <rect x="254" y="37" width="43" height="15" rx="5" fill="#3568fd"/>
          <rect x="266" y="43" width="20" height="3.5" rx="1.5" fill="#fff"/>
          <rect x="96" y="61" width="118" height="80" rx="7" fill="#f5f9ff" stroke="#c8d7ff" strokeWidth="1.2"/>
          <rect x="107" y="70" width="44" height="6" rx="3" fill="#9ab7f3"/>
          <path d="M106 88H204M106 108H204M106 127H204" stroke="#c3d8ff" strokeDasharray="3 3" />
          <path d="M107 121 124 106l14 5 23-21 15 9 26-22V135H107Z" fill="url(#graph)" />
          <path d="M107 121 124 106l14 5 23-21 15 9 26-22" stroke="#2b65f6" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {[[124,106],[161,90],[202,77]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3" fill="white" stroke="#2c61ec" strokeWidth="2"/>)}
          <rect x="226" y="61" width="70" height="80" rx="7" fill="#e4edff" stroke="#adc5fa" strokeWidth="1.2"/>
          {[21,35,48,30,54].map((h,i)=><rect key={i} x={235+i*11} y={129-h} width="7" height={h} rx="2.5" fill={i%2?'#719cff':'#376df2'}/>)}
          <g className="guide-lines"><Handles /></g>
        </g>
      </g>
      <g className="guide-lines">
        <Marks x={72} y={108} d={101} angle={-18.4} caption="24 px"/>
        <Marks x={469} y={49} d={78} angle={30} caption="16 px"/>
        <path d="M538 151h22v42h-22m14-42v42" stroke="currentColor" strokeWidth="1.2"/>
        <text x="566" y="177" fill="currentColor" fontSize="14" fontWeight="700">8 px</text>
        <path d="M214 212v89" stroke="currentColor" strokeWidth="1.3" strokeDasharray="4 4"/>
        {[[214,212],[214,255],[214,299],[527,153],[527,194],[76,177],[76,218]].map(([x,y]) =>
          <circle key={x+y} cx={x} cy={y} r="3" fill="white" stroke="currentColor" strokeWidth="1.5"/>)}
        <g stroke="currentColor" strokeWidth="1.5" opacity=".8">
          <path d="M42 84h12m-6-6v12M439 265h14m-7-7v14M99 269h10m-5-5v10M557 86h10m-5-5v10"/>
        </g>
      </g>
    </svg>
  </button>
}
