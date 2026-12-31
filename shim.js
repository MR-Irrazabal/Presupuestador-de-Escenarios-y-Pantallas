// Puente entre la app y el programa de escritorio: mismos métodos que usa la versión web
(() => {
  // App de Android y PWA: los datos quedan en el teléfono
  if (window.AndroidPE || window.PWA) {
    // Segunda copia de los datos en un archivo de la app: si el navegador interno los pierde, vuelven solos
    const PE = window.AndroidPE;
    if (PE && PE.respaldar) try {
      const L = window.localStorage, K = k => k.startsWith('pe_');
      // cada copia lleva un número: si la del archivo es más nueva que la del navegador, manda la del archivo
      const r = JSON.parse(PE.leerRespaldo() || '{}'), nv = x => +x || 0, pon = L.setItem.bind(L); let sq = Math.max(nv(r.pe_seq), nv(L.getItem('pe_seq')));
      if (nv(r.pe_seq) > nv(L.getItem('pe_seq'))) { for (const [k, v] of Object.entries(r)) if (K(k)) pon(k, v); window.__restaurado = true }
      else if (!L.getItem('pe_viva')) { for (const [k, v] of Object.entries(r)) if (K(k) && L.getItem(k) === null) pon(k, v); window.__restaurado = Object.keys(r).length > 0 }
      pon('pe_viva', '1');
      let t = 0; const guarda = Storage.prototype.setItem, copia = () => { t = 0; guarda.call(L, 'pe_seq', String(++sq)); const o = {}; for (let i = 0; i < L.length; i++) { const k = L.key(i); if (K(k)) o[k] = L.getItem(k) } if (o.pe_viva) PE.respaldar(JSON.stringify(o)) };
      for (const m of ['setItem', 'removeItem']) { const f = Storage.prototype[m]; Storage.prototype[m] = function (...a) { f.apply(this, a); if (this === L && !t) t = setTimeout(copia, 700) } }
      document.addEventListener('visibilitychange', () => { if (document.hidden && t) { clearTimeout(t); copia() } })
    } catch { }
    const b64 = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(blob) });
    const downloads = { save: async ({ filename, data }) => {
      const b = data instanceof Blob ? data : new Blob([String(data)]);
      if (window.AndroidPE) { if (!window.AndroidPE.guardar(filename, await b64(b))) throw new Error('no se pudo guardar'); return }
      const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000)
    } };
    window.claude = { use: async n => n === 'downloads' ? downloads : null }; return;
  }
  const N = window.escritorio; if (!N) return;
  const oyentes = new Set(), avisar = () => oyentes.forEach(f => f());
  const snap = v => ({ exists: v !== null && v !== undefined, data: () => v });
  const db = {
    doc: k => ({
      get: async () => snap(await N.leer(k)),
      set: async v => { await N.escribir(k, JSON.parse(JSON.stringify(v))); avisar() },
      delete: async () => { await N.borrar(k); avisar() }
    }),
    collection: c => ({
      onSnapshot: (f, err) => {
        const g = async () => { try { f({ docs: (await N.listar(c)).map(snap) }) } catch (e) { err && err(e) } };
        oyentes.add(g); g(); return () => oyentes.delete(g)
      }
    })
  };
  const downloads = {
    save: async ({ filename, data }) => {
      const b = data instanceof Blob ? new Uint8Array(await data.arrayBuffer()) : new TextEncoder().encode(String(data));
      if (!await N.guardarArchivo(filename, b)) throw new Error('cancelado')
    }
  };
  window.claude = { use: async n => n === 'db' ? db : n === 'downloads' ? downloads : null };
  N.alCambiar(avisar);
})();
