(()=>{
const c=document.querySelector('#map').getContext('2d')
c.scale(2,2)
function stroke(x,y,X,Y,color,width=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=width;c.stroke()
}
function glow(x,y,r,color){
 let g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent')
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
}
const green='#4dfbd1',orange='#ff9c46'
glow(297,216,255,'#0d897e69');glow(559,234,229,'#e575252f')
for(let x=24;x<810;x+=24)for(let y=10;y<450;y+=24){c.fillStyle='#9ec9c84d';c.fillRect(x,y,1.3,1.3)}
const spots=[[274,0,167,green,'AP 01'],[555,31,128,orange,'AP 02']]
function proj(x,z){
 let h=0
 for(let [u,v,m] of spots)h+=m*Math.exp(-(((x-u)/108)**2+((z-v)/94)**2))
 return [x+z*.39,282+z*.56-h+Math.sin(x/74+z/51)*4]
}
function mix(x,a){
 let f=Math.max(0,Math.min(1,(x-350)/144))
 return 'rgba('+Math.round(39+216*f)+','+Math.round(240-89*f)+','+Math.round(201-142*f)+','+a+')'
}
for(let z=-210;z<=214;z+=6){
 c.beginPath()
 for(let x=-100;x<=932;x+=7)c.lineTo(...proj(x,z))
 c.lineTo(1100,470);c.lineTo(-120,470);c.closePath()
 c.fillStyle='#071b2822';c.fill()
 for(let x=-100;x<930;x+=7){
  let p=proj(x,z),a=(1-(z/224)**2)
  stroke(...p,...proj(x+7,z),mix(x,a*.82),.9)
  stroke(...p,...proj(x,z+6),mix(x,a*.49),.8)
 }
}
for(let [u,v,m,col,label] of spots){
 let [x,y]=proj(u,v)
 glow(x,y,83,col+'58')
 c.fillStyle=col;c.shadowBlur=16;c.shadowColor=col
 c.beginPath();c.arc(x,y,5.4,0,7);c.fill()
 c.shadowBlur=0
 for(let r of [12,22,32]){
 c.beginPath();c.arc(x,y,r,3.94,5.49);c.lineCap='round';c.lineWidth=3;c.strokeStyle=col;c.stroke()
 }
 c.fillStyle='#eefdfa';c.font='600 13px Menlo, monospace';c.textAlign='center';c.fillText(label,x,y-49)
}
let fade=c.createLinearGradient(0,0,810,0);fade.addColorStop(0,'#071b28');fade.addColorStop(.2,'#071b2800');fade.addColorStop(.82,'#071b2800');fade.addColorStop(1,'#071b28')
c.fillStyle=fade;c.fillRect(0,0,810,450)
let v=c.createLinearGradient(0,0,0,450);v.addColorStop(0,'#071b28');v.addColorStop(.12,'#071b2800');v.addColorStop(.76,'#071b2800');v.addColorStop(.95,'#071b28')
c.fillStyle=v;c.fillRect(0,0,810,450)
})()
