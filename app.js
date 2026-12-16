"use strict";
const data=window.SYNTHETIC_REPORT;
const fmt=document.getElementById("format");
const rows=document.getElementById("rows"), bars=document.getElementById("bars");
function el(tag, value){const node=document.createElement(tag);if(value!==undefined)node.textContent=value;return node}
function render(){
 if(!data||data.synthetic!==true){rows.textContent="Synthetic data unavailable.";return}
 document.getElementById("total").textContent=data.total.toLocaleString();
 document.getElementById("matched").textContent=data.matched.toLocaleString();
 const items=data.groups.filter(r=>r.format===fmt.value);
 const max=Math.max(3, ...items.map(r=>r.median_ratio))*1.12;
 rows.replaceChildren();bars.replaceChildren();
 for(const r of items){
  const label=r.theme.replace("topic_","Topic ");
  const tr=el("tr");
  [label,r.videos,r.channels,r.median_ratio.toFixed(2)+"×",(100*r.hit_rate).toFixed(1)+"%",r.bootstrap95?r.bootstrap95.map(x=>x.toFixed(2)).join("–"):"Not reported",r.status].forEach(v=>tr.append(el("td",v)));
  rows.append(tr);
  const row=el("div");row.className="barrow";
  const track=el("div");track.className="track";
  const fill=el("div");fill.className="fill";fill.style.width=(100*r.median_ratio/max)+"%";
  const base=el("div");base.className="baseline";base.style.left=(100/max)+"%";
  track.append(fill,base);row.append(el("span",label),track,el("strong",r.median_ratio.toFixed(2)+"×"));bars.append(row);
 }
}
fmt.addEventListener("change",render);render();
