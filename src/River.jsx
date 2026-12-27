import {useLayoutEffect, useRef} from 'react'

const navy='#000028', mint='#86ffde', bank=434
function paint(canvas){
  const c=canvas.getContext('2d')
  c.setTransform(2,0,0,2,0,0)
  let seed=1927
  const random=()=> (seed=seed*16807%2147483647)/2147483647
  const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const disc=(x,y,r,color)=>{
    c.fillStyle=color
    c.beginPath()
    c.arc(x,y,r,0,Math.PI*2)
    c.fill()
  }
  const shape=(d,color)=>{c.fillStyle=color;c.fill(new Path2D(d))}
  const wash=(y,h,...inks)=>{
    const g=c.createLinearGradient(0,y,0,y+h)
    inks.forEach((ink,i)=>g.addColorStop(i/(inks.length-1),ink))
    return g
  }
  rect(0,0,1000,560,navy)
  const sky=c.createRadialGradient(593,368,65,593,368,520)
  sky.addColorStop(0,'#29d9ce')
  sky.addColorStop(.48,'#075282')
  sky.addColorStop(.76,'#06174e')
  sky.addColorStop(1,navy)
  rect(0,0,1000,bank,sky)
  rect(0,0,1000,42,wash(0,42,navy,'#00002800'))
  for(let i=0;i<280;i++)disc(random()*1000,random()*360,random()*.95,'#b3fffd9a')
  disc(589,270,172,wash(98,315,'#adffe5','#30efcd','#00a5c2'))
  for(let i=0;i<24;i++)rect(396,213+i*8,380,.4+i*.14,'#0072904a')
  for(const [x,y,w] of [[255,174,292],[529,249,334],[380,283,162],[683,128,267],[508,143,75],[805,219,211],[188,254,195]]){
    c.save()
    c.translate(x,y)
    c.scale(w/230,w/230)
    shape('M0 0L57 -4Q68 -9 78 -8Q87 -22 104 -18Q119 -33 139 -17L148 -15L162 -8L196 -5L170 -4L230 0Z','#077695aa')
    rect(101,3,108,1.3,'#72fbeabb')
    rect(50,6,102,.75,'#39daca')
    c.restore()
  }
  function windows(x,y,w,h,step,tint){
    for(let j=0;j<h-2;j+=step+1){
      for(let i=0;i<w-step;i+=step){
        if(random()>.46)rect(x+i,y+j,step*.66,step*.48,random()>.94?'#acfff3':tint)
      }
    }
  }
  function blocks(base,height,color,light){
    for(let x=8;x<1000;){
      const w=9+random()*34
      const h=(20+random()*height)*Math.min(1,x/320)
      rect(x,base-h,w,h,color)
      rect(x+2,base-h-4,w*.6,5,color)
      rect(x+4,base-h-15,1,12,color)
      rect(x,base-h,w,.9,light)
      rect(x,base-h,2,h,light)
      windows(x+4,base-h+4,w-4,h-4,3,light)
      x+=w-1
    }
  }
  blocks(bank,149,'#085884','#107da4')
  blocks(bank,105,'#052e61','#0c7294')

  // Shanghai World Financial Center
  shape('M740 422L758 147L824 147L836 422Z','#033561')
  shape('M740 422L758 147L775 147L771 422Z','#061744')
  shape('M824 147L805 255L810 420L836 420Z','#068eab')
  shape('M772 159L815 159L808 186L778 186Z',sky)
  shape('M765 155H818L809 186L814 159H772L778 186Z',mint)
  rect(758,147,66,3,mint)
  for(let i=0;i<58;i++)rect(777,192+i*3.8,32-i*.08,1,'#28b9ca')
  shape('M740 422L758 148L760 148L745 422Z','#49efdc')
  // The twisting facade of Shanghai Tower
  const tower='M613 419Q678 268 666 54Q687 36 720 50Q752 288 715 419Z'
  c.save()
  c.clip(new Path2D(tower))
  rect(600,30,174,394,wash(45,350,'#0289a2','#0c567f','#021640'))
  shape('M655 44Q689 183 648 430H600V44Z','#00133c')
  shape('M668 53Q690 162 653 436H615Z','#003563')
  shape('M720 45Q735 202 680 425L736 425L745 110Z','#001038')
  for(let i=0;i<85;i++){
    const t=i/85, y=59+i*4.25
    const left=666+17*t-70*t*t, mid=722+12*t-55*t*t
    rect(left,y,mid-left,1.1,'#3ed6cc90')
    rect(mid,y,38,1,'#08759c')
    if(i%10===0)rect(left,y,110,2,'#011341')
    rect(left+2,y,5,1.6,mint)
    rect(mid,y,1.8,3.6,'#69ffdc')
    rect(left+random()*(mid-left),y,random()*13,1.2,'#75ffdd')
  }
  c.restore()
  shape('M666 54Q687 34 720 50Q695 43 666 58Z',mint)
  disc(698,41,1.5,mint)
  // Jin Mao Tower
  rect(586,135,2,68,mint)
  for(let i=0;i<12;i++){
    const w=6+i*3.65,y=157+7*i+i*i*1.3
    rect(587-w,y,w*2,425-y,'#011840')
    rect(587-w,y,w*.55,425-y,'#066c8a')
    rect(587-w,y,w*2,1.6,'#56f9db')
    rect(584,y,6,425-y,'#1296ab')
    windows(589,y+3,w-2,6+i*2,3,'#1988aa')
  }
  // Oriental Pearl Tower
  c.save()
  c.translate(431,0)
  rect(-1,69,2,100,mint)
  rect(-2.5,100,5,69,'#009999')
  disc(0,69,2,'#e8fffe')
  for(let y=106;y<154;y+=7)rect(-2.5,y,5,2.6,navy)
  rect(-5,146,10,191,'#033566')
  for(const x of [-10,0,10]){
    rect(x-3,214,7,193,'#00113a')
    rect(x-3,219,2,184,'#00a9b0')
    shape('M'+x+' 320l'+(x*5-5)+' 102h12Z','#00204c')
  }
  function pearl(y,r){
    disc(0,y,r,navy)
    disc(0,y,r-1,wash(y-r,r*2,'#2deac9','#065188','#021540'))
    for(let j=-.8;j<.95;j+=.16){
      const chord=Math.sqrt(1-j*j)*r
      rect(-chord,y+r*j,2*chord,1.7,navy)
      for(let i=0;i<chord*2-3;i+=4){
        rect(-chord+i,y+r*j,2,1.6,random()>.42?mint:'#118b9b')
      }
    }
    rect(-r-2,y-3,2*r+4,6,navy)
    rect(-r-2,y-1,2*r+4,1,mint)
  }
  pearl(152,9)
  pearl(208,29)
  pearl(345,44)
  c.restore()
  for(const [x,y,w] of [[310,283,52],[350,326,38],[486,296,44],[822,280,47],[877,245,53],[936,306,47],[968,210,65]]){
    rect(x,y,w,bank-y,navy)
    rect(x+3,y-8,w-8,8,'#043e6c')
    rect(x,y,w,2,'#06cfcb')
    rect(x,y,3,bank-y,'#087ca1')
    windows(x+6,y+5,w-5,bank-y,4,'#09779b')
  }
  blocks(bank,56,'#00143c','#1382a3')
  blocks(bank,20,navy,'#15658d')
  rect(0,bank-9,1000,10,navy)
  for(let i=0;i<450;i++)rect(random()*1000,bank-random()*7-2,1+random()*5,1.6,random()>.6?mint:'#0996bb')

  rect(0,bank,1000,136,wash(bank,126,'#00587c','#031947',navy))
  for(let y=0;y<126;y++){
    const shift=(random()-.5)*(6+y*.46)
    c.globalAlpha=.82-y*.0055
    c.drawImage(canvas,0,(bank-y*2.5-1)*2,2000,2,shift,bank+y,1000,1)
  }
  c.globalAlpha=1
  for(let i=0;i<2100;i++){
    const x=random()*1000,y=random()**2*125
    const light=Math.sin(x*.077)+Math.sin(x*.035)>1.12
    rect(x,bank+y,1+random()*(y*.42+6),random()*1.65,light?'#31f8da8a':random()>.3?'#040d33a0':'#029abc87')
  }
}

