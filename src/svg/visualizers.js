/**
 * Three-Phase Transformer 2D SVG Visualizers (ES Module)
 *  - renderWindingSchematic(solved): Primary (H1-H3) & Secondary (X0-X3) winding diagram
 *  - renderPhasorClock(solved): 12-hour IEC 60076 phasor clock with CCW rotation & shift arc
 */

function getConductorColors(vLine, isHighLeg) {
    if (isHighLeg) {
      return ['#475569', '#f97316', '#2563eb'];
    }
    if (vLine >= 400) {
      return ['#92400e', '#ea580c', '#eab308'];
    }
    return ['#475569', '#dc2626', '#2563eb'];
  }

  function coilPath(x, yTop, height, loops, dir) {
    const step = height / loops;
    const amp = 14 * dir;
    let d = `M ${x} ${yTop}`;
    for (let i = 0; i < loops; i++) {
      const y1 = yTop + i * step + step * 0.25;
      const y2 = yTop + i * step + step * 0.75;
      const yEnd = yTop + (i + 1) * step;
      d += ` C ${x + amp} ${y1}, ${x + amp} ${y2}, ${x} ${yEnd}`;
    }
    return d;
  }

  function renderWindingSchematic(solved) {
    const { ratings, vectorGroup, taps } = solved;
    const conn = ratings.connection;
    const isOpen = conn === 'open-delta';
    const isHighLeg = conn === 'high-leg-delta';
    const priType = ratings.primary.winding;
    const secType = ratings.secondary.winding;

    const priColors = getConductorColors(ratings.primary.vLine, false);
    const secColors = getConductorColors(ratings.secondary.vLine, isHighLeg);
    const dashPatterns = ['', '8,4', '3,4'];
    const phaseLabels = ['A', 'B', 'C'];

    const ys = [72, 168, 264];
    const coilH = 62;
    const priX = 275;
    const secX = 485;

    let parts = [];

    // Header labels
    parts.push(`
      <text x="190" y="28" fill="var(--primary-badge)" font-family="var(--font-mono)" font-size="13" font-weight="700" text-anchor="middle">
        PRIMARY (${priType.toUpperCase()}) · ${ratings.primary.vLine.toFixed(0)} V L-L
      </text>
      <text x="570" y="28" fill="var(--secondary-badge)" font-family="var(--font-mono)" font-size="13" font-weight="700" text-anchor="middle">
        SECONDARY (${secType.toUpperCase()}) · ${ratings.secondary.vLine.toFixed(0)} V L-L
      </text>
      <text x="380" y="28" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="12" text-anchor="middle">
        ${vectorGroup.designation} · a = ${ratings.turnsRatio.toFixed(3)}:1
      </text>
    `);

    // Iron Core double bars in center
    parts.push(`
      <line x1="373" y1="54" x2="373" y2="342" stroke="var(--border-strong)" stroke-width="4" />
      <line x1="387" y1="54" x2="387" y2="342" stroke="var(--border-strong)" stroke-width="4" />
      <text x="380" y="362" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="11" text-anchor="middle">
        3-LIMB SILICON STEEL CORE · TAP ${taps.tapPercent > 0 ? '+' : ''}${taps.tapPercent.toFixed(1)}%
      </text>
    `);

    // Primary & Secondary Coils for phases A, B, C
    for (let i = 0; i < 3; i++) {
      const yTop = ys[i];
      const yBot = yTop + coilH;
      const ghost = isOpen && i === 2;
      const opacity = ghost ? '0.25' : '1';

      // Primary coil
      parts.push(`
        <g opacity="${opacity}">
          <path d="${coilPath(priX, yTop, coilH, 4, 1)}" fill="none" stroke="${priColors[i]}" stroke-width="3.2" stroke-linecap="round" />
          <circle cx="${priX - 10}" cy="${yTop + 6}" r="3.8" fill="var(--accent)" />
          <line x1="88" y1="${yTop}" x2="${priX}" y2="${yTop}" stroke="${priColors[i]}" stroke-width="2.8" ${dashPatterns[i] ? `stroke-dasharray="${dashPatterns[i]}"` : ''} />
          <circle cx="88" cy="${yTop}" r="5" fill="${priColors[i]}" stroke="var(--bg-input)" stroke-width="1.5" />
          <text x="54" y="${yTop + 4}" fill="var(--text)" font-family="var(--font-mono)" font-size="12" font-weight="700" text-anchor="end">H${i + 1} (${phaseLabels[i]})</text>
        </g>
      `);

      // Secondary coil
      parts.push(`
        <g opacity="${opacity}">
          <path d="${coilPath(secX, yTop, coilH, 4, -1)}" fill="none" stroke="${secColors[i]}" stroke-width="3.2" stroke-linecap="round" />
          <circle cx="${secX + 10}" cy="${yTop + 6}" r="3.8" fill="var(--accent)" />
          <line x1="${secX}" y1="${yTop}" x2="672" y2="${yTop}" stroke="${secColors[i]}" stroke-width="2.8" ${dashPatterns[i] ? `stroke-dasharray="${dashPatterns[i]}"` : ''} />
          <circle cx="672" cy="${yTop}" r="5" fill="${secColors[i]}" stroke="var(--bg-input)" stroke-width="1.5" />
          <text x="688" y="${yTop + 4}" fill="${isHighLeg && i === 1 ? '#f97316' : 'var(--text)'}" font-family="var(--font-mono)" font-size="12" font-weight="700">
            X${i + 1} (${phaseLabels[i]})${isHighLeg && i === 1 ? ' HIGH' : ''}
          </text>
        </g>
      `);

      if (ghost) {
        parts.push(`
          <text x="380" y="${yTop + 34}" fill="var(--warn)" font-family="var(--font-mono)" font-size="11" font-weight="700" text-anchor="middle">
            OPEN PHASE (V–V · 57.7% BANK)
          </text>
        `);
      }
    }

    // Primary Interconnection Topology
    if (priType === 'delta') {
      parts.push(`
        <path d="M ${priX} ${ys[0] + coilH} L 222 ${ys[0] + coilH} L 222 ${ys[1]} L ${priX} ${ys[1]}" fill="none" stroke="var(--primary-badge)" stroke-width="2" />
        <path d="M ${priX} ${ys[1] + coilH} L 222 ${ys[1] + coilH} L 222 ${ys[2]} L ${priX} ${ys[2]}" fill="none" stroke="var(--primary-badge)" stroke-width="2" />
        <path d="M ${priX} ${ys[2] + coilH} L 188 ${ys[2] + coilH} L 188 ${ys[0]} L ${priX} ${ys[0]}" fill="none" stroke="var(--primary-badge)" stroke-width="2" />
      `);
    } else if (priType === 'wye') {
      parts.push(`
        <line x1="215" y1="${ys[0] + coilH}" x2="215" y2="${ys[2] + coilH}" stroke="var(--cond-neutral)" stroke-width="2.5" />
        <line x1="215" y1="${ys[0] + coilH}" x2="${priX}" y2="${ys[0] + coilH}" stroke="var(--cond-neutral)" stroke-width="2" />
        <line x1="215" y1="${ys[1] + coilH}" x2="${priX}" y2="${ys[1] + coilH}" stroke="var(--cond-neutral)" stroke-width="2" />
        <line x1="215" y1="${ys[2] + coilH}" x2="${priX}" y2="${ys[2] + coilH}" stroke="var(--cond-neutral)" stroke-width="2" />
        <circle cx="215" cy="${ys[1] + coilH}" r="4.5" fill="var(--cond-neutral)" />
        <text x="198" y="${ys[1] + coilH + 4}" fill="var(--text-muted)" font-family="var(--font-mono)" font-size="11" text-anchor="end">H0</text>
      `);
    } else if (priType === 'open-delta') {
      parts.push(`
        <path d="M ${priX} ${ys[0] + coilH} L 222 ${ys[0] + coilH} L 222 ${ys[1]} L ${priX} ${ys[1]}" fill="none" stroke="var(--primary-badge)" stroke-width="2.2" />
        <path d="M ${priX} ${ys[1] + coilH} L 186 ${ys[1] + coilH} L 186 ${ys[2]} L 88 ${ys[2]}" fill="none" stroke="${priColors[2]}" stroke-width="2.2" stroke-dasharray="3,4" />
      `);
    }

    // Secondary Interconnection Topology
    if (secType === 'wye') {
      const nX = 545;
      parts.push(`
        <line x1="${nX}" y1="${ys[0] + coilH}" x2="${nX}" y2="${ys[2] + coilH}" stroke="var(--cond-neutral)" stroke-width="2.6" />
        <line x1="${secX}" y1="${ys[0] + coilH}" x2="${nX}" y2="${ys[0] + coilH}" stroke="var(--cond-neutral)" stroke-width="2" />
        <line x1="${secX}" y1="${ys[1] + coilH}" x2="${nX}" y2="${ys[1] + coilH}" stroke="var(--cond-neutral)" stroke-width="2" />
        <line x1="${secX}" y1="${ys[2] + coilH}" x2="${nX}" y2="${ys[2] + coilH}" stroke="var(--cond-neutral)" stroke-width="2" />
        <line x1="${nX}" y1="${ys[2] + coilH}" x2="672" y2="${ys[2] + coilH}" stroke="var(--cond-neutral)" stroke-width="2.6" stroke-dasharray="10,2" />
        <circle cx="672" cy="${ys[2] + coilH}" r="5" fill="var(--cond-neutral)" stroke="var(--bg-input)" stroke-width="1.5" />
        <text x="688" y="${ys[2] + coilH + 4}" fill="var(--text)" font-family="var(--font-mono)" font-size="12" font-weight="700">X0 (N)</text>
        <!-- NEC 250.30 Grounding Symbol -->
        <line x1="600" y1="${ys[2] + coilH}" x2="600" y2="${ys[2] + coilH + 22}" stroke="var(--cond-ground)" stroke-width="2.5" />
        <line x1="588" y1="${ys[2] + coilH + 22}" x2="612" y2="${ys[2] + coilH + 22}" stroke="var(--cond-ground)" stroke-width="2.5" />
        <line x1="592" y1="${ys[2] + coilH + 27}" x2="608" y2="${ys[2] + coilH + 27}" stroke="var(--cond-ground)" stroke-width="2" />
        <line x1="596" y1="${ys[2] + coilH + 32}" x2="604" y2="${ys[2] + coilH + 32}" stroke="var(--cond-ground)" stroke-width="2" />
        <text x="618" y="${ys[2] + coilH + 28}" fill="var(--cond-ground)" font-family="var(--font-mono)" font-size="10" font-weight="700">SBJ/GEC (250.30)</text>
      `);
    } else if (secType === 'delta' || secType === 'high-leg-delta') {
      parts.push(`
        <path d="M ${secX} ${ys[0] + coilH} L 542 ${ys[0] + coilH} L 542 ${ys[1]} L ${secX} ${ys[1]}" fill="none" stroke="var(--secondary-badge)" stroke-width="2" />
        <path d="M ${secX} ${ys[1] + coilH} L 542 ${ys[1] + coilH} L 542 ${ys[2]} L ${secX} ${ys[2]}" fill="none" stroke="var(--secondary-badge)" stroke-width="2" />
        <path d="M ${secX} ${ys[2] + coilH} L 575 ${ys[2] + coilH} L 575 ${ys[0]} L ${secX} ${ys[0]}" fill="none" stroke="var(--secondary-badge)" stroke-width="2" />
      `);
      if (isHighLeg) {
        const midY = ys[0] + coilH / 2;
        parts.push(`
          <line x1="${secX + 12}" y1="${midY}" x2="672" y2="${midY}" stroke="var(--cond-neutral)" stroke-width="2.6" stroke-dasharray="10,2" />
          <circle cx="672" cy="${midY}" r="5" fill="var(--cond-neutral)" />
          <text x="688" y="${midY + 4}" fill="var(--text)" font-family="var(--font-mono)" font-size="11" font-weight="700">X0 (CT)</text>
          <text x="688" y="${ys[1] + 20}" fill="#f97316" font-family="var(--font-mono)" font-size="11" font-weight="700">
            V_BN = ${ratings.secondary.highLegVoltages.vBN.toFixed(1)}V!
          </text>
        `);
      }
    } else if (secType === 'open-delta') {
      parts.push(`
        <path d="M ${secX} ${ys[0] + coilH} L 542 ${ys[0] + coilH} L 542 ${ys[1]} L ${secX} ${ys[1]}" fill="none" stroke="var(--secondary-badge)" stroke-width="2.2" />
        <path d="M ${secX} ${ys[1] + coilH} L 575 ${ys[1] + coilH} L 575 ${ys[2]} L 672 ${ys[2]}" fill="none" stroke="${secColors[2]}" stroke-width="2.2" stroke-dasharray="3,4" />
      `);
    }

    return `
      <svg viewBox="0 0 790 380" width="790" height="380" role="img" aria-label="Three-phase transformer winding schematic for ${ratings.meta.fullName}">
        ${parts.join('')}
      </svg>
    `;
  }

  function renderPhasorClock(solved) {
    const { vectorGroup } = solved;
    const cx = 190;
    const cy = 190;
    const r = 140;
    const parts = [];

    // Outer dial
    parts.push(`
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border-strong)" stroke-width="2.5" />
      <circle cx="${cx}" cy="${cy}" r="${r - 36}" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="4,4" />
    `);

    // 12 clock ticks & hour labels
    for (let h = 0; h < 12; h++) {
      const ang = ((h * 30 - 90) * Math.PI) / 180;
      const x1 = cx + Math.cos(ang) * (r - 10);
      const y1 = cy + Math.sin(ang) * (r - 10);
      const x2 = cx + Math.cos(ang) * r;
      const y2 = cy + Math.sin(ang) * r;
      const lx = cx + Math.cos(ang) * (r + 18);
      const ly = cy + Math.sin(ang) * (r + 18) + 4;
      const label = h === 0 ? '12' : String(h);
      const isSelected = h === vectorGroup.clockIndex;

      parts.push(`
        <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
          stroke="${isSelected ? 'var(--secondary-badge)' : 'var(--text-dim)'}" stroke-width="${h % 3 === 0 || isSelected ? 3 : 1.5}" />
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}"
          fill="${isSelected ? 'var(--secondary-badge)' : h === 0 ? 'var(--primary-badge)' : 'var(--text-muted)'}"
          font-family="var(--font-mono)" font-size="${isSelected ? 14 : 12}" font-weight="${isSelected || h === 0 ? 700 : 500}" text-anchor="middle">${label}</text>
      `);
    }

    // Arrowhead markers
    parts.unshift(`
      <defs>
        <marker id="arrow-hv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--primary-badge)" />
        </marker>
        <marker id="arrow-lv" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--secondary-badge)" />
        </marker>
        <marker id="arrow-sub" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--text-dim)" />
        </marker>
      </defs>
    `);

    // 3-phase HV triad (A at 12 o'clock = -90 deg SVG, B at +120 deg CW in screen = 4 o'clock, C at 8 o'clock)
    const hvAngles = [-90, 30, 150];
    const hvNames = ['A (HV Ref)', 'B', 'C'];
    hvAngles.forEach((deg, i) => {
      const rad = (deg * Math.PI) / 180;
      const len = i === 0 ? 116 : 92;
      const ex = cx + Math.cos(rad) * len;
      const ey = cy + Math.sin(rad) * len;
      parts.push(`
        <line x1="${cx}" y1="${cy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}"
          stroke="${i === 0 ? 'var(--primary-badge)' : 'var(--text-dim)'}"
          stroke-width="${i === 0 ? 3.5 : 1.5}"
          ${i > 0 ? 'stroke-dasharray="4,3"' : ''}
          marker-end="${i === 0 ? 'url(#arrow-hv)' : 'url(#arrow-sub)'}" />
        <text x="${(cx + Math.cos(rad) * (len + 14)).toFixed(1)}" y="${(cy + Math.sin(rad) * (len + 14) + 4).toFixed(1)}"
          fill="${i === 0 ? 'var(--primary-badge)' : 'var(--text-dim)'}" font-family="var(--font-mono)" font-size="11" font-weight="700" text-anchor="middle">${hvNames[i]}</text>
      `);
    });

    // LV shifted reference phasor (clock index = hour on clock face)
    const lvDeg = vectorGroup.clockIndex * 30 - 90;
    const lvRad = (lvDeg * Math.PI) / 180;
    const lvLen = 84;
    const lx = cx + Math.cos(lvRad) * lvLen;
    const ly = cy + Math.sin(lvRad) * lvLen;
    parts.push(`
      <line x1="${cx}" y1="${cy}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}"
        stroke="var(--secondary-badge)" stroke-width="3.6" marker-end="url(#arrow-lv)" />
      <text x="${(cx + Math.cos(lvRad) * (lvLen - 22)).toFixed(1)}" y="${(cy + Math.sin(lvRad) * (lvLen - 22) + 4).toFixed(1)}"
        fill="var(--secondary-badge)" font-family="var(--font-mono)" font-size="11" font-weight="700" text-anchor="middle">a (LV)</text>
    `);

    // Center hub + CCW rotation legend
    parts.push(`
      <circle cx="${cx}" cy="${cy}" r="5" fill="var(--text)" />
      <text x="${cx}" y="366" fill="var(--accent)" font-family="var(--font-mono)" font-size="13" font-weight="700" text-anchor="middle">
        ${vectorGroup.designation} · ${vectorGroup.leadLagText}
      </text>
      <text x="16" y="24" fill="var(--text-dim)" font-family="var(--font-mono)" font-size="11">↻ CCW (+ABC)</text>
    `);

    return `
      <svg viewBox="0 0 380 380" width="380" height="380" role="img" aria-label="IEC 60076 vector group phasor clock for ${vectorGroup.designation}">
        ${parts.join('')}
      </svg>
    `;
  }

export { renderWindingSchematic, renderPhasorClock };

export default {
  renderWindingSchematic,
  renderPhasorClock,
};
