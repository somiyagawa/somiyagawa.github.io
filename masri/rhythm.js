/*
 * Masri, offline timing aid. This deliberately simple source/filter model
 * is for rehearsal of segment timing only. Prefer actual recordings.
 * Input is the course romanization, not Arabic orthography or English.
 */
(() => {
  'use strict';
  const sr = 24000, tau = 2 * Math.PI;
  const V = 'aiueoāīūēō', longV = 'āīūēō', dark = 'ṣḍṭẓq';
  const isV = c => !!c && V.includes(c);
  const inSet = (s, c) => !!c && s.includes(c);
  const lerp = (x, y, f) => x + (y - x) * f;
  const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
  // milliseconds, F1/F2/F3, relative voice, turbulence, noise centre, width.
  const phones = {
    a:[101,735,1570,2560,1],  ā:[202,770,1590,2580,1],
    i:[86,395,2080,2680,.84], ī:[190,300,2300,2970,.86],
    u:[87,410,1030,2320,.84], ū:[192,335,795,2270,.87],
    e:[91,490,1900,2630,.91], ē:[194,455,2025,2630,.91],
    o:[89,525,1030,2440,.92], ō:[196,455,885,2430,.92],
    w:[70,295,715,2200,.69],  y:[71,260,2370,3010,.67],
    l:[75,375,1240,2760,.72], r:[46,445,1550,2110,.68],
    m:[89,244,1010,2100,.48], n:[82,262,1920,2650,.46],
    ʕ:[97,705,1120,2490,.43,.095,945,690],
    h:[78,595,1620,2710,0,.18,1800,1520],
    ḥ:[109,815,1320,2640,0,.188,1230,970],
    ḫ:[113,510,1340,2420,0,.275,1780,870],
    ġ:[95,485,1430,2390,.39,.22,1530,810],
    f:[102,400,1075,2360,0,.21,4700,3220],
    v:[93,400,1075,2360,.38,.14,4000,2770],
    s:[119,425,1760,2800,0,.235,5860,1640],
    z:[100,425,1760,2800,.42,.15,5290,1690],
    š:[125,383,1850,2560,0,.285,3230,1370],
    ž:[103,383,1850,2560,.4,.26,3140,1290],
    ṣ:[124,450,1180,2410,0,.267,4750,1900],
    ẓ:[104,450,1180,2410,.44,.18,4650,1850],
    ʔ:[75,410,1450,2620,0],
    b:[77,295,845,2130,.23,.24,1130,1170],
    p:[87,295,845,2130,0,.28,1480,1330],
    t:[85,316,1730,2690,0,.38,5010,2390],
    d:[72,307,1690,2690,.24,.25,4360,2170],
    ṭ:[92,356,1050,2450,0,.37,3370,2580],
    ḍ:[78,335,1025,2450,.25,.27,3200,2090],
    k:[92,322,1820,2180,0,.4,2240,1050],
    g:[78,300,1750,2130,.24,.31,1850,980],
    q:[97,424,1250,2340,0,.38,1440,950],
    ' ':[38,450,1410,2500,0]
  };

  function plan(text, rate) {
    const seq = [], words = text.toLowerCase().normalize('NFC')
      .replace(/[’‘']/g,'ʔ').replace(/[‐‑–-]/g,'').replace(/[ɡ]/g,'g')
      .replace(/x/g,'ḫ').replace(/j/g,'ž').match(/[a-zāīūēōḍẓṭṣḥḫġʕʔšž]+|[.?!,،؟;:]/gu) || [];
    const rest = ms => seq.push({c:' ',ms,v:false});
    rest(18);
    for (const word of words) {
      if (/^[.?!,،؟;:]$/.test(word)) {
        if (word === '?' || word === '؟') {
          for(let p=seq.length-2, n=0;p>=0 && n<3;p--) {
            seq[p].rise = 1 - n * .34;
            if(seq[p].v) n++;
          }
        }
        rest(/[,،;:]/.test(word) ? 125 : 220);
        continue;
      }
      const a = [];
      for (const c of word) {
        if (!phones[c]) continue;
        const v = isV(c), before = a[a.length-1];
        if(!v && before && before.c === c) {
          before.double = true;
          before.ms *= c==='r' ? 2.35 : 1.85;
        } else a.push({c,ms:phones[c][0],v});
      }
      if(!a.length)continue;
      const vowels = a.map((p,i)=>p.v?i:-1).filter(i=>i>=0);
      const k = vowels.length, last = vowels[k-1], pen = vowels[k-2];
      const heavy = i => longV.includes(a[i].c);
      const coda = k ? a.length-1-last + (a[a.length-1].double ? 1 : 0) : 0;
      const stress = k<=1 || (coda>0 && heavy(last)) || coda>=2 ? last
        : (heavy(pen) || last-pen>2 || a[pen+1].double || k===2) ? pen : vowels[k-3];
      for(let i=0;i<a.length;i++) {
        const p = a[i], b = a[i-1]?.c, d = a[i+1]?.c;
        p.accent = i===stress ? 1 : (Math.abs(i-stress)===1 ? .43 : 0);
        if (p.v) {
          if(i===stress) p.ms *= 1.13;
          if (i===a.length-1) p.ms*=1.09;
          p.dark = inSet(dark,b)||inSet(dark,d);
          p.throat = inSet('ʕḥḫġ',b)||inSet('ʕḥḫġ',d);
        } else if (!p.double && ((b&&!isV(b)) || (d&&!isV(d)))) p.ms *= .88;
        seq.push(p);
      }
      rest(31);
    }
    while(seq.length && seq[seq.length-1].c===' ') seq.pop();
    if(!seq.length) throw new Error('No romanization to play.');
    rest(65);
    let n=0;
    for(const p of seq) {
      p.start=n;
      p.n=Math.round(p.ms*sr/1000/rate);
      n+=p.n;
      if(n>sr*60) throw new Error('Please play one phrase at a time.');
      let [,f1,f2,f3,amp,air=0,hz=2500,width=1400]=phones[p.c];
      if(p.dark) {
        f1+=35; f2*=inSet('aā',p.c) ? .72 : .85; f3-=125;
      } else if (p.throat) {f1+=42; f2*=.925;}
      const nasal = inSet('mn',p.c), stop = inSet('pbtdṭḍkgq',p.c);
      p.stop=stop;
      if(nasal) p.weights=[1,.19,.16,.034];
      else if(p.c==='l') p.weights=[1,.24,.12,.034];
      else if(stop || inSet('zẓžvġ',p.c)) p.weights=[1,.11,.045,.01];
      else if(inSet('iīy',p.c)) p.weights=[.9,.42,.27,.085];
      else if(inSet('ouūōw',p.c)) p.weights=[1,.39,.095,.025];
      else p.weights=[1,.48,.225,.074];
      p.form=[f1,f2,f3,3590];
      p.level=amp*(p.v && !p.accent ? .88 : 1);
      p.noise=air;
      p.nr=Math.exp(-Math.PI*width/sr);
      const theta=tau*hz/sr;
      p.nc=2*p.nr*Math.cos(theta);
      p.ns=Math.sin(theta)*Math.sqrt(2*(1-p.nr*p.nr));
    }
    return {seq,n};
  }

  function render(text,rate) {
    const {seq,n}=plan(text,rate);
    const out=new Float32Array(n);
    // Parallel resonators excited by quasi-periodic glottal pulses. Smooth
    // place, amplitude and pitch transitions independently at boundaries.
    const decay=[86,113,152,235].map(bw=>Math.exp(-Math.PI*bw/sr));
    const re=[0,0,0,0], im=[0,0,0,0], cx=[0,0,0,0], sx=[0,0,0,0], wt=[0,0,0,0];
    let phase=.93, drift=0, seed=874513, peak=.0001, f0=128;
    const rand=()=>{ seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/2147483648-1; };
    for(let k=0;k<seq.length;k++) {
      const p=seq[k], left=seq[k-1]||p, right=seq[k+1]||p;
      const dur=p.n/sr;
      let n1=0, n2=0;
      for(let i=0;i<p.n;i++) {
        const t=p.start+i, u=i/p.n, back=(p.n-i)/sr, sec=i/sr;
        const adj=u<.5?left:right, edge=u<.5?sec:back, boundary=adj.c===' ' || p.c===' ';
        const dir=adj.v && !p.v ? .25 : !adj.v && p.v ? .75 : .5;
        const trans=boundary||adj.c==='ʔ'||p.c==='ʔ'?0:dir*ease(1-edge/Math.min(.043,dur*.49));
        const blend=boundary?0:.5*ease(1-edge/Math.min(.013,dur*.44));
        let level=lerp(p.level,adj.level,blend);
        if(boundary)level*=ease(edge/.011);
        if(p.c==='r')level*=1-.93*Math.pow(Math.sin((p.double?3:1)*Math.PI*u),4);
        if(adj.c==='ʔ')level*=ease(edge/.014);
        const progress=t/n;
        const pitch=129-24*progress+16*(p.accent||0)+7*Math.sin(14*progress)
          +2.1*Math.sin(29*t/sr)+39*(p.rise||0)*(.5+.5*u)
          + (p.v ? 4*Math.sin(Math.PI*u) : 0);
        f0+=(pitch-f0)*.0014;
        phase+=(f0+drift)/sr;
        let impulse=0;
        if(phase>=1) {
          phase-=1;
          drift=rand()*1.35;
          impulse=1+rand()*.036;
        }
        const white=rand();
        const input=level*(impulse+white*(p.c==='ʕ' ? .045 : .016));
        let v=0;
        for(let j=0;j<4;j++) {
          if((i&7)===0) {
            const theta=lerp(p.form[j],adj.form[j],trans)*tau/sr;
            cx[j]=Math.cos(theta)*decay[j]; sx[j]=Math.sin(theta)*decay[j];
            wt[j]=lerp(p.weights[j],adj.weights[j],blend);
          }
          const x=re[j]+input;
          re[j]=x*cx[j]-im[j]*sx[j];
          im[j]=x*sx[j]+im[j]*cx[j];
          v+=im[j]*wt[j]*(j%2?-1:1);
        }
        if(p.noise>0) {
          const noise=p.nc*n1-p.nr*p.nr*n2+p.ns*white;
          n2=n1; n1=noise;
          const burst=inSet('kgq',p.c) ? .031 : .021;
          const env=p.stop ? ease((burst-back)/.003)*ease(back/.005)*Math.exp(-Math.max(0,burst-back)*46)
            : ease(sec/.019)*ease(back/.015)*(1+.07*Math.sin(11*u));
          v+=noise*p.noise*env;
        }
        out[t]=v;
        peak=Math.max(peak,Math.abs(v));
      }
    }
    const gain=1.28/Math.max(peak,1.3);
    for(let i=0;i<n;i++)out[i]=.91*Math.tanh(out[i]*gain);
    return out;
  }

  let ctx, live=null;
  function stop() {
    if(live) live.cancel();
  }
  async function play(lat,rate=1) {
    stop();
    const AC=window.AudioContext || window.webkitAudioContext;
    if(!AC) throw new Error('Web Audio unsupported');
    if(!ctx || ctx.state==='closed')ctx=new AC();
    const ac=ctx, resume=ac.state!=='running' ? ac.resume() : Promise.resolve();
    return new Promise((resolve,reject)=>{
      let node, gain, done=false;
      const task={cancel:()=>finish()};
      live=task;
      const timeout=setTimeout(()=>finish(new Error('Audio unavailable')),3200);
      function finish(err) {
        if(done)return;
        done=true;
        clearTimeout(timeout);
        if(live===task)live=null;
        if(node) {
          node.onended=null;
          try {
            const t=ac.currentTime;
            gain.gain.setTargetAtTime(0,t,.004);
            node.stop(t+.025);
          } catch(_) {}
        }
        if(err) reject(err); else resolve();
      }
      resume.then(()=>{
        if(done)return;
        const samples=render(String(lat),Math.min(1.6,Math.max(.5,Number(rate)||1)));
        const buf=ac.createBuffer(1,samples.length,sr);
        buf.getChannelData(0).set(samples);
        node=ac.createBufferSource();
        node.buffer=buf;
        gain=ac.createGain();
        node.connect(gain);
        gain.connect(ac.destination);
        node.onended=()=>finish();
        node.start();
        clearTimeout(timeout);
      }).catch(finish);
    });
  }
  window.masriRhythm={play,stop};
})();