export default function River(){
  const art=useRef(null)
  useLayoutEffect(()=>paint(art.current),[])
  return <div className="river" aria-hidden="true">
    <canvas width="2000" height="1120" ref={art}/>
    <svg viewBox="0 0 1000 560">
      <path className="reflections" d="M267 452h126m214 9h114m-260 57h161m87-41h197M510 445h161M784 539h103"/>
      <path className="reflections" d="M217 487h123m245 9h207m-59-52h196M308 535h165m57-83h88M880 492h77"/>
      <g className="ferry">
        <path fill="#16c6d4" d="M340 483h189l56 2-176 2-88-2 50-1zM357 490h72l44 1-138 1zm58 7h65l-34 1z"/>
        <path fill="#000027" d="M343 465h133l-12 17H367zM367 446h71l20 20h-98zM388 436h25l10 11h-41zM401 421h2v16h-2z"/>
        <path stroke="#65fff0" strokeWidth="2" d="M343 465h133m-112-18h80m-58-10h29"/>
        <path stroke="#aeffe8" strokeWidth="7" strokeDasharray="5 3" d="M371 455h74"/>
        <path stroke="#00abbc" strokeWidth="3" strokeDasharray="12 3" d="M388 441h24M355 471h109"/>
        <circle cx="402" cy="421" r="1.8" fill="white"/>
      </g>
    </svg>
  </div>
}
