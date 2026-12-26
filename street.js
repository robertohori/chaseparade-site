// Waterfront tracking shot. One lazy set of plates, in back-to-front order.
const [skyPrepare,skyShot,skyDome]=(()=>{
 const I='#19192f',W='#fff7ce',Y='#ffca53',R='#ff3950',C='#68ffff',round=Math.round;
 let g,p,seed,cache;
 const rnd=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n);
 const color=(v,d)=>typeof v==='string'&&/^#?[0-9a-f]{6}$/i.test(v)?'#'+v.slice(-6):d;
 function mix(a,b,k){return '#'+[1,3,5].map(i=>round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('')}
 function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))}
 function oval(x,y,w,h,c){
  for(let j=-h;j<=h;j++){let r=round(w*Math.sqrt(1-j*j/(h+.25)**2));box(x-r,y+j,r*2+1,1,c)}
 }
 function line(x,y,u,v,c,w=1){
  let n=Math.max(1,Math.abs(u-x),Math.abs(v-y));
  for(let i=0;i<=n;i++)box(x+(u-x)*i/n,y+(v-y)*i/n,w,w,c)
 }
 function trap(x,y,w,u,v,z,c){
  for(let j=0;j<v-y;j++){let k=j/(v-y);box(x+(u-x)*k,y+j,w+(z-w)*k,1,c)}
 }
 function glow(x,y,r,c){
  let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,a)
 }
 function wash(y,h,...cs){
  let a=g.createLinearGradient(0,y,0,y+h);cs.forEach((c,i)=>a.addColorStop(i/(cs.length-1),c));box(0,y,g.canvas.width,h,a)
 }
 function plate(w,h,fn){
  let a=document.createElement('canvas');a.width=w;a.height=h;g=a.getContext('2d');g.imageSmoothingEnabled=false;fn();return a
 }
 function palette(o){
  const h=o.minute/60,night=h<5.6||h>19.4,br=o.city==='guarulhos',mt=o.city==='montreal',dusk=h>=16.5&&!night,dawn=h<9&&!night,
  [top,mid,low,edge,far,wall,shade,water,leaf]=(
   night?'100f32 302465 97548b feb385 563d75 302958 201e42 272555 124056':
   dusk?'412e81 d75680 ff9939 fff19b b05c75 663e69 392c59 994970 b52c47':
   dawn?'507fc6 f995a2 ffd698 fffbd5 bc849c 70678e 464369 7986ac eb6946':
   br?'1477b5 48c9ec ffe8ac fff6d1 8ba6ae 607998 3e5374 318877 48ae50':
   '226bc4 66cdf9 ffeec4 fffcf0 91b0cd 547ea4 324d75 2387b8 e54026').split(' ').map(c=>'#'+c);
  return {...o,h,night,br,mt,dusk,dawn,top,mid,low,edge,far,wall,shade,water,leaf,
   sx:night?475:dawn?118:dusk?498:144,sy:night?74:round(56+75*Math.min(1,Math.abs(h-12)/6.4)**2)}
 }
 function sky(){
  let {night,top,mid,low,edge,sx:x,sy:y}=p;
  wash(0,206,top,mid,low,edge);
  if(night)for(let i=0;i<155;i++){
   let a=rnd(672),b=24+rnd(120);box(a,b,1,1,i%3?W:'#b6e9ff88');
   if(i%17===0){box(a-2,b,5,1,W);box(a,b-2,1,5,W);glow(a,b,7,'#96deff66')}
  }
  let r=night?18:p.dawn||p.dusk?31:20;
  glow(x,y,r*5,night?'#78baff66':'#ffde67c9');glow(x,y,r*2,night?'#aaeaff70':'#fff084bb');
  oval(x,y,r,r,night?'#d4f8ff':'#fffed5');
  if(night)for(let [a,b,s] of [[-7,-8,5],[-12,0,2],[9,6,4],[4,12,2]])oval(x+a,y+b,s,s,'#b0dfee');
  else if(r>20)for(let j=0;j<30;j++){
   let w=round(Math.sqrt(r*r-j*j));box(x-w,y+j,w*2+1,1,mix('#fffbc1','#ffad36',j/30))
  }
 }
 function clouds(){
  let {night,dusk,dawn,mid,edge,top}=p;
  for(let [x,y,s] of [[74,93,22],[262,66,11],[397,112,15],[615,81,25],[730,135,19],[181,145,13],[542,154,9],[354,42,5]]){
   let c=night?'#352b60':dusk?'#96477c':dawn?'#e8899d':'#d2ecfa',light=night?'#66467e':dusk?'#ffac62':edge;
   for(let j=0;j<10;j++){let a=x-3*s+rnd(6*s),b=y+rnd(12),w=6+rnd(3*s);box(a,b,w,1+rnd(3),light)}
   for(let j=-4;j<=4;j++){
    let r=Math.max(3,round(s*(1-Math.abs(j)*.18))+rnd(7)),a=x+j*s*.67,b=y-r*.45;
    oval(a,b,r,round(r*.8),light);oval(a-2,b+3,r,round(r*.7),c)
   }
   for(let j=0;j<13;j++)box(x-3*s+rnd(4*s),y-3+rnd(9),s+rnd(2*s),1+rnd(4),j%3?c:mix(c,mid,.5))
  }
 }
 function tower(x,y,w,c){
  const {edge,night,shade}=p,lit=mix(c,edge,night?.13:.4);
  box(x,y,w,208-y,c);box(x,y,w*.32,208-y,lit);box(x,y,w,1,edge);
  box(x+3,y-3,w*.5,3,c);
  if(rnd(3)===0){box(x+4,y-11,1,12,c);box(x+4,y-11,1,1,R)}
  let step=3+rnd(3),pane=mix(c,shade,.55);
  for(let a=2;a<w-2;a+=step)for(let b=y+3;b<203;b+=4)if(rnd(5))box(x+a,b,step-2,2,night&&rnd(3)===0?[Y,W,'#9adfff'][rnd(3)]:pane);
 }
 function skyline(){
  let {br,mt,night,edge,low,far,wall,shade}=p;
  for(let x=0;x<800;x+=9)box(x,br?125+rnd(65):152+rnd(38),9+rnd(10),85,mix(far,low,.26));
  if(mt)for(let x=0;x<320;x+=2){
   let y=185-68*Math.sin(x/320*Math.PI)**2-rnd(6);box(x,y,2,207-y,far);box(x,y+13+rnd(4),2,80,mix(wall,far,.5))
  }
  for(let x=0;x<800;){let w=10+rnd(14);tower(x,br?121+rnd(72):169+rnd(28),w,far);x+=w+rnd(6)}
  if(mt){
   box(157,88,3,33,shade);box(147,98,23,3,shade);box(158,89,1,29,W);box(148,99,21,1,W)
   for(let x=220;x<388;x+=23)tower(x,119+rnd(53),18+rnd(10),wall);
   // Twin square belfries and rose window
   box(220,171,66,35,shade);trap(252,152,2,222,174,62,shade);
   for(let x of [218,273]){
    box(x,142,15,64,shade);box(x,142,4,63,wall);
    for(let a of [0,6,12])trap(x+a+1,131,1,x+a,144,3,shade);
    for(let j=0;j<2;j++)box(x+4+j*5,148,3,12,edge);
    box(x-1,163,17,2,far)
   }
   oval(253,174,7,7,wall);oval(253,174,5,5,edge);
   // Stadium funicular and sloping mast
   trap(416,85,11,452,192,28,shade);trap(416,85,5,452,192,10,far);
   for(let x=353;x<445;x+=13)line(418,91,x,178,edge);
   oval(407,193,67,17,wall);oval(404,189,62,13,edge);oval(403,187,45,7,far);
   for(let a=350;a<463;a+=7)line(a,189,a-4,201,wall,2)
  }else if(br){
   for(let x=5;x<800;x+=24)tower(x,148+rnd(47),16+rnd(10),wall);
   for(let i=0;i<5;i++)tower(198+4*i,137-i*13,43-8*i,i%2?wall:shade);
   box(219,55,2,32,shade);box(221,57,13,8,'#1f9955');box(225,60,5,2,Y);
   oval(531,166,24,27,'#307d77');box(530,128,2,18,shade);
   box(493,177,76,30,shade);trap(531,153,1,503,180,56,wall);
   for(let x of [493,552]){
    box(x,149,17,58,shade);trap(x+8,102,1,x-2,153,21,shade);trap(x+8,104,1,x,152,7,far);
    for(let a of [3,9])box(x+a,157,4,13,edge)
   }
   oval(531,177,7,7,edge);oval(531,177,5,5,shade)
  }else{
   for(let [x,y,w] of [[35,148,20],[80,135,24],[142,158,25],[200,142,22],[307,126,24],[339,109,26],[366,142,19],[392,87,29],[426,121,22],[466,149,24],[537,164,20],[580,145,31]])tower(x,y,w,wall);
   for(let [x,y,w] of [[316,153,21],[353,128,28],[414,145,23],[452,118,20],[501,162,23]])tower(x,y,w,shade);
   // CN Tower
   let x=266;
   box(x,36,2,69,shade);box(x,36,1,54,edge);
   for(let j=37;j<72;j+=8)box(x,j,2,4,R);
   box(x-1,71,4,39,shade);box(x-3,77,8,4,shade);
   trap(x-3,102,8,x-10,203,22,shade);trap(x-3,106,3,x-9,203,7,edge);
   trap(x-17,96,36,x-5,109,12,shade);oval(x+1,94,17,5,shade);
   box(x-16,93,35,2,night?C:edge);box(x-13,98,29,2,night?R:far);box(x,35,2,2,R);
   oval(193,203,60,32,wall);oval(190,201,57,29,edge);oval(206,202,42,28,far);oval(208,200,35,24,edge);
   box(132,193,120,15,shade);for(let j=138;j<250;j+=6)box(j,195,4,4,edge)
  }
  box(0,202,800,6,shade)
 }
 function shore(){
  let {mt,br,night,water,wall,shade,edge,low}=p;
  wash(205,61,mix(water,low,.4),water,mix(water,shade,.65));
  for(let j=0;j<400;j++){
   let x=rnd(800),y=206+rnd(37);box(x,y,2+rnd(18),1,j%3?water:night?wall:low)
  }
  for(let a=0;a<800;a+=65){
   if(a>150&&a<570)continue;
   for(let j=0;j<21;j++)oval(a+rnd(58),211-rnd(5),9,4,shade)
  }
  if(mt){
   let x=575,y=173;
   oval(x,y,38,38,wall);oval(x,y,36,36,mix(wall,edge,.32));
   for(let j=-30;j<=30;j+=10){
    let r=round(Math.sqrt(36**2-j*j));
    line(x-r,y+j,x+r,y+j,shade);line(x+j,y-r,x+j,y+r,shade);line(x+j,y-r,x+r,y-j,shade);line(x-r,y-j,x+j,y+r,shade)
   }
   for(let a=0;a<370;a+=92){
    for(let i=0;i<4;i++){
     let u=a+i*23,h=183-Math.abs(i-2)*13,b=183-Math.abs(i-1)*13;
     line(u,h,u+23,b,shade,3);line(u,h,u+23,193,shade,2);line(u,193,u+23,b,shade);box(u,h,2,194-h,shade)
    }
    box(a,149,5,68,shade);box(a,148,5,2,edge)
   }
   box(0,192,371,6,shade);box(0,192,371,1,edge)
  }else if(br){
   for(let j=-12;j<=12;j++){
    line(360,77+Math.abs(j)*4,360+j*11,193,night?[C,R,Y][Math.abs(j)%3]:edge);
    line(361,88+Math.abs(j)*5,360+j*9,206,low)
   }
   for(let d of [-1,1]){
    line(356+4*d,74,356-39*d,212,shade,9);line(356+4*d,74,356-39*d,212,p.far,3)
   }
   box(222,192,278,5,shade);box(231,205,259,5,shade);
   for(let a=0;a<800;a+=6)oval(a,226,9,4+rnd(11),shade);
   box(0,226,800,41,shade)
   for(let j=0;j<260;j++){
    let x=rnd(800),y=220+rnd(24);
    box(x,y,3+rnd(13),2,night?'#16394b':j%2?'#256455':'#328263')
   }
  }else{
   for(let a of [105,367,539]){
    trap(a,208,1,a-9,222,9,edge);trap(a+2,211,1,a+2,222,6,edge);box(a-10,223,20,2,shade)
   }
  }

 }
 function tree(x,y,palm=false,scale=1){
  g.save();g.translate(x,y);g.scale(scale,scale);
  let c=p.br?'#198356':p.mt?'#359461':p.leaf,b=p.night?'#20354c':mix(c,I,.4),a=p.night?'#326066':mix(c,Y,.55);
  line(-4,0,1,-67,I,7);line(-3,0,2,-65,'#865048',2);
  if(palm){
   for(let d of [-1,1])for(let j=0;j<5;j++){
    for(let i=0;i<32;i++){
     let u=d*i*(1.35-j*.27),v=-66-(j*8+6)*Math.sin(i/13)+i*i*(.023-j*.006);
     box(u,v,3,4+i%5,b);box(u,v,3,3,j%2?c:a)
    }
   }
  }else{
   for(let d of [-1,1])line(0,-26,24*d,-51,I,4);
   for(let j=0;j<23;j++){
    let u=rnd(52)-23,v=-50-rnd(39)+Math.abs(u)*.4;
    oval(u,v,14,13,I);oval(u,v-2,14,12,b);oval(u-2,v-6,12,9,p.night?b:c);
    for(let i=0;i<8;i++)box(u-11+rnd(17),v-15+rnd(9),3+rnd(5),3,a)
   }
  }
  g.restore()
 }
 function shop(x,j){
  let {night,mt,br,crime}=p,y=172+rnd(26),w=96,a=[R,'#1ac7ad','#ec8b29','#ac5bc2'][j%4],
  c=mix([ '#cb6553','#e4b57b','#689995','#ad6564'][j%4],I,night?.64:.12),
  l=night?Y:'#92cdea',name=(mt?['CAFÉ','VÉLO','PAIN','FLEURS']:['COFFEE','BOOKS','PIZZA','FLORIST'])[j%4];
  box(x,y,w,267-y,I);box(x+3,y+3,w-6,261-y,c);
  if(mt)trap(x+10,y-17,76,x,y,96,p.shade);
  box(x-2,y,w+4,5,I);box(x,y+1,w,2,p.far);
  for(let i=0;i<4;i++){
   let u=x+9+i*21;box(u,y+9,14,20,I);box(u+2,y+11,10,15,night&&rnd(2)?Y:p.shade);box(u+6,y+11,2,16,I);box(u-2,y+28,18,2,p.edge)
  }
  box(x+5,229,86,36,I);
  for(let i=0;i<4;i++){
   let u=x+8+i*21;box(u,232,18,i===3?30:24,crime>60&&i<2?p.shade:l);
   box(u,236,18,2,I);box(u+3,239,3,11,'#ffffff55');box(u+9,251,7,5,a)
  }
  box(x+2,208,92,17,I);g.textAlign='center';g.font='bold 12px monospace';g.fillStyle=night?C:W;g.fillText(name,x+48,221);
  for(let i=0;i<12;i++)box(x+i*8,225,8,8,i%2?W:a);
  if(night)glow(x+45,228,50,a+'44');
  if(crime>60)for(let i=0;i<7;i++)line(x+5+i*5,253,x+12+i*5,239+rnd(11),i%2?R:C,2);
  if(crime<30){
   for(let i=0;i<12;i++)trap(x+8*i,189+round(10*Math.sin(i*.28)),8,x+8*i+4,198+round(10*Math.sin(i*.28)),1,[C,R,Y][i%3]);
   for(let i=0;i<19;i++)box(x+8+rnd(58),255+rnd(4),4,3,[R,Y,W][i%3])
  }
 }
 // By the river in São Paulo: a coconut water kiosk and a bus stop, not a shop.
 function kiosk(x,j){
  let {night,crime}=p,a=j?'#ec8b29':'#1ac7ad',c=mix(j?'#e4b57b':'#cb6553',I,night?.55:.05),l=night?Y:'#92cdea',shut=crime>60;
  box(x+3,221,62,46,I);box(x+5,223,58,42,c);box(x+5,223,58,2,mix(c,W,.4));
  box(x+8,226,52,19,I);box(x+10,228,48,15,shut?p.shade:mix(l,I,night?.05:.3));
  if(shut)for(let i=0;i<5;i++)box(x+10,229+i*3,48,1,I);
  else{
   box(x+41,231,6,5,'#e59962');box(x+40,229,8,3,W);box(x+39,236,10,7,a);
   for(let i=0;i<3;i++){oval(x+17+i*8,239,4,4,I);oval(x+17+i*8,239,3,3,'#3c9b4e');box(x+16+i*8,237,2,1,'#a5dc7c')}
   box(x+18,231,1,5,R);box(x+34,232,1,4,W)
  }
  box(x+2,244,64,4,I);box(x+3,244,62,2,p.edge);
  for(let i=0;i<8;i++)box(x+9+i*7,250,1,13,mix(c,I,.35));
  box(x-3,205,74,13,I);box(x-1,207,70,9,mix(a,I,.72));
  g.textAlign='center';g.font='bold 9px monospace';g.fillStyle=night?C:W;g.fillText(j?'CALDO DE CANA':'ÁGUA DE COCO',x+34,215);
  for(let i=0;i<9;i++){box(x-2+i*8,218,8,6,i%2?W:a);box(x-1+i*8,224,6,1,i%2?p.edge:mix(a,I,.3))}
  box(x-2,217,72,1,I);
  if(night)glow(x+34,232,40,'#ffbe4f55');
  let u=x+92;
  box(u,226,2,41,I);trap(u-1,215,4,u-21,227,44,I);trap(u,217,2,u-18,226,38,a);trap(u,217,2,u-5,226,12,W);
  box(u-11,250,24,3,I);box(u-10,250,22,1,p.edge);
  for(let d of [-15,14]){box(u+d,257,7,3,I);box(u+d+3,259,2,8,I)}
  if(shut)for(let i=0;i<5;i++)line(x+9+i*6,262,x+14+i*6,251+rnd(7),i%2?R:C,2);
  if(crime<30)for(let i=0;i<9;i++)trap(x-2+8*i,199+round(5*Math.sin(i*.4)),7,x+1+8*i,206+round(5*Math.sin(i*.4)),1,[C,R,Y][i%3])
 }
 function busstop(x){
  let n=p.night;
  box(x-2,214,96,6,I);box(x,215,92,2,'#1ac7ad');
  for(let a of [2,86])box(x+a,219,4,48,I);
  box(x+6,222,80,30,n?'#3b5b8866':'#c9ecff55');for(let a of [32,59])box(x+a,222,2,30,I);
  box(x+9,225,20,24,I);box(x+11,227,16,20,n?Y:W);box(x+13,230,12,6,R);box(x+13,239,9,1,I);box(x+13,242,11,1,I);
  box(x+36,255,46,3,I);box(x+36,255,46,1,p.edge);for(let a of [40,76])box(x+a,257,2,10,I);
  box(x+104,206,3,61,I);box(x+97,203,17,15,I);box(x+99,205,13,11,'#1b67c9');box(x+101,207,9,5,W);box(x+102,213,2,2,W);box(x+107,213,2,2,W);
  if(n)glow(x+19,236,26,'#ffd57377')
 }
 function street(){
  let {br,mt,night}=p;
  for(let x=0;x<1920;x+=24){box(x,245,3,22,I);box(x,245,1,18,p.far)}
  box(0,245,1920,3,I);box(0,252,1920,2,I);
  if(!br&&!mt){
   let x=1144;line(x+47,222,x+81,198,I,2);box(x-90,198,380,1,I);
   box(x,222,148,43,I);box(x+2,224,144,36,R);box(x+4,227,140,22,W);
   for(let a=0;a<10;a++)box(x+5+a*14,229,12,15,night?Y:p.shade);
   for(let a of [15,118])box(x+a,229,14,31,I)
  }
  if(br){kiosk(48,0);busstop(716);kiosk(1468,1)}
  else for(let [x,j] of [[40,0],[705,1],[801,2],[1450,3],[1546,0]])shop(x,j);
  for(let x of br?[14,192,330,470,640,880,985,1090,1240,1354,1440,1640,1760,1872]:[159,562,930,1090,1354,1701,1872])tree(x,267,br,.78+rnd(30)/100);
  for(let x=202;x<1920;x+=384){
   box(x,188,4,82,I);box(x-2,258,8,12,I);box(x,187,22,3,I);box(x+14,190,12,5,I);box(x+16,192,8,2,W);
   if(night){glow(x+20,194,34,'#ffbe4f99');trap(x+15,195,10,x-10,268,60,'#ffd57316')}
   if(mt){
    for(let a of [18,37]){oval(x+a,263,7,7,I);oval(x+a,263,5,5,p.wall)}
    line(x+18,263,x+31,252,Y,2);line(x+31,252,x+37,263,Y,2);line(x+18,263,x+36,263,Y)
   }
   if(p.crime<30)for(let i=0;i<3;i++){line(x,249,x-15+i*9,227+i*3,W);oval(x-15+i*9,227+i*3,5,6,[R,Y,C][i])}
  }
 }
 function road(){
  box(0,265,672,113,I);box(0,266,672,11,p.night?'#56516b':'#d49e89');box(0,277,672,3,p.edge);
  wash(282,83,p.night?'#222036':'#49465c',p.night?'#101125':'#29293d');
  for(let j=0;j<450;j++)box(rnd(672),285+rnd(69),2+rnd(8),1,'#ffffff0d');
  box(0,341,672,2,Y);box(0,346,672,2,Y)
 }
 function wheel(x,y,r,t,bike){
  oval(x,y,r,r,I);oval(x,y,r-3,r-3,'#b2c7d6');oval(x,y,r-4,r-4,'#364059');
  for(let i=0;i<5;i++){let a=i*1.257+t*19;line(x,y,x+(r-5)*Math.cos(a),y+(r-5)*Math.sin(a),bike?'#b2c7d6':W,bike?1:2)}
  oval(x,y,2,2,I);box(x,y,1,1,W)
 }
 function vehicle(t,v,look){
  let k=v.two||v.kind,cop=v.police||k==='police',sport=k==='sport',truck=['pickup','van','truck'].includes(k),
  bike=k==='bike'||k==='bicycle',two=bike||k==='moto'||k==='motorbike',
  c=color(v.paint,cop?'#24335c':'#e04439'),b=mix(c,I,.53),a=mix(c,W,.53),glass='#244261',blink=Math.floor(t*6)%2;
  oval(0,0,two?36:53,4,'#080816aa');
  if(two){
   let w=17;
   for(let x of [-w,w])wheel(x,-10,10,t,bike);
   line(-w,-10,-9,-22,c,3);line(-w,-10,1,-9,a,2);line(-9,-22,1,-9,c,3);line(1,-9,12,-24,c,2);line(12,-24,w,-10,W,2);line(-9,-22,12,-24,c,2);
   if(!bike){
    trap(-w-8,-26,15,-w,-16,w+12,I);trap(-w-6,-24,13,-w,-18,w+5,c);
    trap(-12,-18,29,-6,-6,17,I);box(-6,-16,16,7,b);box(-4,-14,14,3,a);
    trap(7,-28,13,0,-17,w+7,I);trap(8,-26,10,2,-19,w+2,c);box(15,-24,6,3,W);box(-w-5,-24,5,2,R)
   }
   let f=bike?Math.sin(t*10)*5:0,shirt=color(look?.shirt,cop?'#3060a4':c);
   line(-10,-23,1,-18+f,I,6);line(1,-18+f,-4,-9+f,I,5);box(-5,-8+f,8,3,W);
   line(-12,-27,-4,-37,I,10);line(-10,-27,-3,-35,shirt,7);
   line(-2,-34,6,-26,I,5);line(6,-26,14,-27,I,4);line(0,-33,6,-27,a,2);
   oval(3,-41,7,7,I);box(2,-42,7,7,color(look?.skin,'#ee995e'));oval(2,-44,6,4,cop?'#304a99':c);box(3,-44,8,3,glass);box(0,-47,5,1,W);
   return
  }
  let roof=truck?-45:sport?-31:-36,left=k==='van'?-45:truck?-15:sport?-15:-22,right=truck?16:11;
  g.save();g.translate(0,round(Math.sin(14*t)*.65));
  trap(left,roof,right-left,left===-45?-46:truck?-17:-36,-18,truck?(left===-45?74:45):66,I);
  trap(left+1,roof+2,right-left-2,left===-45?-44:truck?-15:-32,-18,truck?(left===-45?70:41):60,c);
  box(left+1,roof+2,right-left-2,2,a);
  trap(-3,roof+5,13,-3,-19,28,glass);trap(4,roof+5,5,15,-19,7,'#79c6df');
  if(k==='van'){box(-42,-39,32,15,b);box(-40,-37,28,11,glass);box(-28,-39,2,15,I)}
  if(k==='pickup'){box(-45,-27,30,3,I);box(-44,-26,28,1,a)}
  if(!truck)trap(left+2,roof+5,-left-8,-29,-19,23,glass);
  box(-6,roof+4,3,-roof-22,I);box(1,truck?-35:-26,6,truck?14:6,I);box(3,truck?-34:-26,4,4,color(look?.skin,'#ee9f6a'));
  let h=truck?-25:sport?-19:-22;
  box(-47,h+3,94,-h-6,I);box(-43,h,78,5,I);box(-45,h+4,90,-h-9,b);box(-43,h+2,80,5,c);
  box(-45,h+5,90,6,c);box(-43,h+2,78,2,a);box(34,h+4,10,2,a);
  box(-48,-10,95,4,I);box(-47,-9,92,1,a);
  for(let x of [-30,29])oval(x,-10,11,10,I);
  if(cop){
   box(-18,h+2,35,-h-9,'#e9eef5');box(-18,h+5,35,3,'#3662b5');
   trap(-5,-16,9,-2,-9,3,'#c27221');box(-4,-16,7,4,Y);box(-2,-15,3,2,W);
   box(-12,roof-5,20,5,I);box(-11,roof-4,8,3,blink?R:W);box(-1,roof-4,8,3,blink?W:'#328aff');
   glow(blink?-8:4,roof-4,16,blink?'#ff1635b0':'#329bffce')
  }else{
   box(-17,h+5,34,2,a);box(-4,h+4,1,-h-13,b);box(-2,h+4,5,1,I);
   if(sport){box(-46,h-5,16,3,I);box(-39,h-2,4,4,I);trap(-17,-14,10,-12,-9,7,I)}
  }
  box(15,h,7,4,I);box(16,h,5,1,a);box(-46,h+5,7,4,R);box(-46,h+5,5,1,W);box(37,h+6,9,4,W);box(41,h+10,5,2,Y);
  g.restore();
  for(let x of [-30,29])wheel(x,-9,9,t,false)
 }
 function prepare(o){
  let key=[o.city,Math.floor(o.minute/5),o.weather,o.crime>60,o.crime<30].join('/');
  if(cache?.key!==key){p=palette(o);cache={key,index:0}}
  let jobs=[['sky',672,206,sky],['cloud',810,192,clouds],['city',800,212,skyline],['water',800,196,shore,70],['street',1920,147,street,130],['road',672,113,road,265],['wet',800,73,()=>{  for(let j=0;j<95;j++){
   let a=rnd(800);box(a,2+rnd(67),4+rnd(37),1,[ '#81cfff52','#ffe69e55','#da71ae44'][j%3])
  }
}],['weather',672,378,()=>{
   if(!['snow','rain'].includes(o.weather))return;
   for(let j=0;j<175;j++){
    let u=rnd(672),b=rnd(378);
    if(o.weather==='rain')line(u,b,u-3,b+7,'#b9ddff66');else box(u,b,1+j%3,1+j%3,'#ffffffcb')
   }
  }]];
  if(cache.index<jobs.length){
   let [name,w,h,fn,dy=0]=jobs[cache.index++];seed=3456+cache.index;cache[name]=plate(w,h,()=>{g.translate(0,-dy);fn()})
  }
  return cache.index===jobs.length
 }
 function shot(t,ctx,o){
  while(!prepare(o)){}
  g=ctx;g.save();g.imageSmoothingEnabled=false;seed=527;
  let speed=Math.abs(o.speed??11),s=t*speed,n=p.night,rain=o.weather==='rain',fog=o.weather==='fog',snow=o.weather==='snow',wet=o.wet||rain,
  x=round(o.frontX),y=317;
  function strip(pic,d,y=0){let a=round(d)%pic.width;g.drawImage(pic,-a,y);if(a+672>pic.width)g.drawImage(pic,pic.width-a,y)}
  g.drawImage(cache.sky,0,0);strip(cache.cloud,t*3);
  if(p.br){
   let a=round(595-t*47),b=round(42+t*6);
   trap(a+3,b,46,a-2,b+5,45,W);box(a,b+4,43,2,p.shade);trap(a+42,b-10,5,a+34,b+1,12,R);line(a+19,b,a+32,b-8,p.wall,3);box(a+14,b+6,8,3,p.shade);
   for(let i=4;i<35;i+=4)box(a+i,b+1,2,1,I)
  }else for(let j=0;j<5;j++){
   let a=round(326+t*12+j*12),b=round(62+Math.sin(j)*8+t),h=round(Math.sin(6*t+j)*3);
   line(a,b,a+4,b+h,I);line(a,b,a-4,b+h,I)
  }
  strip(cache.city,Math.sin(t*.08)*40);
  if(o.crime>60)for(let a of [88,412])for(let j=0;j<12;j++){
   let h=(j*7+t*12)%84;
   oval(a-Math.sin(t*.08)*40+h*.24+Math.sin(h/9)*4,174-h,6+round(h/8),8,'#281f3b55')
  }
  strip(cache.water,Math.sin(t*.08)*50,70);
  if(!p.br)for(let j=0;j<45;j++)box(p.sx+rnd(64)-32+Math.sin(t*4+j)*5,206+rnd(36),rnd(20)+2,1,'#fffaba99');
  if(fog||rain||snow)box(0,0,672,268,fog?'#c9dee9b8':rain?'#19294e75':'#deedff66');
  g.drawImage(cache.road,0,265);strip(cache.street,s*14,130);
  for(let j=0;j<5;j++){
   let u=round(900-((s*14+j*225+t*(j%2?16:-15))%1125)),f=round(Math.sin(t*9+j)*3);
   for(let d of [-1,1])line(u,260,u+d*f,269,I,3);
   box(u-3,251,8,12,I);box(u-2,252,6,8,[R,Y,p.wall][j%3]);box(u-2,245,6,7,'#e59962');box(u-3,244,7,3,I)
  }
  for(let a=-(round(s*19)%119);a<672;a+=119)box(a,294,61,3,W);
  if(wet)strip(cache.wet,s*18,282);
  if(n||rain||fog){
   trap(x+41,y-15,4,x+37,y+1,123,'#fff3aa38');glow(x+45,y-13,22,'#fff9a188');glow(x-45,y-12,19,'#ff294979');
   if(wet)for(let j=0;j<36;j++)box(x+(j%2?44:-53)+rnd(17)-9,321+rnd(25),rnd(26),2,j%2?'#fff4b06a':'#ff344a99')
  }
  let v=o.vehicle||{};
  if(!['bike','bicycle'].includes(v.two||v.kind))for(let j=0;j<4;j++){let q=(j*9+t*65)%36;oval(x-46-q,y-7-q*.18,2+round(q/7),3,'#eeeaff45')}
  let id=[v.kind,v.two,v.paint,v.police,o.look?.shirt,o.look?.skin].join('/');
  if(id!==cache.id){cache.id=id;cache.frames=[]}
  let phase=Math.floor(t*24)%24;
  if(!cache.frames[phase]){
   cache.frames[phase]=plate(210,65,()=>{g.translate(155,57);vehicle(phase/24,v,o.look)});
   g=ctx
  }
  g.drawImage(cache.frames[phase],x-155,y-57);
  if(fog)wash(117,211,'#caddf000','#d4e2ee77','#d4e2ee18');
  if(rain||snow){
   let u=-round(t*(rain?114:38))%672,b=round(t*(rain?305:46))%378;
   for(let i of [u,u+672])for(let j of [b,b-378]){
    let w=672-Math.abs(i),h=378-Math.abs(j);
    if(w&&h)g.drawImage(cache.weather,Math.max(0,-i),Math.max(0,-j),w,h,Math.max(0,i),Math.max(0,j),w,h)
   }
  }
  let a=round(897-(s*38)%1520);
  if(a<721&&a>-50){for(let i=0;i<4;i++)box(a-i*3,0,13,378,'#10132870');box(a-12,291,27,87,'#111328cf');box(a-29,76,60,7,I)}
  g.restore()
 }
  // The same sky all around: 2720 wide, the horizon at the bottom. Clouds on their own, to drift.
 const DOME=2720,HIGH=320;
 function skyDome(o){
  const keep=[g,p,seed],q=palette(o);p=q;
  try{
  const back=plate(DOME,HIGH,()=>{
   wash(0,HIGH,...(p.night?['#0a0b2d','#12113c','#282059','#583e78','#97607f']:
    p.dusk?['#312667','#6b3584','#cf4b71','#ff9242','#ffe995']:
    p.dawn?['#314991','#737ccb','#f187a3','#ffc38a','#fff1b4']:
    ['#14488c','#2472ce','#53bce9','#9cdef5','#fff1c2']));
   seed=7919;
   if(p.night)for(let i=0;i<760;i++){
    const a=rnd(DOME),b=rnd(291);box(a,b,1,1,i%3?W:'#b6e9ff88');
    if(i%23===0){box(a-2,b,5,1,W);box(a,b-2,1,5,W);glow(a,b,7,'#96deff66')}
   }
  });
  const disc=plate(360,360,()=>{
   const x=180,y=180,r=p.night?19:p.dawn||p.dusk?31:21;
   glow(x,y,r*4.9,p.night?'#78baff66':'#ffde67c9');glow(x,y,r*2,p.night?'#aaeaff70':'#fff084bb');
   oval(x,y,r,r,p.night?'#d4f8ff':'#fffed5');
   if(p.night)for(const [a,b,s] of [[-7,-8,5],[-12,0,2],[9,6,4],[4,12,2]])oval(x+a,y+b,s,s,'#b0dfee');
   else if(r>24)for(let j=0;j<31;j++){const w=round(Math.sqrt(r*r-j*j));box(x-w,y+j,w*2+1,1,mix('#fffbc1','#ffad36',j/31))}
  });
  const cloud=plate(DOME,HIGH,()=>{
   for(let k=-1;k<4;k++){seed=1013+97*((k+4)%4);g.save();g.translate(k*680+(k&1?30:0),[116,142,102,135][(k+4)%4]);clouds();g.restore()}
  });
  return {p:q,back,disc,cloud,W:DOME,H:HIGH};
  }finally{[g,p,seed]=keep}
 }
 return [prepare,shot,skyDome]
})();
