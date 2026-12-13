(() => {
 if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const items = Array.from(document.querySelectorAll('.stats-strip strong')).slice(0,2);
 const values = items.map(el => el.textContent);
 const start = performance.now();
 function draw(now) {
   const t = Math.min(1,Math.max(0,(now-start)/820));
   items.forEach((el,i) => {
     el.textContent = values[i].replace(/^\d+/, n => Math.round(+n*(1-(1-t)**3)));
   });
   if(t<1) requestAnimationFrame(draw);
 }
 requestAnimationFrame(draw);
})();
