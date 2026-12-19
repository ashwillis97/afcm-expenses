window.U = (() => {
  const $ = i => document.getElementById(i);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const gbp = n => '£' + Number(n).toFixed(2);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0'); };
  const nice = s => { if (!s) return ''; const [y,m,d] = String(s).slice(0,10).split('-').map(Number); return new Date(y,m-1,d).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}); };
  const REF = 'Referee fees';
  const ab = {[REF]:'REF','Facility hire':'HIRE','Equipment':'KIT','Courses and qualifications':'QUAL','Other':'OTH'};
  const title = c => c.category === REF ? 'Ref fee v ' + c.description : (c.description || c.category);
  let tt;
  const toast = m => { const t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); };
  // Shrink a photo to a JPEG blob (max 1400px) so uploads are quick on mobile data
  const shrink = file => new Promise((res, rej) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      const s = Math.min(1, 1400 / Math.max(im.width, im.height)), cv = document.createElement('canvas');
      cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s);
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      cv.toBlob(b => b ? res({ blob: b, preview: cv.toDataURL('image/jpeg', .5) }) : rej(new Error('Could not read that photo')), 'image/jpeg', .75);
    };
    im.onerror = () => rej(new Error('Could not read that photo. Try a screenshot of it instead.'));
    im.src = url;
  });
  const msg = e => (e && (e.message || e.error_description)) || 'Something went wrong. Please try again.';
  const sb = supabase.createClient(AFCM.url, AFCM.key);
  return { $, esc, gbp, today, nice, REF, ab, title, toast, shrink, msg, sb };
})();
