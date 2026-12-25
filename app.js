(() => {
"use strict";
const $ = id => document.getElementById(id);
const video = $("camera"), canvas = $("photoCanvas"), gallery = $("gallery");
let stream = null, facing = "environment", recorder = null, chunks = [], latestFile = null;
let panoUrl = null, dragging = false, startX = 0, startY = 0, offsetX = 50, offsetY = 50, zoom = 1;

function setStatus(id, text){ $(id).textContent = text; }
function addToGallery(blob, name, kind){
  const url = URL.createObjectURL(blob); latestFile = {blob,name,kind,url};
  const empty = gallery.querySelector(".empty"); if(empty) empty.remove();
  const figure = document.createElement("figure");
  const media = document.createElement(kind === "video" ? "video" : "img");
  if(kind === "video"){ media.src=url; media.controls=true; } else media.src=url;
  const caption=document.createElement("figcaption"); caption.textContent=name;
  const link=document.createElement("a"); link.href=url; link.download=name; link.textContent="Descarcă";
  caption.append(" · ",link); figure.append(media,caption); gallery.prepend(figure);
  $("shareLatest").disabled=false;
}
async function startCamera(){
  if(!navigator.mediaDevices?.getUserMedia){ alert("Browserul nu oferă acces la cameră. Deschide aplicația prin HTTPS."); return; }
  try{
    if(stream) stream.getTracks().forEach(t=>t.stop());
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:facing}},audio:true});
    video.srcObject=stream; await video.play();
    ["switchCamera","takePhoto","startVideo"].forEach(id=>$(id).disabled=false);
    setStatus("cameraStatus","Camera activă");
  }catch(e){ setStatus("cameraStatus","Acces refuzat / indisponibil"); alert("Nu am putut porni camera: "+e.message); }
}
$("startCamera").addEventListener("click",startCamera);
$("switchCamera").addEventListener("click",async()=>{facing=facing==="environment"?"user":"environment";await startCamera();});
$("takePhoto").addEventListener("click",()=>{
  if(!video.videoWidth)return;
  canvas.width=video.videoWidth;canvas.height=video.videoHeight;
  canvas.getContext("2d").drawImage(video,0,0);
  canvas.toBlob(blob=>{if(blob)addToGallery(blob,"flavius-360-foto-"+Date.now()+".jpg","image");},"image/jpeg",.94);
});
$("startVideo").addEventListener("click",()=>{
  if(!stream||!window.MediaRecorder){alert("Înregistrarea video nu este disponibilă în acest browser.");return;}
  chunks=[];let options={};
  if(MediaRecorder.isTypeSupported("video/webm;codecs=vp9"))options.mimeType="video/webm;codecs=vp9";
  else if(MediaRecorder.isTypeSupported("video/webm"))options.mimeType="video/webm";
  try{recorder=new MediaRecorder(stream,options);}catch(e){alert("Nu se poate porni înregistrarea: "+e.message);return;}
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
  recorder.onstop=()=>{const blob=new Blob(chunks,{type:recorder.mimeType||"video/webm"});addToGallery(blob,"flavius-360-video-"+Date.now()+".webm","video");setStatus("cameraStatus","Video salvat");};
  recorder.start();$("startVideo").disabled=true;$("stopVideo").disabled=false;setStatus("cameraStatus","Se înregistrează…");
});
$("stopVideo").addEventListener("click",()=>{if(recorder?.state==="recording")recorder.stop();$("startVideo").disabled=false;$("stopVideo").disabled=true;});
$("panoInput").addEventListener("change",e=>{
  const file=e.target.files[0];if(!file)return;
  if(panoUrl)URL.revokeObjectURL(panoUrl);panoUrl=URL.createObjectURL(file);
  $("panorama").style.backgroundImage=`url("${panoUrl}")`;$("panorama").textContent="";
  offsetX=50;offsetY=50;applyView();setStatus("viewStatus","Panoramă încărcată");
});
function applyView(){const el=$("panorama");el.style.backgroundPosition=`${offsetX}% ${offsetY}%`;el.style.backgroundSize=`${zoom*100}% auto`;}
const viewer=$("viewer");
viewer.addEventListener("pointerdown",e=>{dragging=true;startX=e.clientX;startY=e.clientY;viewer.setPointerCapture(e.pointerId);});
viewer.addEventListener("pointermove",e=>{if(!dragging||!panoUrl)return;offsetX=Math.max(0,Math.min(100,offsetX-(e.clientX-startX)*.12));offsetY=Math.max(0,Math.min(100,offsetY-(e.clientY-startY)*.08));startX=e.clientX;startY=e.clientY;applyView();});
viewer.addEventListener("pointerup",()=>dragging=false);viewer.addEventListener("pointercancel",()=>dragging=false);
viewer.addEventListener("wheel",e=>{if(!panoUrl)return;e.preventDefault();zoom=Math.max(1,Math.min(3,zoom+(e.deltaY<0?.1:-.1)));applyView();},{passive:false});
$("resetView").addEventListener("click",()=>{offsetX=50;offsetY=50;zoom=1;applyView();});
$("clearGallery").addEventListener("click",()=>{if(!confirm("Ștergi elementele din galeria acestei sesiuni?"))return;gallery.innerHTML='<p class="empty">Fotografiile și videoclipurile realizate apar aici.</p>';latestFile=null;$("shareLatest").disabled=true;});
$("shareLatest").addEventListener("click",async()=>{
  if(!latestFile)return;
  const file=new File([latestFile.blob],latestFile.name,{type:latestFile.blob.type});
  if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:"FLAVIUS 360"});}catch(e){if(e.name!=="AbortError")alert("Partajarea nu a reușit: "+e.message);}}
  else {const a=document.createElement("a");a.href=latestFile.url;a.download=latestFile.name;a.click();alert("Fișierul a fost pregătit pentru descărcare. Îl poți atașa în aplicația dorită.");}
});
window.addEventListener("beforeunload",()=>{if(stream)stream.getTracks().forEach(t=>t.stop());});
})();