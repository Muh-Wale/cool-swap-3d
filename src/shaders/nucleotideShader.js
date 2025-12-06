/**
 * Custom shaders for DNA nucleotide particles with mutation effects
 */

export const nucleotideVertexShader = `
  uniform float uTime;
  uniform float uGlitchIntensity;
  uniform float uUnzipProgress;

  attribute vec3 aOffset;
  attribute vec3 aOriginalPosition;
  attribute float aNucleotideIndex;
  attribute float aStrand;
  attribute vec3 aNormal;

  varying vec2 vUv;
  varying float vGlitch;
  varying vec3 vNormal;
  varying float vBrightness;

  // Simplex noise function (simplified)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vUv = uv;
    vNormal = aNormal;

    // Calculate glitch effect
    float glitchNoise = snoise(vec3(aNucleotideIndex * 0.1, uTime * 2.0, aStrand));
    vec3 glitchOffset = vec3(
      snoise(vec3(aNucleotideIndex, uTime * 3.0, 0.0)),
      snoise(vec3(aNucleotideIndex, uTime * 3.0, 1.0)),
      snoise(vec3(aNucleotideIndex, uTime * 3.0, 2.0))
    ) * uGlitchIntensity * 0.3;

    vGlitch = abs(glitchNoise) * uGlitchIntensity;

    // Combine position with offset and glitch
    vec3 finalPosition = aOriginalPosition + aOffset + glitchOffset;

    // Brightness variation for energy effect
    vBrightness = 1.0 + sin(uTime * 2.0 + aNucleotideIndex * 0.5) * 0.3;

    vec4 mvPosition = modelViewMatrix * vec4(finalPosition, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Point size for particle effect
    gl_PointSize = 20.0 * (1.0 / -mvPosition.z);
  }
`;

export const nucleotideFragmentShader = `
  uniform sampler2D uTexture;
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uGlitchIntensity;
  uniform float uMutationProgress;

  varying vec2 vUv;
  varying float vGlitch;
  varying vec3 vNormal;
  varying float vBrightness;

  void main() {
    // Circular particle shape
    vec2 center = gl_PointCoord - vec2(0.5);
    float dist = length(center);

    if (dist > 0.5) {
      discard;
    }

    // Soft edge
    float alpha = smoothstep(0.5, 0.3, dist);

    // Color with mutation effect
    vec3 baseColor = uColor;

    // Add glitch color shift
    if (vGlitch > 0.5) {
      baseColor = mix(baseColor, vec3(1.0, 0.3, 0.3), vGlitch * uGlitchIntensity);
    }

    // Add brightness variation
    baseColor *= vBrightness;

    // Add core glow
    float glow = 1.0 - smoothstep(0.0, 0.3, dist);
    baseColor += vec3(glow * 0.5);

    // Apply mutation color transition
    vec3 mutationColor = mix(baseColor, uColor, uMutationProgress);

    gl_FragColor = vec4(mutationColor, alpha * uOpacity);
  }
`;

export const strandVertexShader = `
  uniform float uTime;
  uniform float uUnzipProgress;
  uniform float uGlitchIntensity;

  attribute float aStrand;
  attribute vec3 aNormal;

  varying vec2 vUv;
  varying float vIntensity;

  void main() {
    vUv = uv;

    // Calculate separation for unzip effect
    vec3 offset = aNormal * uUnzipProgress * 2.0;

    // Add subtle wave motion
    float wave = sin(position.y * 2.0 - uTime * 2.0) * 0.05;
    offset += vec3(wave, 0.0, wave);

    vec3 finalPosition = position + offset;

    // Light intensity based on normal
    vIntensity = dot(normalize(normalMatrix * normal), vec3(0.0, 0.0, 1.0)) * 0.5 + 0.5;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(finalPosition, 1.0);
  }
`;

export const strandFragmentShader = `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uEmissive;

  varying vec2 vUv;
  varying float vIntensity;

  void main() {
    // Gradient along strand
    float gradient = vUv.y;

    // Combine color with intensity
    vec3 color = uColor * (vIntensity * 0.5 + 0.5);

    // Add emissive glow
    color += uColor * uEmissive * (1.0 - gradient);

    gl_FragColor = vec4(color, uOpacity);
  }
`;

export const pulseVertexShader = `
  uniform float uTime;
  uniform float uProgress;

  varying vec2 vUv;
  varying float vAlpha;

  void main() {
    vUv = uv;

    // Fade based on progress
    vAlpha = smoothstep(0.0, 0.1, uProgress) * smoothstep(1.0, 0.9, uProgress);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const pulseFragmentShader = `
  uniform vec3 uColor;
  uniform float uProgress;

  varying vec2 vUv;
  varying float vAlpha;

  void main() {
    // Radial gradient
    vec2 center = vUv - vec2(0.5);
    float dist = length(center);

    // Pulsing ring
    float ring = abs(dist - uProgress * 0.5);
    float intensity = smoothstep(0.1, 0.0, ring);

    vec3 color = uColor * intensity * 2.0;

    gl_FragColor = vec4(color, vAlpha * intensity);
  }
`;
