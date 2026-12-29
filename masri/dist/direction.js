
/* Shared by the live reader and the self-contained field guide. */
const readingGuideCSS=`
/* Original two-stroke dakuten, U+309B, zero advance. Keep ア゛ in copied text.
   Its bottom edge sits above the ア crossbar. Embed for offline reading. */
@font-face{font-family:MasriMark;src:url(data:font/woff;base64,d09GRgABAAAAAAKwAAoAAAAAA3wAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABPUy8yAAABZAAAADAAAABgdwp09WNtYXAAAAGcAAAAKgAAADQADDDuZ2x5ZgAAAdAAAAAqAAAAKrlpPUFoZWFkAAAA9AAAADYAAAA2LSvz+2hoZWEAAAEsAAAAIAAAACQDsQB7aG10eAAAAZQAAAAIAAAACAH0/xJsb2NhAAAByAAAAAYAAAAGABUAAG1heHAAAAFMAAAAFgAAACAABQAKbmFtZQAAAfwAAACaAAABU1q2u+pwb3N0AAACmAAAABgAAAAux9982AABAAAAAQAAmZR7yF8PPPUAAwPoAAAAAOdZ1hEAAAAA51nWEf8SAwwAUAPtAAAAAwACAAAAAAAAeJxjYGRgYPH5d4WBgfHLf6H/GxgCGIAiKIAJAJuUBix4nGNgZGBgYGLgAGIGMAsNAAABjQAQAAB4nGNgZvzCOIGBlYGFgRjAhGDaAwEDg8Fsg9ksPv+uMDCw+DDqoKlWYGAAACa3BuYB9AAAAAD/EnicY2BgYGJgYGAGYhEgyQimWRgUgDQLEAL5BrP//4eQ59PA8gwAXhkHJwAAAAAAAAAVAAAAAv8SAwwAUAPtAAMABwAAAzcXBzc3FwfuSmNRNUpjUQOmJJYovSSWKAAAAHiclY09DoJAEIU/YIPRwsSfA2yMsduCxitYbUNrtQUhBKoltF7Bw3hBBxxDYrRwqu+9efMGWHEjYZxEGOWUhagXZ+zYKBu2HJVzcc+yTcxSnD0X5ZQ1V+WME42ykcu7cs6Bhw99bKwPsS2reuhCnIxROzVcMWfsrxCeQE+UR3biSEtJRc1AN+k58d67j4Sj+Npj/216AlEQOZIAAHicY2BiwA+A8oxM7CmJ2aUlqXkADHcC+w==) format("woff");unicode-range:U+309B;font-display:swap}
@font-face{font-family:JP;src:url(data:font/woff;base64,d09GRgABAAAAAAKwAAoAAAAAA3wAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABPUy8yAAABZAAAADAAAABgdwp09WNtYXAAAAGcAAAAKgAAADQADDDuZ2x5ZgAAAdAAAAAqAAAAKrlpPUFoZWFkAAAA9AAAADYAAAA2LSvz+2hoZWEAAAEsAAAAIAAAACQDsQB7aG10eAAAAZQAAAAIAAAACAH0/xJsb2NhAAAByAAAAAYAAAAGABUAAG1heHAAAAFMAAAAFgAAACAABQAKbmFtZQAAAfwAAACaAAABU1q2u+pwb3N0AAACmAAAABgAAAAux9982AABAAAAAQAAmZR7yF8PPPUAAwPoAAAAAOdZ1hEAAAAA51nWEf8SAwwAUAPtAAAAAwACAAAAAAAAeJxjYGRgYPH5d4WBgfHLf6H/GxgCGIAiKIAJAJuUBix4nGNgZGBgYGLgAGIGMAsNAAABjQAQAAB4nGNgZvzCOIGBlYGFgRjAhGDaAwEDg8Fsg9ksPv+uMDCw+DDqoKlWYGAAACa3BuYB9AAAAAD/EnicY2BgYGJgYGAGYhEgyQimWRgUgDQLEAL5BrP//4eQ59PA8gwAXhkHJwAAAAAAAAAVAAAAAv8SAwwAUAPtAAMABwAAAzcXBzc3FwfuSmNRNUpjUQOmJJYovSSWKAAAAHiclY09DoJAEIU/YIPRwsSfA2yMsduCxitYbUNrtQUhBKoltF7Bw3hBBxxDYrRwqu+9efMGWHEjYZxEGOWUhagXZ+zYKBu2HJVzcc+yTcxSnD0X5ZQ1V+WME42ykcu7cs6Bhw99bKwPsS2reuhCnIxROzVcMWfsrxCeQE+UR3biSEtJRc1AN+k58d67j4Sj+Npj/216AlEQOZIAAHicY2BiwA+A8oxM7CmJ2aUlqXkADHcC+w==) format("woff");unicode-range:U+309B;font-weight:400 700;font-display:swap}
.ik .kunit,.kunit{font-family:MasriMark,Sans,JP,sans-serif;display:inline-block;direction:ltr;unicode-bidi:isolate;white-space:nowrap;letter-spacing:normal;line-height:1.55}
.ik .kunit sup,.kunit sup{display:inline-block;position:static;font:700 .8em/1 Sans,sans-serif;vertical-align:.44em;padding:0 .055em 0 0;color:#953e1c;letter-spacing:normal}
.ik{unicode-bidi:isolate}
.inter:not(.drillword),.tokens.targetzone{position:relative;--marker:1.45rem}
.inter:not(.drillword)>.iw>.ir,.tokens.targetzone .ir{margin-top:var(--marker)}
.inter.single:not(.drillword){--marker:1.08rem}
.flow-arrow{display:flex;direction:ltr;align-items:center;justify-content:center;pointer-events:none;user-select:none;position:absolute;color:#a04926;transform:translateY(-100%);height:var(--marker);z-index:1}
.flow-arrow .shaft{display:block;position:relative;flex:1 1 0;border-top:1.6px solid currentColor}
.flow-arrow .shaft:first-child:before,.flow-arrow .shaft:last-child:after{content:"";display:block;position:absolute;box-sizing:border-box;top:-.8px}
.flow-arrow .shaft:first-child:before{left:0;width:.55rem;height:.55rem;border:solid currentColor;border-width:0 0 2px 2px;transform:translateY(-50%) rotate(45deg)}
.flow-arrow .shaft:last-child:after{right:0;border:3.5px solid currentColor;border-radius:50%;transform:translateY(-50%)}
.flow-arrow.short{height:1rem}
.flow-arrow.short .shaft:first-child:before{width:.48rem;height:.48rem}
.flow-arrow.short .shaft:last-child:after{border-width:3px}
`;
function installReadingGuides(){
 const selector='.inter:not(.drillword),.tokens.targetzone';
 const targets=new Set();
 // Anchor each guide to the Latin tier, including inside nested word-order tokens.
 function latinTop(child,box){
  let top=0;
  for(let node=child.querySelector('.ir');node&&node!==box;node=node.offsetParent){
   top+=node.offsetTop;
   if(node.offsetParent&&node.offsetParent!==box)top+=node.offsetParent.clientTop;
  }
  return top;
 }
 function draw(box){
  const groups=new Map();
  for(const child of box.children){
   if(!child.matches('.iw,.token')||!child.offsetWidth)continue;
   const top=latinTop(child,box),x=child.offsetLeft,right=x+child.offsetWidth;
   const row=groups.get(top);
   if(row){row.left=Math.min(x,row.left);row.right=Math.max(right,row.right)}
   else groups.set(top,{left:x,right});
  }
  const key=JSON.stringify([...groups]);
  if(box.dataset.rows===key)return;
  box.dataset.rows=key;
  box.querySelectorAll(':scope > .flow-arrow').forEach(a=>a.remove());
  for(const [top,{left,right}] of groups){
   const width=right-left, inset=Math.min(width*.09,7);
   const arrow=document.createElement('span');
   arrow.className='flow-arrow'+(width<90?' short':'');
   arrow.dir='ltr';
   arrow.setAttribute('aria-hidden','true');
   arrow.style.cssText=`top:${top}px;left:${left+inset}px;width:${width-2*inset}px`;
   const shaft=document.createElement('i');
   shaft.className='shaft';
   arrow.appendChild(shaft);
   box.appendChild(arrow);
  }
 }
 const redraw=()=>targets.forEach(draw);
 const resize=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{
  const boxes=new Set(entries.map(({target})=>target.closest(selector)));
  for(const b of boxes)if(b&&targets.has(b))draw(b);
 }):null;
 function bind(){
  for(const box of targets)if(!box.isConnected){
   resize?.unobserve(box);
   for(const c of box.children)resize?.unobserve(c);
   targets.delete(box);
  }
  for(const box of document.querySelectorAll(selector)){
   if(targets.has(box))continue;
   targets.add(box);
   resize?.observe(box);
   for(const c of box.children)if(c.matches('.iw,.token'))resize?.observe(c);
   if(!resize)draw(box);
  }
 }
 const mutations=new MutationObserver(changes=>{
  if(changes.some(m=>[...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&!n.matches('.flow-arrow')&&(n.matches(selector)||n.querySelector(selector)))))bind();
 });
 mutations.observe(document.body,{childList:true,subtree:true});
 bind();
 if(!resize)window.addEventListener('resize',redraw);
 document.fonts?.ready.then(redraw);
 window.addEventListener('beforeprint',redraw);
}
const guideStyle=document.createElement('style');
guideStyle.textContent=readingGuideCSS;
document.head.appendChild(guideStyle);
installReadingGuides();

