/* =========================================================
   App interactiva - El Gen de la Felicidad (SLC6A4)
   100% vanilla JS, sin dependencias de compilación
   ========================================================= */

(() => {
  'use strict';

  // Inicio real de la secuencia codificante humana de SLC6A4 (NM_001045 / UniProt P31645)
  // M E T T P L N S Q K (10 codones = 30 bases)
  const DEFAULT_SEQUENCE = 'ATGGAGACGACGCCCTTGAACTCCCAGAAG';

  const BASE_INFO = {
    A: { name: 'Adenina', pair: 'T', rna: 'A', bonds: 2, color: '#ef4444' },
    T: { name: 'Timina', pair: 'A', rna: 'U', bonds: 2, color: '#2563eb' },
    C: { name: 'Citosina', pair: 'G', rna: 'C', bonds: 3, color: '#10b981' },
    G: { name: 'Guanina', pair: 'C', rna: 'G', bonds: 3, color: '#f59e0b' },
    U: { name: 'Uracilo', pair: 'A', rna: 'U', bonds: 2, color: '#8b5cf6' }
  };

  // Código genético estándar (codón ARNm -> aminoácido en español)
  const CODON_TABLE = {
    AUG: { short: 'Met', name: 'Metionina (Inicio)', color: '#ef4444' },
    UUU: { short: 'Phe', name: 'Fenilalanina', color: '#0ea5e9' },
    UUC: { short: 'Phe', name: 'Fenilalanina', color: '#0ea5e9' },
    UUA: { short: 'Leu', name: 'Leucina', color: '#06b6d4' },
    UUG: { short: 'Leu', name: 'Leucina', color: '#06b6d4' },
    CUU: { short: 'Leu', name: 'Leucina', color: '#06b6d4' },
    CUC: { short: 'Leu', name: 'Leucina', color: '#06b6d4' },
    CUA: { short: 'Leu', name: 'Leucina', color: '#06b6d4' },
    CUG: { short: 'Leu', name: 'Leucina', color: '#06b6d4' },
    AUU: { short: 'Ile', name: 'Isoleucina', color: '#14b8a6' },
    AUC: { short: 'Ile', name: 'Isoleucina', color: '#14b8a6' },
    AUA: { short: 'Ile', name: 'Isoleucina', color: '#14b8a6' },
    GUU: { short: 'Val', name: 'Valina', color: '#10b981' },
    GUC: { short: 'Val', name: 'Valina', color: '#10b981' },
    GUA: { short: 'Val', name: 'Valina', color: '#10b981' },
    GUG: { short: 'Val', name: 'Valina', color: '#10b981' },
    UCU: { short: 'Ser', name: 'Serina', color: '#8b5cf6' },
    UCC: { short: 'Ser', name: 'Serina', color: '#8b5cf6' },
    UCA: { short: 'Ser', name: 'Serina', color: '#8b5cf6' },
    UCG: { short: 'Ser', name: 'Serina', color: '#8b5cf6' },
    AGU: { short: 'Ser', name: 'Serina', color: '#8b5cf6' },
    AGC: { short: 'Ser', name: 'Serina', color: '#8b5cf6' },
    CCU: { short: 'Pro', name: 'Prolina', color: '#ec4899' },
    CCC: { short: 'Pro', name: 'Prolina', color: '#ec4899' },
    CCA: { short: 'Pro', name: 'Prolina', color: '#ec4899' },
    CCG: { short: 'Pro', name: 'Prolina', color: '#ec4899' },
    ACU: { short: 'Thr', name: 'Treonina', color: '#f97316' },
    ACC: { short: 'Thr', name: 'Treonina', color: '#f97316' },
    ACA: { short: 'Thr', name: 'Treonina', color: '#f97316' },
    ACG: { short: 'Thr', name: 'Treonina', color: '#f97316' },
    GCU: { short: 'Ala', name: 'Alanina', color: '#22c55e' },
    GCC: { short: 'Ala', name: 'Alanina', color: '#22c55e' },
    GCA: { short: 'Ala', name: 'Alanina', color: '#22c55e' },
    GCG: { short: 'Ala', name: 'Alanina', color: '#22c55e' },
    UAU: { short: 'Tyr', name: 'Tirosina', color: '#a855f7' },
    UAC: { short: 'Tyr', name: 'Tirosina', color: '#a855f7' },
    CAU: { short: 'His', name: 'Histidina', color: '#3b82f6' },
    CAC: { short: 'His', name: 'Histidina', color: '#3b82f6' },
    CAA: { short: 'Gln', name: 'Glutamina', color: '#6366f1' },
    CAG: { short: 'Gln', name: 'Glutamina', color: '#6366f1' },
    AAU: { short: 'Asn', name: 'Asparagina', color: '#d946ef' },
    AAC: { short: 'Asn', name: 'Asparagina', color: '#d946ef' },
    AAA: { short: 'Lys', name: 'Lisina', color: '#2563eb' },
    AAG: { short: 'Lys', name: 'Lisina', color: '#2563eb' },
    GAU: { short: 'Asp', name: 'Ácido aspártico', color: '#e11d48' },
    GAC: { short: 'Asp', name: 'Ácido aspártico', color: '#e11d48' },
    GAA: { short: 'Glu', name: 'Ácido glutámico', color: '#f43f5e' },
    GAG: { short: 'Glu', name: 'Ácido glutámico', color: '#f43f5e' },
    UGU: { short: 'Cys', name: 'Cisteína', color: '#eab308' },
    UGC: { short: 'Cys', name: 'Cisteína', color: '#eab308' },
    UGG: { short: 'Trp', name: 'Triptófano', color: '#7c3aed' },
    CGU: { short: 'Arg', name: 'Arginina', color: '#0284c7' },
    CGC: { short: 'Arg', name: 'Arginina', color: '#0284c7' },
    CGA: { short: 'Arg', name: 'Arginina', color: '#0284c7' },
    CGG: { short: 'Arg', name: 'Arginina', color: '#0284c7' },
    AGA: { short: 'Arg', name: 'Arginina', color: '#0284c7' },
    AGG: { short: 'Arg', name: 'Arginina', color: '#0284c7' },
    GGU: { short: 'Gly', name: 'Glicina', color: '#64748b' },
    GGC: { short: 'Gly', name: 'Glicina', color: '#64748b' },
    GGA: { short: 'Gly', name: 'Glicina', color: '#64748b' },
    GGG: { short: 'Gly', name: 'Glicina', color: '#64748b' },
    UAA: { short: 'STOP', name: 'Señal de Alto (STOP)', color: '#dc2626', isStop: true },
    UAG: { short: 'STOP', name: 'Señal de Alto (STOP)', color: '#dc2626', isStop: true },
    UGA: { short: 'STOP', name: 'Señal de Alto (STOP)', color: '#dc2626', isStop: true }
  };

  // =========================================================
  // Estado global de la aplicación
  // =========================================================
  let baseReferenceSequence = getSequenceFromURL() || DEFAULT_SEQUENCE;
  let currentSequence = baseReferenceSequence.split('');
  let selectedIndex = 0;
  let isHelixView = true;
  let activeMode = 'explore'; // 'explore' | 'pair'

  // Estado del juego de emparejar
  let pairTotalCount = Math.min(12, currentSequence.length);
  let pairSolved = new Set();
  let pairCurrentIdx = 0;

  // Estado de la animación celular
  let currentCellStep = 0;
  let cellTimer = null;
  let synapseRaf = null;
  let sertLevel = 2; // 1 = baja, 2 = normal, 3 = alta

  function getSequenceFromURL() {
    try {
      const params = new URLSearchParams(window.location.search);
      const seq = (params.get('seq') || '').toUpperCase().replace(/[^ATCG]/g, '');
      if (seq.length >= 6 && seq.length % 3 === 0) {
        return seq.slice(0, 60);
      }
    } catch (_) {
      // Ignorar si no hay URLSearchParams
    }
    return null;
  }

  function dnaToRnaCodon(dnaCodon) {
    return dnaCodon.replace(/T/g, 'U');
  }

  function translateCodon(dnaCodon) {
    const rna = dnaToRnaCodon(dnaCodon);
    return CODON_TABLE[rna] || { short: '?', name: 'Desconocido', color: '#94a3b8' };
  }

  // =========================================================
  // 1. HERO: Animación 3D en Canvas de la Doble Hélice
  // =========================================================
  function initHeroHelix() {
    const canvas = document.getElementById('heroHelixCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;
    let speed = 0.022;

    canvas.addEventListener('pointerenter', () => { speed = 0.045; });
    canvas.addEventListener('pointerleave', () => { speed = 0.022; });

    function draw() {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const rungs = 14;
      const marginY = 26;
      const spacing = (h - marginY * 2) / (rungs - 1);
      const centerX = w / 2;
      const amplitude = 86;

      const ptsLeft = [];
      const ptsRight = [];

      for (let i = 0; i < rungs; i++) {
        const y = marginY + i * spacing;
        const angle = phase + i * 0.48;
        const x1 = centerX + Math.sin(angle) * amplitude;
        const x2 = centerX + Math.sin(angle + Math.PI) * amplitude;
        const depth1 = Math.cos(angle); // -1 a 1
        const depth2 = Math.cos(angle + Math.PI);
        const baseA = currentSequence[i % currentSequence.length];
        const baseB = BASE_INFO[baseA].pair;
        ptsLeft.push({ x: x1, y, depth: depth1, base: baseA });
        ptsRight.push({ x: x2, y, depth: depth2, base: baseB });
      }

      // Dibujar peldaños (pares de bases)
      for (let i = 0; i < rungs; i++) {
        const p1 = ptsLeft[i];
        const p2 = ptsRight[i];
        const midX = (p1.x + p2.x) / 2;

        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';

        ctx.strokeStyle = BASE_INFO[p1.base].color;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(midX, p1.y);
        ctx.stroke();

        ctx.strokeStyle = BASE_INFO[p2.base].color;
        ctx.beginPath();
        ctx.moveTo(midX, p2.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }

      // Dibujar esqueletos azúcar-fosfato
      function drawBackbone(points, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 4;
        ctx.beginPath();
        points.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.stroke();
      }

      drawBackbone(ptsLeft, 'rgba(148, 163, 184, 0.55)');
      drawBackbone(ptsRight, 'rgba(148, 163, 184, 0.55)');

      // Dibujar nodos ordenados por profundidad para efecto 3D real
      const allNodes = [];
      for (let i = 0; i < rungs; i++) {
        allNodes.push(ptsLeft[i], ptsRight[i]);
      }
      allNodes.sort((a, b) => a.depth - b.depth);

      for (const n of allNodes) {
        const radius = 9.5 + (n.depth + 1) * 3.2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = BASE_INFO[n.base].color;
        ctx.globalAlpha = 0.55 + (n.depth + 1) * 0.22;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.font = `700 ${Math.round(radius * 0.92)}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(n.base, n.x, n.y + 0.5);
      }

      phase += speed;
      requestAnimationFrame(draw);
    }

    draw();
  }

  // =========================================================
  // 2. EXPLORADOR DE ADN, MUTACIONES Y JUEGO DE EMPAREJAR
  // =========================================================
  const dnaLadderEl = document.getElementById('dnaLadder');
  const pairGameBarEl = document.getElementById('pairGameBar');
  const pairScoreEl = document.getElementById('pairScore');
  const pairTotalEl = document.getElementById('pairTotal');
  const pairFeedbackEl = document.getElementById('pairFeedback');
  const mutationPanelEl = document.getElementById('mutationPanel');

  function renderDNALadder() {
    dnaLadderEl.innerHTML = '';
    const numCodons = Math.floor(currentSequence.length / 3);

    for (let c = 0; c < numCodons; c++) {
      const codonStart = c * 3;
      const codonDNA = currentSequence.slice(codonStart, codonStart + 3).join('');
      const origCodonDNA = baseReferenceSequence.slice(codonStart, codonStart + 3);
      const aa = translateCodon(codonDNA);

      const group = document.createElement('div');
      group.className = 'codon-group';
      if (Math.floor(selectedIndex / 3) === c) {
        group.classList.add('active-codon');
      }
      if (codonDNA !== origCodonDNA) {
        group.classList.add('mutated-codon');
      }

      for (let offset = 0; offset < 3; offset++) {
        const idx = codonStart + offset;
        const topBase = currentSequence[idx];
        const bottomBase = BASE_INFO[topBase].pair;
        const bonds = BASE_INFO[topBase].bonds;
        const isMutated = topBase !== baseReferenceSequence[idx];

        const col = document.createElement('button');
        col.type = 'button';
        col.className = 'bp-col';
        if (idx === selectedIndex) col.classList.add('selected');
        if (isMutated) col.classList.add('mutated');

        // Desplazamiento sinusoidal para vista hélice
        if (isHelixView) {
          const waveY = Math.round(Math.sin(idx * 0.65) * 14);
          col.style.transform = `translateY(${waveY}px)`;
        }

        const idxSpan = document.createElement('span');
        idxSpan.className = 'bp-index';
        idxSpan.textContent = idx + 1;

        const topNode = document.createElement('span');
        topNode.className = `base-node base-${topBase}`;
        topNode.textContent = topBase;

        const bridge = document.createElement('span');
        bridge.className = `bp-bridge bonds-${bonds}`;
        if (bonds === 3) {
          bridge.innerHTML = '<span></span><span></span><span></span>';
        }

        const bottomNode = document.createElement('span');
        if (activeMode === 'pair' && idx < pairTotalCount && !pairSolved.has(idx)) {
          bottomNode.className = 'base-node mystery';
          if (idx === pairCurrentIdx) {
            bottomNode.classList.add('mystery-active');
          }
          bottomNode.textContent = '?';
        } else {
          bottomNode.className = `base-node base-${bottomBase}`;
          bottomNode.textContent = bottomBase;
        }

        col.append(idxSpan, topNode, bridge, bottomNode);
        col.addEventListener('click', () => {
          selectedIndex = idx;
          if (activeMode === 'pair' && idx < pairTotalCount && !pairSolved.has(idx)) {
            pairCurrentIdx = idx;
          }
          renderAllDNAViews();
        });

        group.appendChild(col);
      }

      const tag = document.createElement('span');
      tag.className = 'codon-tag';
      tag.textContent = `Codón ${c + 1} · ${aa.short}`;
      group.appendChild(tag);

      dnaLadderEl.appendChild(group);
    }
  }

  function renderInspector() {
    const idx = selectedIndex;
    const topBase = currentSequence[idx];
    const bottomBase = BASE_INFO[topBase].pair;
    const bonds = BASE_INFO[topBase].bonds;
    const codonIdx = Math.floor(idx / 3);
    const codonStart = codonIdx * 3;
    const codonDNA = currentSequence.slice(codonStart, codonStart + 3).join('');
    const codonRNA = dnaToRnaCodon(codonDNA);
    const origCodonDNA = baseReferenceSequence.slice(codonStart, codonStart + 3);

    const aaCurrent = translateCodon(codonDNA);
    const aaOrig = translateCodon(origCodonDNA);

    document.getElementById('inspPosition').textContent = `Base #${idx + 1} · Codón ${codonIdx + 1}`;

    const topSpot = document.getElementById('inspBaseTop');
    topSpot.querySelector('.letter').textContent = topBase;
    topSpot.querySelector('.letter').className = `letter base-${topBase}`;
    topSpot.querySelector('.name').textContent = BASE_INFO[topBase].name;

    const bottomSpot = document.getElementById('inspBaseBottom');
    if (activeMode === 'pair' && idx < pairTotalCount && !pairSolved.has(idx)) {
      bottomSpot.querySelector('.letter').textContent = '?';
      bottomSpot.querySelector('.letter').className = 'letter';
      bottomSpot.querySelector('.letter').style.background = '#94a3b8';
      bottomSpot.querySelector('.name').textContent = '¡Descúbrela!';
    } else {
      bottomSpot.querySelector('.letter').style.background = '';
      bottomSpot.querySelector('.letter').textContent = bottomBase;
      bottomSpot.querySelector('.letter').className = `letter base-${bottomBase}`;
      bottomSpot.querySelector('.name').textContent = BASE_INFO[bottomBase].name;
    }

    const bondsWrap = document.getElementById('inspBonds');
    bondsWrap.querySelector('.bond-lines').innerHTML = bonds === 3
      ? '<span></span><span></span><span></span>'
      : '<span></span><span></span>';
    bondsWrap.querySelector('small').textContent = `${bonds} puentes de H`;

    document.getElementById('inspCodonDNA').textContent = codonDNA;
    document.getElementById('inspCodonRNA').textContent = codonRNA;
    document.getElementById('inspAminoAcid').textContent = aaCurrent.isStop
      ? aaCurrent.name
      : `${aaCurrent.name} (${aaCurrent.short})`;

    // Resaltar botón actual de mutación
    document.querySelectorAll('#mutateButtons .base-btn').forEach(btn => {
      btn.classList.toggle('current-choice', btn.dataset.mutate === topBase);
    });

    // Evaluar estado de mutación en este codón
    const pill = document.getElementById('inspMutationStatus');
    const explain = document.getElementById('mutationExplain');

    if (codonDNA === origCodonDNA) {
      pill.className = 'mutation-pill hidden';
      if (codonIdx === 0 && codonDNA === 'ATG') {
        explain.innerHTML = 'Secuencia original de <em>SLC6A4</em>. El codón <code>ATG</code> (<code>AUG</code> en ARNm) indica al ribosoma <strong>dónde empezar</strong> a construir la proteína.';
      } else {
        explain.innerHTML = `Secuencia original de <em>SLC6A4</em>. Prueba tocar otra letra arriba para provocar una mutación y ver si cambia el aminoácido <strong>${aaCurrent.name}</strong>.`;
      }
    } else if (codonIdx === 0 && codonDNA !== 'ATG') {
      pill.className = 'mutation-pill nonsense';
      pill.textContent = 'Sin inicio';
      explain.innerHTML = `⚠️ <strong>¡Cambiaste el codón de inicio!</strong> Al cambiar <code>ATG</code> por <code>${codonDNA}</code>, el ribosoma podría no saber dónde comenzar a leer el gen.`;
    } else if (aaCurrent.isStop) {
      pill.className = 'mutation-pill nonsense';
      pill.textContent = 'Mutación STOP';
      explain.innerHTML = `🛑 <strong>¡Mutación sin sentido (STOP prematuro)!</strong> El codón <code>${codonRNA}</code> detiene la fabricación antes de tiempo y deja la proteína SERT incompleta.`;
    } else if (aaCurrent.short === aaOrig.short) {
      pill.className = 'mutation-pill silent';
      pill.textContent = 'Silenciosa';
      explain.innerHTML = `✨ <strong>¡Mutación silenciosa!</strong> Aunque cambió el ADN de <code>${origCodonDNA}</code> a <code>${codonDNA}</code>, el código genético es redundante y produce exactamente el mismo aminoácido: <strong>${aaCurrent.name}</strong>.`;
    } else {
      pill.className = 'mutation-pill missense';
      pill.textContent = 'Cambio de sentido';
      explain.innerHTML = `🧬 <strong>¡Mutación de cambio de sentido!</strong> El aminoácido cambió de <strong>${aaOrig.name}</strong> a <strong>${aaCurrent.name}</strong>. Esto podría alterar la forma o el funcionamiento de la proteína SERT.`;
    }
  }

  function renderAminoAcidChain() {
    const chainEl = document.getElementById('aminoAcidChain');
    chainEl.innerHTML = '';
    const numCodons = Math.floor(currentSequence.length / 3);
    let stopped = false;

    for (let c = 0; c < numCodons; c++) {
      const start = c * 3;
      const codonDNA = currentSequence.slice(start, start + 3).join('');
      const origDNA = baseReferenceSequence.slice(start, start + 3);
      const aa = translateCodon(codonDNA);
      const origAA = translateCodon(origDNA);

      const bead = document.createElement('button');
      bead.type = 'button';
      bead.className = 'aa-bead';
      if (Math.floor(selectedIndex / 3) === c) bead.classList.add('active');
      if (stopped) {
        bead.classList.add('after-stop');
      } else if (aa.isStop) {
        bead.classList.add('stop-codon');
        stopped = true;
      } else if (aa.short !== origAA.short) {
        bead.classList.add('changed');
      }

      bead.innerHTML = `
        <span class="aa-short">${aa.short}</span>
        <span class="aa-codon">${dnaToRnaCodon(codonDNA)}</span>
      `;
      bead.title = `Codón ${c + 1}: ${aa.name}`;
      bead.addEventListener('click', () => {
        selectedIndex = start;
        renderAllDNAViews();
      });

      chainEl.appendChild(bead);

      if (c < numCodons - 1) {
        const arrow = document.createElement('span');
        arrow.className = 'aa-arrow';
        arrow.textContent = '→';
        chainEl.appendChild(arrow);
      }
    }
  }

  function renderAllDNAViews() {
    renderDNALadder();
    renderInspector();
    renderAminoAcidChain();
    pairScoreEl.textContent = pairSolved.size;
    pairTotalEl.textContent = pairTotalCount;
  }

  function initDNAEvents() {
    // Botones de mutación
    document.querySelectorAll('#mutateButtons .base-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const newBase = btn.dataset.mutate;
        currentSequence[selectedIndex] = newBase;
        renderAllDNAViews();
      });
    });

    // Vista hélice vs escalera
    const btnHelix = document.getElementById('btnToggleHelix');
    btnHelix.addEventListener('click', () => {
      isHelixView = !isHelixView;
      btnHelix.textContent = isHelixView ? '🌀 Vista Hélice' : '🪜 Vista Escalera';
      renderDNALadder();
    });

    // Restaurar secuencia original
    document.getElementById('btnResetDNA').addEventListener('click', () => {
      currentSequence = baseReferenceSequence.split('');
      pairSolved.clear();
      pairCurrentIdx = 0;
      pairFeedbackEl.textContent = '';
      renderAllDNAViews();
    });

    // Cambiar entre Explorar y Juego de emparejar
    document.querySelectorAll('.mode-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        activeMode = tab.dataset.mode;
        document.querySelectorAll('.mode-tab').forEach(t => {
          const isAct = t === tab;
          t.classList.toggle('active', isAct);
          t.setAttribute('aria-selected', String(isAct));
        });

        if (activeMode === 'pair') {
          pairTotalCount = Math.min(12, currentSequence.length);
          pairSolved.clear();
          pairCurrentIdx = 0;
          selectedIndex = 0;
          pairGameBarEl.classList.remove('hidden');
          mutationPanelEl.classList.add('hidden');
          pairFeedbackEl.textContent = 'Recuerda la regla de Chargaff: A siempre va con T, y C siempre va con G.';
          pairFeedbackEl.style.color = '#4338ca';
        } else {
          pairGameBarEl.classList.add('hidden');
          mutationPanelEl.classList.remove('hidden');
        }
        renderAllDNAViews();
      });
    });

    // Respuestas del juego de emparejar
    document.querySelectorAll('#pairChoices .base-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (pairSolved.size >= pairTotalCount) return;
        const guess = btn.dataset.base;
        const topBase = currentSequence[pairCurrentIdx];
        const expected = BASE_INFO[topBase].pair;

        if (guess === expected) {
          pairSolved.add(pairCurrentIdx);
          pairFeedbackEl.textContent = `✅ ¡Correcto! ${topBase} se une con ${expected} (${BASE_INFO[topBase].bonds} puentes de hidrógeno).`;
          pairFeedbackEl.style.color = '#047857';

          // Buscar siguiente escalón pendiente
          let nextIdx = -1;
          for (let i = 0; i < pairTotalCount; i++) {
            if (!pairSolved.has(i)) {
              nextIdx = i;
              break;
            }
          }
          if (nextIdx !== -1) {
            pairCurrentIdx = nextIdx;
            selectedIndex = nextIdx;
          } else {
            pairFeedbackEl.textContent = '🎉 ¡Excelente! Completaste toda la cadena complementaria de ADN sin errores.';
          }
          renderAllDNAViews();
        } else {
          pairFeedbackEl.textContent = `❌ Casi... ${topBase} (${BASE_INFO[topBase].name}) no encaja con ${guess}. ¡Intenta con otra base!`;
          pairFeedbackEl.style.color = '#b91c1c';
        }
      });
    });
  }

  // =========================================================
  // 3. VIAJE CELULAR: NÚCLEO -> TRANSCRIPCIÓN -> TRADUCCIÓN -> SINAPSIS
  // =========================================================
  const CELL_STEPS = [
    {
      pill: 'Etapa 1 de 4',
      location: '📍 Interior del núcleo celular',
      title: '1. El ADN se guarda en el núcleo',
      text: 'Dentro del núcleo de cada célula están tus cromosomas. En el cromosoma 17 vive el gen SLC6A4. Como el ADN es el "manual original", la célula no lo saca del núcleo: primero lo abre suavemente como un cierre para leer el fragmento que necesita.',
      analogy: 'El núcleo es como la biblioteca donde está el libro original de recetas (ADN). No te dejan llevarte el libro entero a la cocina.',
      keywords: [
        '<strong>Núcleo:</strong> compartimento donde se protege el ADN.',
        '<strong>Cromosoma 17:</strong> "tomo" donde está guardado el gen SLC6A4.'
      ]
    },
    {
      pill: 'Etapa 2 de 4',
      location: '📍 Núcleo · Transcripción (ADN → ARNm)',
      title: '2. Transcripción: copiando el mensaje a ARNm',
      text: 'Una enzima llamada ARN polimerasa recorre el gen y fabrica una copia temporal de una sola hebra llamada ARN mensajero (ARNm). ¡Ojo! El ARN usa Uracilo (U) en lugar de Timina (T).',
      analogy: 'Es como anotar una receta en una tarjeta (ARNm) para poder sacarla de la biblioteca y llevarla a la cocina.',
      keywords: [
        '<strong>ARN polimerasa:</strong> enzima copiadora que lee el ADN.',
        '<strong>ARNm (mensajero):</strong> copia portátil que sale por los poros nucleares.'
      ]
    },
    {
      pill: 'Etapa 3 de 4',
      location: '📍 Citoplasma · Traducción en el Ribosoma',
      title: '3. Traducción: el ribosoma construye la proteína',
      text: 'El ARNm sale al citoplasma y entra a un ribosoma. El ribosoma lee el mensaje de 3 en 3 letras (codones). Cada codón llama a un ARNt que trae el aminoácido exacto, uniéndolos como cuentas de un collar hasta formar la proteína SERT.',
      analogy: 'El ribosoma es el chef en la cocina leyendo la tarjeta paso a paso y uniendo ingredientes (aminoácidos) en el orden exacto.',
      keywords: [
        '<strong>Ribosoma:</strong> fábrica celular que ensambla proteínas.',
        '<strong>Codón y ARNt:</strong> triplete de letras y molécula repartidora de aminoácidos.'
      ]
    },
    {
      pill: 'Etapa 4 de 4',
      location: '📍 Sinapsis neuronal · Proteína SERT en acción',
      title: '4. La proteína SERT regula la serotonina',
      text: 'Una vez plegada, la proteína SERT viaja a la membrana de las neuronas. Cuando una neurona libera serotonina (bolitas doradas) para enviar un mensaje, SERT actúa como una puerta recicladora que la recoge de vuelta para reutilizarla.',
      analogy: 'SERT funciona como una banda recicladora inteligente que recoge los mensajes ya leídos para que la comunicación entre neuronas sea clara y equilibrada.',
      keywords: [
        '<strong>Sinapsis:</strong> punto de comunicación entre dos neuronas.',
        '<strong>Serotonina (5-HT):</strong> neurotransmisor clave en ánimo, sueño y calma.'
      ]
    }
  ];

  function stopCellAnimations() {
    if (cellTimer) {
      clearInterval(cellTimer);
      cellTimer = null;
    }
    if (synapseRaf) {
      cancelAnimationFrame(synapseRaf);
      synapseRaf = null;
    }
  }

  function setCellStep(stepIndex, autoAnimate = true) {
    stopCellAnimations();
    currentCellStep = stepIndex;

    // Actualizar botones
    document.querySelectorAll('.cell-step').forEach((btn, idx) => {
      const active = idx === stepIndex;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    // Mostrar escena SVG correspondiente
    const baseScene = document.getElementById('sceneCellBase');
    baseScene.classList.toggle('svg-hidden', stepIndex === 3);

    for (let i = 0; i < 4; i++) {
      const el = document.getElementById(`sceneStep${i}`);
      if (el) el.classList.toggle('svg-hidden', i !== stepIndex);
    }

    // Textos descriptivos
    const info = CELL_STEPS[stepIndex];
    document.getElementById('cellLocationBadge').textContent = info.location;
    document.getElementById('cellStepPill').textContent = info.pill;
    document.getElementById('cellStepTitle').textContent = info.title;
    document.getElementById('cellStepText').textContent = info.text;
    document.getElementById('cellAnalogy').textContent = info.analogy;
    document.getElementById('cellKeywords').innerHTML = info.keywords.map(k => `<li>${k}</li>`).join('');

    const synControl = document.getElementById('synapseControl');
    synControl.classList.toggle('hidden', stepIndex !== 3);

    const nextBtn = document.getElementById('btnCellNext');
    nextBtn.textContent = stepIndex === 3 ? 'Volver al paso 1 ↺' : 'Siguiente →';

    if (autoAnimate) {
      runCellStepAnimation(stepIndex);
    }
  }

  function runCellStepAnimation(stepIndex) {
    stopCellAnimations();
    const liveSeq = document.getElementById('cellLiveSequence');
    const seqStr = currentSequence.join('');
    const rnaStr = dnaToRnaCodon(seqStr);

    if (stepIndex === 0) {
      liveSeq.innerHTML = `ADN (5'→3'): <span style="color:#93c5fd">${seqStr.slice(0, 18)}...</span> · Protegido dentro del núcleo.`;
      return;
    }

    if (stepIndex === 1) {
      // Animación de transcripción base por base
      const group = document.getElementById('transcriptionBasesGroup');
      group.innerHTML = '';
      let i = 0;
      const limit = Math.min(15, rnaStr.length);

      function tick() {
        const currentRna = rnaStr.slice(0, i + 1);
        const lastBase = rnaStr[i];
        const isU = lastBase === 'U';

        liveSeq.innerHTML = `Copiando ARNm (5'→3'): <span style="color:#c4b5fd">${currentRna}</span> ${isU ? '<span style="color:#fbbf24">← ¡T reemplazada por U!</span>' : ''}`;

        // Renderizar las últimas 7 bases copiadas viajando sobre la hebra de ARNm
        group.innerHTML = '';
        const windowStart = Math.max(0, i - 6);
        for (let b = windowStart; b <= i; b++) {
          const letter = rnaStr[b];
          const posFromTip = i - b;
          const x = 258 + posFromTip * 32;
          const y = 205;
          const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          circle.setAttribute('cx', x);
          circle.setAttribute('cy', y);
          circle.setAttribute('r', '13');
          circle.setAttribute('fill', BASE_INFO[letter].color);
          circle.setAttribute('stroke', '#ffffff');
          circle.setAttribute('stroke-width', '2');

          const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          txt.setAttribute('x', x);
          txt.setAttribute('y', y + 4);
          txt.setAttribute('text-anchor', 'middle');
          txt.setAttribute('fill', '#ffffff');
          txt.setAttribute('font-size', '12');
          txt.setAttribute('font-weight', '700');
          txt.textContent = letter;

          g.append(circle, txt);
          group.appendChild(g);
        }

        i++;
        if (i >= limit) {
          clearInterval(cellTimer);
          cellTimer = null;
          liveSeq.innerHTML = `✅ ARNm listo: <span style="color:#c4b5fd">${rnaStr.slice(0, limit)}...</span> · Saliendo por el poro nuclear hacia el ribosoma.`;
        }
      }

      tick();
      cellTimer = setInterval(tick, 420);
      return;
    }

    if (stepIndex === 2) {
      // Animación de traducción codón por codón en el ribosoma
      const nascentGroup = document.getElementById('nascentProteinGroup');
      const riboCodonText = document.getElementById('riboCodonText');
      const trnaAaCircle = document.getElementById('trnaAaCircle');
      const trnaAaLabel = document.getElementById('trnaAaLabel');
      const trnaGroup = document.getElementById('trnaGroup');

      nascentGroup.innerHTML = '';
      const totalCodons = Math.min(7, Math.floor(seqStr.length / 3));
      let c = 0;
      const builtAAs = [];

      function tickCodon() {
        const codonDNA = seqStr.slice(c * 3, c * 3 + 3);
        const codonRNA = dnaToRnaCodon(codonDNA);
        const aa = translateCodon(codonDNA);

        riboCodonText.textContent = codonRNA;
        trnaAaCircle.setAttribute('fill', aa.color);
        trnaAaLabel.textContent = aa.short;

        // Pequeño efecto de acople del ARNt
        trnaGroup.setAttribute('transform', 'translate(490, 126)');
        setTimeout(() => {
          trnaGroup.setAttribute('transform', 'translate(490, 96)');
        }, 320);

        builtAAs.push(aa);
        liveSeq.innerHTML = `Codón <span style="color:#c4b5fd">${codonRNA}</span> → <strong style="color:#34d399">${aa.name}</strong> · Cadena: ${builtAAs.map(x => x.short).join(' - ')}`;

        // Dibujar cuentas de la proteína naciente saliendo hacia la izquierda/arriba del ribosoma
        nascentGroup.innerHTML = '';
        builtAAs.forEach((item, idx) => {
          const cx = 425 - idx * 24;
          const cy = 128 - Math.sin(idx * 0.9) * 16;
          if (idx > 0) {
            const prevX = 425 - (idx - 1) * 24;
            const prevY = 128 - Math.sin((idx - 1) * 0.9) * 16;
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', prevX);
            line.setAttribute('y1', prevY);
            line.setAttribute('x2', cx);
            line.setAttribute('y2', cy);
            line.setAttribute('stroke', '#334155');
            line.setAttribute('stroke-width', '3');
            nascentGroup.appendChild(line);
          }

          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          circle.setAttribute('cx', cx);
          circle.setAttribute('cy', cy);
          circle.setAttribute('r', '14');
          circle.setAttribute('fill', item.color);
          circle.setAttribute('stroke', '#ffffff');
          circle.setAttribute('stroke-width', '2');

          const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
          text.setAttribute('x', cx);
          text.setAttribute('y', cy + 4);
          text.setAttribute('text-anchor', 'middle');
          text.setAttribute('fill', '#ffffff');
          text.setAttribute('font-size', '9.5');
          text.setAttribute('font-weight', '700');
          text.textContent = item.short;

          nascentGroup.append(circle, text);
        });

        c++;
        if (c >= totalCodons || aa.isStop) {
          clearInterval(cellTimer);
          cellTimer = null;
          liveSeq.innerHTML = `✅ ¡Proteína ensamblada! (${builtAAs.map(x => x.short).join(' - ')}...) Lista para plegarse e ir a la neurona.`;
        }
      }

      tickCodon();
      cellTimer = setInterval(tickCodon, 950);
      return;
    }

    if (stepIndex === 3) {
      // Animación continua de serotonina en la sinapsis con bombas SERT
      const container = document.getElementById('serotoninParticles');
      container.innerHTML = '';

      const particles = [];
      const count = 12;

      for (let i = 0; i < count; i++) {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('r', '6.5');
        circle.setAttribute('fill', '#fbbf24');
        circle.setAttribute('stroke', '#fef3c7');
        circle.setAttribute('stroke-width', '1.5');
        container.appendChild(circle);

        particles.push({
          el: circle,
          x: 240 + Math.random() * 170,
          y: 120 + Math.random() * 160,
          vx: 0.7 + Math.random() * 0.6,
          vy: (Math.random() - 0.5) * 0.8,
          state: i % 2 === 0 ? 'crossing' : 'recycling', // crossing -> receptor -> recycling via SERT
          pumpY: i % 2 === 0 ? 130 : 270
        });
      }

      function animateSynapse() {
        const recycleSpeed = sertLevel === 1 ? 0.55 : sertLevel === 2 ? 1.25 : 2.3;
        let inCleft = 0;

        for (const p of particles) {
          if (p.state === 'crossing') {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < 110 || p.y > 290) p.vy *= -1;
            if (p.x >= 412) {
              // Toca receptor y luego queda libre para ser reciclada por SERT
              p.state = 'waiting';
              p.waitFrames = sertLevel === 1 ? 75 : sertLevel === 2 ? 32 : 10;
            }
          } else if (p.state === 'waiting') {
            p.x += (Math.random() - 0.5) * 1.1;
            p.y += (Math.random() - 0.5) * 1.1;
            p.waitFrames--;
            if (p.waitFrames <= 0) {
              p.state = 'recycling';
            }
          } else if (p.state === 'recycling') {
            // Dirigirse hacia la proteína SERT (x = 316, y = pumpY)
            const dx = 250 - p.x;
            const dy = p.pumpY - p.y;
            const dist = Math.hypot(dx, dy) || 1;
            p.x += (dx / dist) * recycleSpeed;
            p.y += (dy / dist) * recycleSpeed;
            if (p.x <= 265) {
              // Reciclada y lista para liberarse de nuevo
              p.x = 295;
              p.y = 195 + (Math.random() - 0.5) * 35;
              p.state = 'crossing';
            }
          }

          if (p.x > 325 && p.x < 420) inCleft++;
          p.el.setAttribute('cx', p.x.toFixed(1));
          p.el.setAttribute('cy', p.y.toFixed(1));
        }

        liveSeq.innerHTML = `Sinapsis activa · Moléculas de serotonina comunicando ahora: <strong style="color:#fbbf24">${inCleft}</strong> · Bombas SERT trabajando.`;
        synapseRaf = requestAnimationFrame(animateSynapse);
      }

      animateSynapse();
    }
  }

  function initCellEvents() {
    document.querySelectorAll('.cell-step').forEach(btn => {
      btn.addEventListener('click', () => {
        setCellStep(Number(btn.dataset.step), true);
      });
    });

    document.getElementById('btnCellPlay').addEventListener('click', () => {
      runCellStepAnimation(currentCellStep);
    });

    document.getElementById('btnCellNext').addEventListener('click', () => {
      const next = (currentCellStep + 1) % 4;
      setCellStep(next, true);
    });

    const slider = document.getElementById('sertActivitySlider');
    const levelText = document.getElementById('sertLevelText');
    const descText = document.getElementById('sertEffectDesc');

    slider.addEventListener('input', () => {
      sertLevel = Number(slider.value);
      if (sertLevel === 1) {
        levelText.textContent = 'Baja recaptura';
        descText.textContent = 'La serotonina permanece más tiempo en el espacio sináptico estimulando a la neurona receptora antes de ser reciclada.';
      } else if (sertLevel === 2) {
        levelText.textContent = 'Equilibrada';
        descText.textContent = 'La proteína SERT recicla la serotonina a un ritmo balanceado para que la señal entre neuronas dure justo lo necesario.';
      } else {
        levelText.textContent = 'Alta recaptura';
        descText.textContent = 'Las proteínas SERT recogen la serotonina muy rápido, haciendo que la señal en la sinapsis sea más breve.';
      }
    });
  }

  // =========================================================
  // 4. EDICIÓN GENÉTICA CON CRISPR/Cas9 (CORTE + REPARACIÓN NHEJ)
  // =========================================================
  let crisprTimers = [];
  let crisprIsAnimating = false;
  let lastCrisprEventIdx = -1;

  function clearCrisprTimers() {
    crisprTimers.forEach(t => clearTimeout(t));
    crisprTimers = [];
  }

  function formatCodons(seq) {
    return (seq.match(/.{1,3}/g) || []).join(' ');
  }

  function translateSequence(seq) {
    const out = [];
    const total = Math.floor(seq.length / 3);
    for (let i = 0; i < total; i++) {
      const codon = seq.slice(i * 3, i * 3 + 3);
      out.push({ codon, ...translateCodon(codon) });
    }
    return out;
  }

  function setCrisprPhaseUI(phaseIdx) {
    document.querySelectorAll('.c-phase').forEach((el, i) => {
      el.classList.remove('active', 'done');
      if (i < phaseIdx) el.classList.add('done');
      else if (i === phaseIdx) el.classList.add('active');
    });
  }

  // Renderiza la doble hélice en el SVG de CRISPR dividida en mitad izquierda y derecha
  function renderCrisprHelixSVG(displaySeq, cutPosInWindow, highlightIndices = new Set(), isMutated = false) {
    const leftGroup = document.getElementById('crisprDnaLeft');
    const rightGroup = document.getElementById('crisprDnaRight');
    if (!leftGroup || !rightGroup) return;

    leftGroup.innerHTML = '';
    rightGroup.innerHTML = '';

    const len = displaySeq.length;
    const spacing = 36;
    const totalW = (len - 1) * spacing;
    const startX = (680 - totalW) / 2;
    const topY = 128;
    const botY = 192;

    function buildHalf(container, fromIdx, toIdx) {
      if (fromIdx >= toIdx) return;
      const xStart = startX + fromIdx * spacing - 14;
      const xEnd = startX + (toIdx - 1) * spacing + 14;

      // Esqueletos superior e inferior
      const topBar = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      topBar.setAttribute('x1', xStart);
      topBar.setAttribute('y1', topY);
      topBar.setAttribute('x2', xEnd);
      topBar.setAttribute('y2', topY);
      topBar.setAttribute('stroke', '#64748b');
      topBar.setAttribute('stroke-width', '5');
      topBar.setAttribute('stroke-linecap', 'round');

      const botBar = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      botBar.setAttribute('x1', xStart);
      botBar.setAttribute('y1', botY);
      botBar.setAttribute('x2', xEnd);
      botBar.setAttribute('y2', botY);
      botBar.setAttribute('stroke', '#64748b');
      botBar.setAttribute('stroke-width', '5');
      botBar.setAttribute('stroke-linecap', 'round');

      container.append(topBar, botBar);

      for (let i = fromIdx; i < toIdx; i++) {
        const base = displaySeq[i];
        const comp = BASE_INFO[base] ? BASE_INFO[base].pair : 'A';
        const cx = startX + i * spacing;
        const isHi = highlightIndices.has(i);

        // Enlace entre bases
        const rung = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        rung.setAttribute('x1', cx);
        rung.setAttribute('y1', topY + 12);
        rung.setAttribute('x2', cx);
        rung.setAttribute('y2', botY - 12);
        rung.setAttribute('stroke', isHi ? '#fbbf24' : '#475569');
        rung.setAttribute('stroke-width', isHi ? '3.5' : '2.5');
        rung.setAttribute('stroke-dasharray', '4 3');
        container.appendChild(rung);

        // Resaltado del sitio PAM (las 3 bases previas al corte: CCC / GGG)
        if (!isMutated && i >= cutPosInWindow - 3 && i < cutPosInWindow) {
          const pamBox = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          pamBox.setAttribute('x', cx - 15);
          pamBox.setAttribute('y', botY - 16);
          pamBox.setAttribute('width', '30');
          pamBox.setAttribute('height', '32');
          pamBox.setAttribute('rx', '8');
          pamBox.setAttribute('fill', 'none');
          pamBox.setAttribute('stroke', '#fbbf24');
          pamBox.setAttribute('stroke-width', '2');
          container.appendChild(pamBox);
        }

        // Base superior
        const topRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        topRect.setAttribute('x', cx - 12);
        topRect.setAttribute('y', topY - 12);
        topRect.setAttribute('width', '24');
        topRect.setAttribute('height', '24');
        topRect.setAttribute('rx', '7');
        topRect.setAttribute('fill', BASE_INFO[base] ? BASE_INFO[base].color : '#f59e0b');
        topRect.setAttribute('stroke', isHi ? '#fef08a' : '#ffffff');
        topRect.setAttribute('stroke-width', isHi ? '2.5' : '1.4');

        const topTxt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        topTxt.setAttribute('x', cx);
        topTxt.setAttribute('y', topY + 4);
        topTxt.setAttribute('text-anchor', 'middle');
        topTxt.setAttribute('fill', '#ffffff');
        topTxt.setAttribute('font-size', '12');
        topTxt.setAttribute('font-weight', '700');
        topTxt.setAttribute('font-family', 'JetBrains Mono, monospace');
        topTxt.textContent = base;

        // Base inferior
        const botRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        botRect.setAttribute('x', cx - 12);
        botRect.setAttribute('y', botY - 12);
        botRect.setAttribute('width', '24');
        botRect.setAttribute('height', '24');
        botRect.setAttribute('rx', '7');
        botRect.setAttribute('fill', BASE_INFO[comp] ? BASE_INFO[comp].color : '#94a3b8');
        botRect.setAttribute('stroke', isHi ? '#fef08a' : '#ffffff');
        botRect.setAttribute('stroke-width', isHi ? '2.5' : '1.4');

        const botTxt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        botTxt.setAttribute('x', cx);
        botTxt.setAttribute('y', botY + 4);
        botTxt.setAttribute('text-anchor', 'middle');
        botTxt.setAttribute('fill', '#ffffff');
        botTxt.setAttribute('font-size', '12');
        botTxt.setAttribute('font-weight', '700');
        botTxt.setAttribute('font-family', 'JetBrains Mono, monospace');
        botTxt.textContent = comp;

        container.append(topRect, topTxt, botRect, botTxt);
      }
    }

    buildHalf(leftGroup, 0, cutPosInWindow);
    buildHalf(rightGroup, cutPosInWindow, len);
  }

  function renderProteinSvgVisual(status) {
    if (status === 'canonical') {
      return `
        <svg viewBox="0 0 180 62" class="mini-protein-svg" aria-hidden="true">
          <rect x="6" y="22" width="168" height="18" rx="6" fill="#cbd5e1" opacity="0.55" />
          <path d="M 55 8 C 66 8 66 54 78 54 C 90 54 90 8 102 8 C 114 8 114 54 126 54" fill="none" stroke="#10b981" stroke-width="7" stroke-linecap="round" />
          <circle cx="90" cy="31" r="6" fill="#fbbf24" />
        </svg>`;
    }
    if (status === 'truncated') {
      return `
        <svg viewBox="0 0 180 62" class="mini-protein-svg" aria-hidden="true">
          <rect x="6" y="22" width="168" height="18" rx="6" fill="#cbd5e1" opacity="0.45" />
          <path d="M 50 12 C 62 12 62 48 76 48" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round" />
          <line x1="88" y1="20" x2="108" y2="42" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" />
          <line x1="108" y1="20" x2="88" y2="42" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" />
          <circle cx="136" cy="14" r="5" fill="#fbbf24" opacity="0.7" />
          <circle cx="150" cy="24" r="5" fill="#fbbf24" opacity="0.7" />
        </svg>`;
    }
    // misfolded / altered
    return `
      <svg viewBox="0 0 180 62" class="mini-protein-svg" aria-hidden="true">
        <rect x="6" y="22" width="168" height="18" rx="6" fill="#cbd5e1" opacity="0.45" />
        <path d="M 48 16 Q 68 56 84 22 T 118 46 Q 134 10 144 34" fill="none" stroke="#f59e0b" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="10 4" />
        <circle cx="150" cy="14" r="5" fill="#fbbf24" opacity="0.8" />
      </svg>`;
  }

  function renderCrisprAASequenceHTML(editedAAs, canonicalAAs) {
    const parts = [];
    for (let i = 0; i < editedAAs.length; i++) {
      const item = editedAAs[i];
      const orig = canonicalAAs[i];
      if (item.isStop) {
        parts.push('<span class="aa-stop-pill">STOP ❌</span>');
        break;
      }
      if (!orig || item.short !== orig.short) {
        parts.push(`<span class="aa-diff">${item.short}</span>`);
      } else {
        parts.push(item.short);
      }
    }
    return parts.join('-');
  }

  function generateRandomNHEJOutcome(origSeq, cutIdx) {
    const left = origSeq.slice(0, cutIdx);
    const right = origSeq.slice(cutIdx);
    const randomBase = () => ['A', 'T', 'C', 'G'][Math.floor(Math.random() * 4)];

    const scenarios = [
      () => {
        // Deleción -1 pb (en SLC6A4 genera STOP prematuro inmediato)
        const delBase = right[0] || 'T';
        const edited = left + right.slice(1);
        return {
          type: 'Deleción (-1 base) · Frameshift',
          shortLabel: `Deleción -1 pb (${delBase})`,
          editedSeq: edited,
          seqHTML: `${formatCodons(left)} <span class="seq-del">${delBase}</span><span class="seq-shift">${formatCodons(right.slice(1))}</span>`,
          highlightOffsets: [0]
        };
      },
      () => {
        // Inserción +1 pb (corrimiento del marco de lectura)
        const ins = randomBase();
        const edited = left + ins + right;
        return {
          type: `Inserción (+1 base: ${ins}) · Frameshift`,
          shortLabel: `Inserción +1 pb (+${ins})`,
          editedSeq: edited,
          seqHTML: `${formatCodons(left)} <span class="seq-ins">+${ins}</span> <span class="seq-shift">${formatCodons(right)}</span>`,
          highlightOffsets: [0]
        };
      },
      () => {
        // Deleción -2 pb (corrimiento del marco de lectura)
        const del = right.slice(0, 2);
        const edited = left + right.slice(2);
        return {
          type: `Deleción (-2 bases: ${del}) · Frameshift`,
          shortLabel: `Deleción -2 pb (-${del})`,
          editedSeq: edited,
          seqHTML: `${formatCodons(left)} <span class="seq-del">${del}</span><span class="seq-shift">${formatCodons(right.slice(2))}</span>`,
          highlightOffsets: [0]
        };
      },
      () => {
        // Inserción +2 pb (TA -> suele generar STOP o corrimiento severo)
        const ins = 'TA';
        const edited = left + ins + right;
        return {
          type: `Inserción (+2 bases: ${ins}) · Frameshift`,
          shortLabel: `Inserción +2 pb (+${ins})`,
          editedSeq: edited,
          seqHTML: `${formatCodons(left)} <span class="seq-ins">+${ins}</span> <span class="seq-shift">${formatCodons(right)}</span>`,
          highlightOffsets: [0, 1]
        };
      },
      () => {
        // Deleción de 1 codón completo (-3 pb) -> pérdida de aminoácido
        const del = right.slice(0, 3);
        const edited = left + right.slice(3);
        return {
          type: `Deleción (-3 bases: ${del}) · Pérdida de aminoácido`,
          shortLabel: `Deleción -3 pb (-${del})`,
          editedSeq: edited,
          seqHTML: `${formatCodons(left)} <span class="seq-del">${del}</span> ${formatCodons(right.slice(3))}`,
          highlightOffsets: [0]
        };
      }
    ];

    let idx = Math.floor(Math.random() * scenarios.length);
    if (idx === lastCrisprEventIdx) {
      idx = (idx + 1) % scenarios.length;
    }
    lastCrisprEventIdx = idx;
    return scenarios[idx]();
  }

  function resetCrisprLab() {
    clearCrisprTimers();
    crisprIsAnimating = false;

    const origSeq = baseReferenceSequence;
    const cutIdx = Math.min(15, Math.floor(origSeq.length / 2));
    const winStart = Math.max(0, cutIdx - 8);
    const displaySeq = origSeq.slice(winStart, winStart + 16);
    const cutPosInWindow = cutIdx - winStart;

    renderCrisprHelixSVG(displaySeq, cutPosInWindow, new Set(), false);

    const cas9 = document.getElementById('crisprSvg').querySelector('#cas9Complex');
    const scissors = document.getElementById('cas9ScissorsIcon');
    const leftG = document.getElementById('crisprDnaLeft');
    const rightG = document.getElementById('crisprDnaRight');
    const flash = document.getElementById('crisprCutFlash');
    const repairGlow = document.getElementById('crisprRepairGlow');

    cas9.setAttribute('transform', 'translate(80, -90)');
    cas9.setAttribute('opacity', '0');
    scissors.setAttribute('opacity', '0');
    leftG.setAttribute('transform', 'translate(0, 0)');
    rightG.setAttribute('transform', 'translate(0, 0)');
    flash.setAttribute('opacity', '0');
    repairGlow.setAttribute('opacity', '0');

    setCrisprPhaseUI(0);

    const badge = document.getElementById('crisprStatusBadge');
    badge.className = 'crispr-badge ready';
    badge.textContent = '🧬 Gen SLC6A4 intacto (canónico)';

    document.getElementById('crisprBottomCaption').textContent =
      'Presiona "✂️ Cortar con CRISPR/Cas9" para guiar a Cas9 hacia el gen SLC6A4.';

    document.getElementById('crisprSeqOrig').textContent = formatCodons(origSeq);
    document.getElementById('crisprSeqEdited').textContent = formatCodons(origSeq);

    const canonicalAAs = translateSequence(origSeq);
    const canonicalText = canonicalAAs.map(a => a.short).join('-');
    document.getElementById('crisprCanonicalAA').textContent = canonicalText;
    document.getElementById('crisprEditedAA').textContent = canonicalText;

    document.getElementById('crisprEventTag').textContent = 'Estado inicial';
    document.getElementById('crisprEventTitle').textContent = 'Proteína SERT canónica (funcional)';
    document.getElementById('crisprEventDesc').innerHTML =
      'Antes del corte, las instrucciones de <em>SLC6A4</em> están completas y en el marco de lectura correcto. La célula fabrica la proteína canónica <strong>SERT</strong> que recicla serotonina en equilibrio.';

    const editedBox = document.getElementById('crisprEditedProteinBox');
    editedBox.className = 'protein-state-box edited';
    document.getElementById('crisprEditedProteinHeading').textContent = '🧬 Resultado tras CRISPR';
    const st = document.getElementById('crisprEditedStatus');
    st.className = 'pstate-badge neutral';
    st.textContent = 'Sin cortes aún';
    document.getElementById('crisprEditedVisual').innerHTML = renderProteinSvgVisual('canonical');

    document.getElementById('crisprFunctionText').textContent =
      'En el laboratorio, "apagar" un gen con CRISPR/Cas9 (knockout) permite descubrir exactamente su función: si al alterar SLC6A4 la proteína SERT deja de reciclar serotonina, confirmamos su papel en la comunicación neuronal.';

    document.getElementById('btnCrisprRetryRandom').classList.add('hidden');
    document.getElementById('btnCrisprCut').disabled = false;
  }

  function runCrisprAnimation() {
    if (crisprIsAnimating) return;
    resetCrisprLab();
    crisprIsAnimating = true;

    const btnCut = document.getElementById('btnCrisprCut');
    btnCut.disabled = true;

    const origSeq = baseReferenceSequence;
    const cutIdx = Math.min(15, Math.floor(origSeq.length / 2));
    const winStart = Math.max(0, cutIdx - 8);
    const cutPosInWindow = cutIdx - winStart;

    const cas9 = document.getElementById('cas9Complex');
    const scissors = document.getElementById('cas9ScissorsIcon');
    const leftG = document.getElementById('crisprDnaLeft');
    const rightG = document.getElementById('crisprDnaRight');
    const flash = document.getElementById('crisprCutFlash');
    const repairGlow = document.getElementById('crisprRepairGlow');
    const badge = document.getElementById('crisprStatusBadge');
    const caption = document.getElementById('crisprBottomCaption');

    // Fase 1 (0 ms): Cas9 + ARN guía localizan la secuencia diana junto al PAM
    setCrisprPhaseUI(1);
    badge.className = 'crispr-badge cutting';
    badge.textContent = '🎯 Cas9 localizando sitio diana + PAM...';
    caption.textContent = 'El ARN guía (rosa) reconoce la secuencia exacta del gen SLC6A4 junto al sitio PAM.';

    crisprTimers.push(setTimeout(() => {
      cas9.setAttribute('opacity', '1');
      cas9.setAttribute('transform', 'translate(322, 160)');
    }, 80));

    // Fase 2 (1100 ms): ¡Corte doble (DSB)! Ambas cadenas se rompen y separan
    crisprTimers.push(setTimeout(() => {
      setCrisprPhaseUI(2);
      badge.textContent = '✂️ ¡Corte en ambas cadenas del ADN!';
      caption.textContent = 'Las tijeras moleculares de Cas9 rompen las dos hebras del ADN (rotura de doble cadena).';
      scissors.setAttribute('opacity', '1');
      flash.setAttribute('opacity', '1');
      leftG.setAttribute('transform', 'translate(-24, 0)');
      rightG.setAttribute('transform', 'translate(24, 0)');
    }, 1150));

    // Fase 3 (2350 ms): Cas9 se retira y entra la reparación de emergencia NHEJ con mutación aleatoria
    crisprTimers.push(setTimeout(() => {
      setCrisprPhaseUI(3);
      cas9.setAttribute('transform', 'translate(540, -90)');
      cas9.setAttribute('opacity', '0');
      flash.setAttribute('opacity', '0');

      const outcome = generateRandomNHEJOutcome(origSeq, cutIdx);
      document.getElementById('crisprRepairSvgLabel').textContent = `🔧 NHEJ: ${outcome.shortLabel}`;
      repairGlow.setAttribute('opacity', '1');

      badge.className = 'crispr-badge repaired';
      badge.textContent = `🔧 Reparación NHEJ (${outcome.shortLabel})`;
      caption.textContent = 'La célula pega el ADN con prisa (NHEJ), pero introduce un error aleatorio en el código.';

      // Mostrar ADN reparado con los extremos unidos de nuevo y bases mutadas resaltadas
      const newWindow = outcome.editedSeq.slice(winStart, winStart + 16);
      const hiSet = new Set(outcome.highlightOffsets.map(o => cutPosInWindow + o));
      renderCrisprHelixSVG(newWindow, cutPosInWindow, hiSet, true);
      leftG.setAttribute('transform', 'translate(0, 0)');
      rightG.setAttribute('transform', 'translate(0, 0)');

      // Actualizar comparación de secuencias y proteínas
      document.getElementById('crisprSeqEdited').innerHTML = outcome.seqHTML;

      const canonicalAAs = translateSequence(origSeq);
      const editedAAs = translateSequence(outcome.editedSeq);
      const hasEarlyStop = editedAAs.some(a => a.isStop);

      document.getElementById('crisprEditedAA').innerHTML = renderCrisprAASequenceHTML(editedAAs, canonicalAAs);

      const editedBox = document.getElementById('crisprEditedProteinBox');
      const st = document.getElementById('crisprEditedStatus');
      const evtTag = document.getElementById('crisprEventTag');
      const evtTitle = document.getElementById('crisprEventTitle');
      const evtDesc = document.getElementById('crisprEventDesc');
      const fnText = document.getElementById('crisprFunctionText');

      evtTag.textContent = outcome.type;

      if (hasEarlyStop) {
        editedBox.className = 'protein-state-box edited broken';
        document.getElementById('crisprEditedProteinHeading').textContent = '❌ Proteína SERT truncada';
        st.className = 'pstate-badge danger';
        st.textContent = 'No funcional (Knockout)';
        document.getElementById('crisprEditedVisual').innerHTML = renderProteinSvgVisual('truncated');
        evtTitle.textContent = '¡Dejó de ser la proteína canónica SERT!';
        evtDesc.innerHTML =
          'El error al reparar el corte corrió la lectura de 3 en 3 letras y apareció una señal de <strong>STOP prematura</strong>. El ribosoma se detiene demasiado pronto y la proteína queda incompleta.';
        fnText.textContent =
          'Sin una proteína SERT completa en la membrana neuronal, la serotonina ya no se recicla normalmente en la sinapsis. La función original del gen quedó interrumpida.';
      } else {
        editedBox.className = 'protein-state-box edited altered';
        document.getElementById('crisprEditedProteinHeading').textContent = '⚠️ Proteína SERT alterada';
        st.className = 'pstate-badge warn';
        st.textContent = 'Plegamiento / función alterada';
        document.getElementById('crisprEditedVisual').innerHTML = renderProteinSvgVisual('altered');
        evtTitle.textContent = '¡La proteína perdió su forma canónica!';
        evtDesc.innerHTML =
          'La reparación aleatoria cambió los aminoácidos a partir del punto de corte (o eliminó un aminoácido clave). Como la forma 3D de una proteína depende de su secuencia, <strong>SERT se pliega mal</strong>.';
        fnText.textContent =
          'Una proteína SERT mal plegada no logra anclarse bien ni transportar la serotonina con eficacia, alterando el equilibrio de señales entre neuronas.';
      }

      document.getElementById('btnCrisprRetryRandom').classList.remove('hidden');
    }, 2350));

    // Ocultar halo de reparación y habilitar botón de nuevo
    crisprTimers.push(setTimeout(() => {
      repairGlow.setAttribute('opacity', '0');
      caption.textContent = '¡Listo! Pulsa "🎲 Probar otra reparación aleatoria" para ver cómo cada reparación genera una mutación distinta.';
      crisprIsAnimating = false;
      btnCut.disabled = false;
    }, 3700));
  }

  function initCrisprEvents() {
    resetCrisprLab();
    document.getElementById('btnCrisprCut').addEventListener('click', runCrisprAnimation);
    document.getElementById('btnCrisprRetryRandom').addEventListener('click', runCrisprAnimation);
    document.getElementById('btnCrisprReset').addEventListener('click', resetCrisprLab);
  }

  // =========================================================
  // 5. RETO QUIZ PARA SECUNDARIA
  // =========================================================
  const QUIZ_QUESTIONS = [
    {
      q: 'En tu maqueta de ADN, si una cadena tiene la letra Adenina (A), ¿con qué base se empareja siempre enfrente?',
      options: ['Citosina (C)', 'Timina (T)', 'Guanina (G)', 'Uracilo (U)'],
      answer: 1,
      explain: '¡Exacto! En el ADN, la Adenina (A) siempre forma pareja con la Timina (T) mediante 2 puentes de hidrógeno.'
    },
    {
      q: 'Durante la transcripción (cuando se copia el gen a ARNm), ¿qué letra reemplaza a la Timina (T)?',
      options: ['Uracilo (U)', 'Guanina (G)', 'Adenina (A)', 'No cambia ninguna letra'],
      answer: 0,
      explain: '¡Muy bien! El ARN no tiene Timina (T); en su lugar utiliza Uracilo (U), por eso ATG se copia como AUG.'
    },
    {
      q: '¿Qué estructura de la célula lee el ARNm de 3 en 3 letras para fabricar la proteína SERT?',
      options: ['La membrana celular', 'La mitocondria', 'El ribosoma', 'El poro nuclear'],
      answer: 2,
      explain: '¡Correcto! El ribosoma es la fábrica celular que traduce cada codón (3 letras) en un aminoácido.'
    },
    {
      q: 'Cuando CRISPR/Cas9 corta el ADN y la célula lo repara con prisa (NHEJ), ¿qué suele ocurrir?',
      options: [
        'Se introducen errores aleatorios (inserciones o deleciones) que alteran o interrumpen la proteína.',
        'El ADN desaparece del núcleo para siempre.',
        'La proteína se vuelve el doble de rápida automáticamente.',
        'La célula cambia el ADN por grasa.'
      ],
      answer: 0,
      explain: '¡Exacto! La reparación de emergencia (NHEJ) suele añadir o borrar bases al azar, corriendo el marco de lectura y alterando la función de la proteína canónica.'
    },
    {
      q: '¿Cuál es la verdad científica sobre el "gen de la felicidad" (SLC6A4)?',
      options: [
        'Solo las personas siempre felices tienen este gen.',
        'Si lo tienes, nunca puedes sentirte triste.',
        'Todos lo tenemos: ayuda a regular la serotonina, pero la felicidad depende de muchos genes y de tu entorno.',
        'Sirve únicamente para darle color a los ojos.'
      ],
      answer: 2,
      explain: '¡Brillante! Ningún gen por sí solo decide tu felicidad: SLC6A4 regula la serotonina, y tu bienestar resulta de muchos genes junto con tus hábitos y experiencias.'
    }
  ];

  let quizIdx = 0;
  let quizScore = 0;

  function renderQuizQuestion() {
    const qObj = QUIZ_QUESTIONS[quizIdx];
    document.getElementById('quizCounter').textContent = `Pregunta ${quizIdx + 1} de ${QUIZ_QUESTIONS.length}`;
    document.getElementById('quizProgressFill').style.width = `${((quizIdx + 1) / QUIZ_QUESTIONS.length) * 100}%`;
    document.getElementById('quizQuestion').textContent = qObj.q;

    const optionsEl = document.getElementById('quizOptions');
    const feedbackEl = document.getElementById('quizFeedback');
    const nextBtn = document.getElementById('btnQuizNext');

    optionsEl.innerHTML = '';
    feedbackEl.className = 'quiz-feedback hidden';
    nextBtn.classList.add('hidden');

    qObj.options.forEach((optText, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        const allBtns = optionsEl.querySelectorAll('.quiz-option');
        allBtns.forEach(b => (b.disabled = true));

        if (i === qObj.answer) {
          quizScore++;
          btn.classList.add('correct');
          feedbackEl.className = 'quiz-feedback ok';
          feedbackEl.textContent = `✅ ${qObj.explain}`;
        } else {
          btn.classList.add('wrong');
          allBtns[qObj.answer].classList.add('correct');
          feedbackEl.className = 'quiz-feedback bad';
          feedbackEl.textContent = `💡 ${qObj.explain}`;
        }

        nextBtn.textContent = quizIdx === QUIZ_QUESTIONS.length - 1 ? 'Ver mi insignia 🏆' : 'Siguiente pregunta →';
        nextBtn.classList.remove('hidden');
      });
      optionsEl.appendChild(btn);
    });
  }

  function initQuiz() {
    renderQuizQuestion();

    document.getElementById('btnQuizNext').addEventListener('click', () => {
      quizIdx++;
      if (quizIdx < QUIZ_QUESTIONS.length) {
        renderQuizQuestion();
      } else {
        document.getElementById('quizContainer').classList.add('hidden');
        const res = document.getElementById('quizResult');
        res.classList.remove('hidden');
        document.getElementById('resultScoreText').innerHTML = `Obtuviste <strong>${quizScore} de ${QUIZ_QUESTIONS.length}</strong> respuestas correctas.`;

        if (quizScore === QUIZ_QUESTIONS.length) {
          document.getElementById('resultEmoji').textContent = '🏆🧬';
          document.getElementById('resultTitle').textContent = '¡Maestría en ADN desbloqueada!';
          document.getElementById('resultMessage').textContent = 'Descifraste el código de SLC6A4 como un auténtico científico o científica.';
        } else if (quizScore >= 2) {
          document.getElementById('resultEmoji').textContent = '🌟🔬';
          document.getElementById('resultTitle').textContent = '¡Gran trabajo de laboratorio!';
          document.getElementById('resultMessage').textContent = 'Ya dominas cómo viaja la información del ADN hasta las proteínas.';
        } else {
          document.getElementById('resultEmoji').textContent = '🧪💡';
          document.getElementById('resultTitle').textContent = '¡Buen comienzo!';
          document.getElementById('resultMessage').textContent = 'Explora la célula de arriba y vuelve a intentarlo para conseguir la puntuación perfecta.';
        }
      }
    });

    document.getElementById('btnQuizRestart').addEventListener('click', () => {
      quizIdx = 0;
      quizScore = 0;
      document.getElementById('quizResult').classList.add('hidden');
      document.getElementById('quizContainer').classList.remove('hidden');
      renderQuizQuestion();
    });
  }

  // =========================================================
  // 5. MODAL MODO DIVULGADOR (SECUENCIA PERSONALIZADA + QR)
  // =========================================================
  function initWorkshopModal() {
    const modal = document.getElementById('workshopModal');
    const openBtn = document.getElementById('btnOpenWorkshopTools');
    const closeBtn = document.getElementById('btnCloseModal');
    const seqInput = document.getElementById('customSeqInput');
    const seqMsg = document.getElementById('customSeqMsg');
    const qrInput = document.getElementById('qrUrlInput');
    const qrImg = document.getElementById('qrPreviewImg');

    seqInput.value = baseReferenceSequence;

    function updateQR() {
      const targetUrl = (qrInput.value || window.location.href).trim();
      if (!targetUrl) return;
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=12&data=${encodeURIComponent(targetUrl)}`;
    }

    openBtn.addEventListener('click', () => {
      modal.classList.remove('hidden');
      if (!qrInput.value) {
        const isHttp = window.location.protocol.startsWith('http');
        qrInput.value = isHttp ? window.location.href : 'https://tu-usuario.github.io/gen-de-la-felicidad/';
      }
      updateQR();
    });

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });

    document.getElementById('btnApplySeq').addEventListener('click', () => {
      const clean = seqInput.value.toUpperCase().replace(/[^ATCG]/g, '');
      if (clean.length < 6) {
        seqMsg.textContent = '⚠️ Escribe al menos 6 bases (A, T, C, G).';
        seqMsg.style.color = '#b91c1c';
        return;
      }
      const trimmed = clean.slice(0, Math.floor(clean.length / 3) * 3);
      baseReferenceSequence = trimmed;
      currentSequence = trimmed.split('');
      selectedIndex = 0;
      pairSolved.clear();
      pairCurrentIdx = 0;
      pairTotalCount = Math.min(12, currentSequence.length);
      seqInput.value = trimmed;
      seqMsg.textContent = `✅ Secuencia aplicada (${trimmed.length} bases = ${trimmed.length / 3} codones). También puedes compartirla agregando ?seq=${trimmed} a tu URL.`;
      seqMsg.style.color = '#047857';
      renderAllDNAViews();
      runCellStepAnimation(currentCellStep);
      resetCrisprLab();
    });

    document.getElementById('btnUpdateQR').addEventListener('click', updateQR);
  }

  // =========================================================
  // Inicialización general
  // =========================================================
  document.addEventListener('DOMContentLoaded', () => {
    initHeroHelix();
    initDNAEvents();
    renderAllDNAViews();
    initCellEvents();
    setCellStep(0, true);
    initCrisprEvents();
    initQuiz();
    initWorkshopModal();
  });
})();
