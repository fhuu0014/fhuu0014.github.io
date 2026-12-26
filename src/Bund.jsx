const repeat = (n, render) => Array.from({length:n}, (_,i)=>render(i))

function Buildings({depth, count, color}) {
  return <g fill={color}>
    {repeat(count,i=>{
      const a = Math.sin(67*i+41*depth)
      const b = Math.cos(i*5.9+depth)
      const x = i*1024/count, w = 1024/count*(1.1+a*.3)
      const h = (54+38*b+28*a+22*depth)*(.27+.73*Math.min(1,x/350))
      return <g key={i} transform={'translate('+x+' '+(398-h)+')'}>
        <path d={'M0 0H'+w+'V'+h+'H0z'}/>
        <path fill="#f0ffff" opacity=".34" d={'M1 1H'+w*.32+'V'+h+'H1z'}/>
        {i%3!==1&&<rect x={w*.15} y="-5" width={w*.48} height="6"/>}
        {i%4===0&&<path stroke={color} d="M8 0v-16m4 16v-8"/>}
        <rect fill={i%3?'url(#lines)':'url(#glass)'} x="2" y="4" width={w-3} height={h-3}/>
      </g>
    })}
  </g>
}

function Pearl(){
  return <g transform="translate(416 0)" stroke="#368991" strokeWidth="1.4">
    <path d="M0 74v94" strokeWidth="2"/>
    <path fill="#76c3c4" d="M-2 107H2L6 208H-6Z"/>
    <path d="M-46 392L-5 292H5L46 392H35L0 318L-35 392Z" fill="#62a9b0"/>
    <path d="M-12 392L-7 183H7L12 392" fill="#7cc6ca"/>
    <path d="M-5 212L-7 371M3 212L5 371" stroke="#eaffff" strokeWidth="3"/>
    {[[156,6],[201,18],[247,9],[269,10],[301,11],[327,30]].map(([y,r])=><g key={y} transform={'translate(0 '+y+')'}>
      <circle r={r} fill="url(#pearl)"/>
      <ellipse rx={r*1.02} ry={r*.21} fill="#39818b"/>
      <path d={'M'+(-r)+' -2h'+(r*2)} stroke="#e3ffff" strokeWidth="1.5"/>
    </g>)}
    <path d="M-7 175H7M-12 179H12M-8 141H8M-6 144H6M-5 130H5"/>
  </g>
}

function Towers(){
  return <>
    <g fill="#60b2b8" stroke="#4196a1" strokeLinejoin="round">
      <path fillRule="evenodd" d="M722 384L739 143L781 139L807 384ZM742 151L748 181L775 179L778 148Z"/>
      <path fill="#b4e6e6" d="M739 143L730 355L767 313L748 181Z"/>
      <path fill="url(#lines)" d="M747 185L777 182L803 355H731Z" stroke="none"/>
      <path d="M781 139L791 150L809 365L788 266Z" fill="#398894"/>
      <path d="M735 151L729 321L766 310L792 158" stroke="#e0ffff" fill="none"/>
    </g>
    <g stroke="#388391">
      <path d="M603 367Q635 211 648 75Q673 61 690 68Q683 185 722 367Z" fill="#8fd4d6"/>
      <path d="M649 78Q680 69 690 68Q682 221 722 367H669Q630 240 649 78" fill="url(#tower)"/>
      <path d="M615 353Q649 235 651 76L678 71Q655 223 708 360" fill="url(#glass)" stroke="#e1ffff"/>
      <path d="M627 283Q672 161 689 70Q648 126 619 321M660 73Q676 271 707 343" stroke="#328495" opacity=".75" fill="none"/>
      {repeat(49,i=>{
        const y=82+i*5.7,d=i/48
        return <path key={i} d={'M'+(647-44*d**1.25)+' '+y+'q26 -8 '+(42+76*d**2)+' -5'} stroke={i%6?'#e3fffc':'#086a79'} strokeWidth={i%6?.8:1.6} fill="none" opacity=".75"/>
      })}
    </g>
    <g transform="translate(587,0)" fill="#60b3bb" stroke="#368c99">
      <path d="M0 167V121M-3 179V148H3V179"/>
      {repeat(12,i=><g key={i} transform={'translate(0 '+(164+i*15)+')'}>
        <rect x={-5-2.4*i} width={10+4.8*i} height="17"/>
        <rect x={-5-2.4*i} width={4+1.6*i} height="16" fill="#bfefed" stroke="none"/>
        <path d={'M'+(-7-2.4*i)+' 3h'+(14+4.8*i)+'m0 4h-'+(14+4.8*i)} strokeWidth="2"/>
      </g>)}
    </g>
  </>
}

