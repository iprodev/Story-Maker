/* استوری‌ساز — precise background removal (ISNet, 1024×1024), run in a worker of its own:
   the model needs a lot of memory while it runs, and closing the worker gives all of it back.
   © 2026 Hemin Chawroka Yekshava */
self.onmessage = async e => {
  const { base, parts, size, input } = e.data;
  try {
    importScripts(base + 'ort.wasm.min.js');
    const got = new Array(parts.length + 1).fill(0);
    const get = async (url, k) => {
      const r = await fetch(url); if (!r.ok) throw new Error('http ' + r.status);
      const rd = r.body.getReader(), chunks = []; let n = 0;
      for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); n += value.length; got[k] = n; postMessage({ type: 'progress', got: got.reduce((a, b) => a + b, 0) }); }
      const out = new Uint8Array(n); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; } return out;
    };
    const [wasm, ...ps] = await Promise.all([get(base + 'ort-wasm-simd-threaded.wasm', 0), ...parts.map((p, k) => get(base + p, k + 1))]);
    const model = new Uint8Array(ps.reduce((a, p) => a + p.length, 0)); let o = 0; for (const p of ps) { model.set(p, o); o += p.length; }
    ort.env.wasm.wasmPaths = base; ort.env.wasm.wasmBinary = wasm; ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false;
    postMessage({ type: 'running' });
    const sess = await ort.InferenceSession.create(model, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
    const res = await sess.run({ [sess.inputNames[0]]: new ort.Tensor('float32', input, [1, 3, size, size]) });
    const out = new Float32Array(res[sess.outputNames[0]].data);
    postMessage({ type: 'done', out }, [out.buffer]);
  } catch (err) { postMessage({ type: 'error', message: String((err && err.message) || err) }); }
};
