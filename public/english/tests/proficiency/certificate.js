const width=1600;
const height=1080;
const ink='#252820';
const accent='#805520';
const muted='#515348';
const sans='Arial, Helvetica, sans-serif';

function loadWordmark() {
  return new Promise(resolve=>{
    const image=new Image();
    image.onload=()=>resolve(image);
    image.onerror=()=>resolve(null);
    image.src='../assets/ronn-wordmark.png';
  });
}

export async function downloadCertificate({name,testName,minutes,ended,scores}) {
  const canvas=document.createElement('canvas');
  canvas.width=width;canvas.height=height;
  const ctx=canvas.getContext('2d');
  if(!ctx)throw new Error('Canvas unavailable');
  const logo=await loadWordmark();
  ctx.fillStyle='#f6f3ea';ctx.fillRect(0,0,width,height);
  ctx.fillStyle='#fffdf7';ctx.fillRect(30,30,width-60,height-60);
  ctx.strokeStyle='#c6b795';ctx.lineWidth=2;ctx.strokeRect(47,47,width-94,height-94);
  function text(value,x,y,size,{weight=400,color=ink,limit=width-192,serif=false}={}){
    const family=serif?'Georgia, "Times New Roman", serif':sans;
    let px=size;
    ctx.font=weight+' '+px+'px '+family;
    while(px>20 && ctx.measureText(value).width>limit){px-=1;ctx.font=weight+' '+px+'px '+family;}
    ctx.fillStyle=color;ctx.fillText(value,x,y,limit);
  }
  ctx.fillStyle='#262822';ctx.fillRect(96,95,190,62);
  if(logo){const scaled=Math.min(155/logo.naturalWidth,38/logo.naturalHeight);ctx.drawImage(logo,117,110,logo.naturalWidth*scaled,logo.naturalHeight*scaled);}
  else text('RONN',117,139,30,{color:'#fffdf7',weight:700});
  ctx.textAlign='right';
  text('ENGLISH WITH RONN',1505,126,23,{weight:700,color:accent});
  text('ronn.cc/english/tests',1505,158,23,{color:muted});
  ctx.textAlign='left';
  text('Certificate of practice',96,289,83,{serif:true});
  text(testName+' · '+minutes+' minutes',97,352,34,{color:accent,weight:600});
  text('Practice record for',97,444,28,{color:muted});
  text(name,93,536,77,{serif:true,limit:1400});
  const cardWidth=(1408-18*(scores.length-1))/scores.length;
  for(const [i,score] of scores.entries()){
    const x=96+i*(cardWidth+18);
    ctx.fillStyle='#f2ebdb';ctx.fillRect(x,592,cardWidth,192);
    text(score.title,x+20,636,29,{weight:600,limit:cardWidth-40});
    text(score.value,x+20,703,45,{weight:680,limit:cardWidth-40,color:accent});
    text(score.detail,x+20,755,24,{limit:cardWidth-40,color:muted});
  }
  text('Skill-specific CEFR estimates from an independent practice test.',96,868,32,{weight:600});
  text('Speaking was not assessed. This document is not an official language qualification.',96,918,28,{color:muted});
  if(scores.some(score=>score.title==='Writing' && score.detail.startsWith('Reviewer rating'))) {
    text('The named reviewer entered the writing judgement on this device.',96,959,25,{color:muted});
  }
  const date=new Date(ended).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  text(date,96,1000,26,{color:muted});
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!blob)throw new Error('Could not generate the certificate');
  const href=URL.createObjectURL(blob);
  const link=Object.assign(document.createElement('a'),{href,download:'Ronn-English-proficiency-'+minutes+'-minute-certificate.png'});
  document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(href),30000);
}
