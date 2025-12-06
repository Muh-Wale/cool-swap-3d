import * as THREE from 'three';

/**
 * Generate positions for a double helix structure
 * @param {number} countPerStrand - Number of nucleotides per strand
 * @param {number} radius - Radius of the helix
 * @param {number} turns - Number of complete turns
 * @param {number} height - Total height of the helix
 * @returns {Array} Array of position objects with strand info
 */
export function generateHelixPositions(
  countPerStrand = 30,
  radius = 1.2,
  turns = 4,
  height = 8
) {
  const positions = [];

  for (let s = 0; s < 2; s++) {
    // Two strands
    for (let i = 0; i < countPerStrand; i++) {
      const t = i / (countPerStrand - 1);
      const angle = turns * Math.PI * 2 * t + (s === 1 ? Math.PI : 0);
      const y = (t - 0.5) * height;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      positions.push({
        position: new THREE.Vector3(x, y, z),
        strand: s,
        index: i,
        t: t,
        angle: angle,
        normal: new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle)).normalize()
      });
    }
  }

  return positions;
}

/**
 * Generate the backbone curve for the helix
 * @param {number} radius - Radius of the helix
 * @param {number} turns - Number of complete turns
 * @param {number} height - Total height of the helix
 * @param {number} points - Number of points in the curve
 * @returns {THREE.CatmullRomCurve3}
 */
export function generateHelixCurve(radius = 1.2, turns = 4, height = 8, points = 200) {
  const curvePoints = [];

  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    const angle = turns * Math.PI * 2 * t;
    const y = (t - 0.5) * height;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;

    curvePoints.push(new THREE.Vector3(x, y, z));
  }

  return new THREE.CatmullRomCurve3(curvePoints);
}

/**
 * Generate connection bars between helix strands (nucleotide pairs)
 * @param {Array} positions - Helix positions
 * @returns {Array} Array of connection bar data
 */
export function generateConnectionBars(positions) {
  const bars = [];
  const countPerStrand = positions.length / 2;

  for (let i = 0; i < countPerStrand; i++) {
    const pos1 = positions[i].position;
    const pos2 = positions[i + countPerStrand].position;

    bars.push({
      start: pos1,
      end: pos2,
      center: new THREE.Vector3().lerpVectors(pos1, pos2, 0.5),
      index: i,
      length: pos1.distanceTo(pos2)
    });
  }

  return bars;
}

/**
 * Calculate unzip animation offset for a nucleotide
 * @param {Object} nucleotide - Nucleotide data
 * @param {number} progress - Animation progress (0-1)
 * @param {number} maxOffset - Maximum offset distance
 * @returns {THREE.Vector3}
 */
export function calculateUnzipOffset(nucleotide, progress, maxOffset = 2) {
  const { normal, t } = nucleotide;

  // Unzip from top to bottom
  const unzipProgress = Math.max(0, Math.min(1, (progress - t * 0.3) / 0.7));

  // Ease out cubic
  const eased = 1 - Math.pow(1 - unzipProgress, 3);

  const offset = normal.clone().multiplyScalar(maxOffset * eased);

  // Add slight upward curve
  offset.y += eased * 0.5;

  return offset;
}

/**
 * Calculate mutation glitch offset based on slippage
 * @param {number} slippage - Slippage value (0-1)
 * @param {number} time - Current time for animation
 * @param {number} index - Nucleotide index for variation
 * @returns {THREE.Vector3}
 */
export function calculateGlitchOffset(slippage, time, index) {
  if (slippage < 0.001) return new THREE.Vector3(0, 0, 0);

  // Random seed based on index
  const seed = Math.sin(index * 12.9898 + index * 78.233) * 43758.5453;
  const phase = (seed % 1.0) * Math.PI * 2;

  const intensity = slippage * 0.3;
  const freq = 10 + slippage * 20;

  const x = Math.sin(time * freq + phase) * intensity;
  const y = Math.cos(time * freq * 1.3 + phase) * intensity;
  const z = Math.sin(time * freq * 0.8 + phase) * intensity;

  return new THREE.Vector3(x, y, z);
}

/**
 * Interpolate between two colors based on progress
 * @param {THREE.Color} color1 - Start color
 * @param {THREE.Color} color2 - End color
 * @param {number} progress - Progress (0-1)
 * @returns {THREE.Color}
 */
export function lerpColor(color1, color2, progress) {
  const result = new THREE.Color();
  result.r = color1.r + (color2.r - color1.r) * progress;
  result.g = color1.g + (color2.g - color1.g) * progress;
  result.b = color1.b + (color2.b - color1.b) * progress;
  return result;
}

/**
 * Generate particle burst positions for reveal effect
 * @param {THREE.Vector3} center - Center position
 * @param {number} count - Number of particles
 * @param {number} radius - Burst radius
 * @returns {Array} Array of particle positions
 */
export function generateBurstParticles(center, count = 20, radius = 2) {
  const particles = [];

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    const x = center.x + radius * Math.sin(phi) * Math.cos(theta);
    const y = center.y + radius * Math.sin(phi) * Math.sin(theta);
    const z = center.z + radius * Math.cos(phi);

    particles.push({
      position: new THREE.Vector3(x, y, z),
      velocity: new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
        Math.cos(phi)
      ).multiplyScalar(0.02)
    });
  }

  return particles;
}