function Cat(){
  return <g transform="translate(830 452)">
    <path className="tail" d="M12 -7C58 23 13 48 68 66Q87 73 89 82" stroke="#103f4d" strokeWidth="12" fill="none" strokeLinecap="round"/>
    <path fill="#103f4d" d="M-35 0Q-32 -9 -24 -9Q-31 -40 -19 -74L-27 -79L-24 -81Q-41 -88 -37 -106L-41 -126L-21 -115Q-12 -120 1 -116L18 -130L19 -107Q25 -94 13 -81C34 -57 41 -18 27 0Z"/>
    <path fill="#306879" d="M-35 -109L-38 -120L-28 -115M10 -82Q24 -96 15 -119L13 -104Q15 -90 10 -82M15 -72Q38 -31 23 -11Q36 -30 15 -72"/>
    <path d="M-38 -94l-12 -3m14 6-15 1m17 2-11 4" stroke="#123f49" strokeWidth="1.5"/>
    <path className="scarf" fill="#00b49f" d="M14 -77C46 -79 53 -96 88 -86L75 -82L82 -74C55 -86 40 -65 12 -68Z"/>
    <path d="M-22 -82Q-8 -74 14 -84L20 -74Q-2 -63 -22 -73Z" fill="#00d4b4"/>
    <path d="M-18 -78Q-2 -73 12 -79" stroke="#adffed" strokeWidth="1.4" fill="none"/>
    <path d="M-25 -8Q-24 -37 -16 -49L-19 -9M10 -37Q-11 -35 -12 -12" stroke="#72b6b8" strokeWidth="1.4" fill="none"/>
  </g>
}

export default function Bund(){
  return <svg className="bund" viewBox="0 0 1024 530" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#bcefed"/><stop offset=".7" stopColor="#eefcf9"/></linearGradient>
      <linearGradient id="river" x2=".6" y2="1"><stop stopColor="#53b6bb"/><stop offset=".45" stopColor="#abebe7"/><stop offset="1" stopColor="#298795"/></linearGradient>
      <linearGradient id="tower"><stop stopColor="#aff2f1"/><stop offset=".68" stopColor="#4aa7af"/><stop offset="1" stopColor="#146879"/></linearGradient>
      <radialGradient id="pearl" cx=".28" cy=".28" r=".8"><stop stopColor="#edffff"/><stop offset=".45" stopColor="#79c8ce"/><stop offset="1" stopColor="#2c798c"/></radialGradient>
      <pattern id="lines" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 2H5" stroke="#ecffff" opacity=".56"/></pattern>
      <pattern id="glass" width="5" height="7" patternUnits="userSpaceOnUse"><path d="M2 0V5" stroke="#e7ffff" strokeWidth="2" opacity=".54"/></pattern>
    </defs>
    <path fill="url(#sky)" d="M0 0H1024V400H0Z"/>
    <g className="cloud" fill="white" opacity=".86">
      <path d="M1110 34Q997 32 981 73Q958 68 939 86Q918 89 910 114Q861 103 848 135Q826 135 803 149L705 158H1110ZM580 179Q549 155 522 164Q508 143 491 150Q463 122 449 141Q417 102 371 127Q361 94 315 85Q280 84 268 116Q224 106 197 151Q139 144 130 178L29 190H695Z"/>
      <path d="M903 176H1013L712 192ZM1082 11L555 108L854 44ZM141 251H797L295 242M910 76L809 85H871M515 202L722 197L617 205Z"/>
    </g>
    <g fill="none" stroke="#54949d" strokeWidth="2.3" className="birds">
      <path d="M480 76q10 0 14 8q5 -11 15 -12M531 45q7 2 9 6q4 -6 10 -7M541 92q6 1 10 5q3 -6 10 -7"/>
    </g>
    <Buildings depth={1} count={54} color="#b5e1df"/>
    <Buildings depth={2} count={32} color="#83c8ca"/>
    <Towers/>
    <Pearl/>
    <Buildings depth={0} count={39} color="#4599a2"/>
    <path fill="#287a86" d="M0 389L1024 385V404H0Z"/>
    <path fill="url(#river)" d="M0 396H1024V530H0Z"/>
    {repeat(138,i=><path key={i} d={'M'+(i*193%1024)+' '+(398+i*67%132)+'h'+(7+i*23%96)} stroke={i%4?'#f2ffff':'#227f89'} strokeWidth={i%3+.5} opacity=".64"/>)}
    <g className="boat" transform="translate(470,418)">
      <path d="M-10 0H76L67 7H1Z" fill="#236775"/>
      <path d="M0 -1V-11H58L70 -1Z" fill="#faffff"/>
      <path d="M0 -5H56M9 -12H48M26 -12v-9" stroke="#388697" strokeWidth="3"/>
      <path d="M8 7H-102L-6 4Z" fill="white"/>
    </g>
    <path d="M80 510L1024 430V530H80" fill="#77b8bc"/>
    <path fill="#286371" d="M105 506L1024 431V444L106 510Z"/>
    <path fill="#0b3c50" d="M0 519L1024 457V530H933L930 483L0 528Z"/>
    <path d="M370 530V501M616 530V479M865 530V461" stroke="#1a5264" strokeWidth="15"/>
    <path d="M0 520L1024 460" stroke="#c2f9f0" strokeWidth="3"/>
    <Cat/>
  </svg>
}
