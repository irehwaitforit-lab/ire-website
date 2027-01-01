// Set only after ownership, site approval, privacy notice and applicable consent settings are complete.
const adSettings={host:'irehwaitforit-lab.github.io',client:'ca-pub-2292727873458579',slot:'7472893653',enabled:false};
(()=>{
 const {host,client,slot,enabled}=adSettings;
 if(!enabled||!host||location.hostname!==host||location.protocol!=='https:'||!/^ca-pub-\d{16}$/.test(client)||!/^\d+$/.test(slot))return;
 const box=document.querySelector('.adspace');
 if(!box)return;
 const ad=document.createElement('ins');
 ad.className='adsbygoogle';ad.style.display='block';
 Object.assign(ad.dataset,{adClient:client,adSlot:slot,adFormat:'auto',fullWidthResponsive:'true'});
 box.append(ad);
 const script=document.createElement('script');
 script.async=true;script.crossOrigin='anonymous';script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+client;
 script.onload=()=>{box.hidden=false;try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch{box.hidden=true}};
 new MutationObserver(()=>{if(ad.dataset.adStatus==='unfilled')box.hidden=true}).observe(ad,{attributes:true,attributeFilter:['data-ad-status']});
 document.head.append(script);
})();
