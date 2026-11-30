import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/*
  Hero object: a living, noise-deformed form rendered with a print-style
  halftone shader (ink dots on paper, vermilion rim). Normals are recomputed
  in the vertex shader so the light (and the dots) follow the deformation.
  Cursor speed excites the surface; position tilts the object.
  Rendering pauses when the hero is off-screen or the tab is hidden.
*/

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`

const vertex = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
varying vec3 vN;
varying vec3 vView;
varying float vDisp;
${NOISE}
float disp(vec3 p){
  float t = uTime;
  float n = snoise(p*uFreq + vec3(0.0, t*0.16, t*0.11));
  n += 0.35*snoise(p*uFreq*2.2 - vec3(t*0.09));
  // a soft twist so the silhouette keeps changing
  return n*uAmp;
}
vec3 orth(vec3 v){
  return normalize(abs(v.x) > abs(v.z) ? vec3(-v.y, v.x, 0.0) : vec3(0.0, -v.z, v.y));
}
void main(){
  vec3 n = normalize(position);
  vec3 p = n * 1.0;
  float d = disp(p);
  vec3 dp = p + n*d;

  float e = 0.012;
  vec3 t = orth(n);
  vec3 b = normalize(cross(n, t));
  vec3 n1 = normalize(p + t*e);
  vec3 n2 = normalize(p + b*e);
  vec3 p1 = n1 + n1*disp(n1);
  vec3 p2 = n2 + n2*disp(n2);
  vec3 nn = normalize(cross(p1 - dp, p2 - dp));
  if (dot(nn, n) < 0.0) nn = -nn;

  vN = normalize(normalMatrix * nn);
  vec4 mv = modelViewMatrix * vec4(dp, 1.0);
  vView = -mv.xyz;
  vDisp = d;
  gl_Position = projectionMatrix * mv;
}
`

const fragment = /* glsl */ `
uniform vec3 uPaper;
uniform vec3 uInk;
uniform vec3 uAccent;
uniform float uCell;
uniform float uPR;
uniform vec3 uLight;
varying vec3 vN;
varying vec3 vView;
varying float vDisp;

float dots(vec2 px, float cell, float ang, float radius){
  mat2 R = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
  vec2 g = R * px / cell;
  vec2 c = fract(g) - 0.5;
  float d = length(c);
  float aa = fwidth(d) * 0.9;
  return 1.0 - smoothstep(radius - aa, radius + aa, d);
}

void main(){
  vec3 n = normalize(vN);
  vec3 v = normalize(vView);
  vec3 L = normalize(uLight);
  float diff = max(dot(n, L), 0.0);
  float wrap = max((dot(n, L) + 0.35) / 1.35, 0.0);
  float light = 0.16 + 0.84 * mix(wrap, diff, 0.5);
  float fres = pow(1.0 - max(dot(n, v), 0.0), 2.2);

  vec2 px = gl_FragCoord.xy / uPR;

  float shade = clamp(1.0 - light, 0.0, 1.0);
  float inkR = pow(shade, 1.2) * 0.62;
  float ink = dots(px, uCell, 0.785, inkR);

  // vermilion dots gather on the lit rim and on the peaks of the surface
  float hot = clamp(fres * 1.6 * smoothstep(0.05, 0.7, light) + smoothstep(0.12, 0.3, vDisp) * 0.55, 0.0, 1.0);
  float acc = dots(px + vec2(uCell*0.5), uCell, 0.262, sqrt(hot) * 0.42);

  vec3 body = uPaper * 0.955;
  vec3 col = mix(body, uInk, ink);
  col = mix(col, uAccent, acc * (1.0 - ink));
  gl_FragColor = vec4(col, 1.0);
}
`

export default function HeroScene() {
  const wrapRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      wrap.classList.add('no-webgl')
      return
    }
    const pr = Math.min(window.devicePixelRatio || 1, 1.75)
    renderer.setPixelRatio(pr)
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.setAttribute('aria-hidden', 'true')
    wrap.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)
    camera.position.set(0, 0, 7.2)

    const group = new THREE.Group()
    scene.add(group)

    const uniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0.2 },
      uFreq: { value: 1.0 },
      uPaper: { value: new THREE.Color('#ECE9E2') },
      uInk: { value: new THREE.Color('#131211') },
      uAccent: { value: new THREE.Color('#FF4A1C') },
      uCell: { value: 6.5 },
      uPR: { value: pr },
      uLight: { value: new THREE.Vector3(-0.7, 0.85, 0.65) },
    }

    const small = window.innerWidth < 720
    const blob = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1, small ? 48 : 72),
      new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms })
    )
    blob.scale.setScalar(1.0)
    group.add(blob)

    // Orbit: thin ink ring + dotted ring + a small accent moon
    const ink = new THREE.Color('#131211')
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.0065, 6, 220),
      new THREE.MeshBasicMaterial({ color: ink })
    )
    const orbit = new THREE.Group()
    orbit.rotation.set(1.18, 0.22, -0.32)
    orbit.add(ring)

    const dotsCount = 120
    const pts = new Float32Array(dotsCount * 3)
    for (let i = 0; i < dotsCount; i++) {
      const a = (i / dotsCount) * Math.PI * 2
      pts[i * 3] = Math.cos(a) * 2.35
      pts[i * 3 + 1] = Math.sin(a) * 2.35
      pts[i * 3 + 2] = 0
    }
    const dotsGeo = new THREE.BufferGeometry()
    dotsGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3))
    const dotRing = new THREE.Points(
      dotsGeo,
      new THREE.PointsMaterial({ color: ink, size: 2.2 * pr, sizeAttenuation: false })
    )
    const orbit2 = new THREE.Group()
    orbit2.rotation.set(1.42, -0.5, 0.4)
    orbit2.add(dotRing)

    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 24, 24),
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#FF4A1C') })
    )
    orbit.add(moon)
    group.add(orbit, orbit2)

    // Layout — the form floats off the portrait's upper-left corner, clear of the face
    const anchor = wrap.closest('.hero')?.querySelector('[data-orb-anchor]')
    const viewH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    let w = 1, h = 1
    let baseY = 0.3
    const layout = () => {
      w = wrap.clientWidth || 1
      h = wrap.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const narrow = w < 720
      const unit = h / viewH // px per world unit
      let x = narrow ? 0 : 0.7
      let s = narrow ? 0.66 : 0.68
      baseY = narrow ? 0.12 : 0.3
      if (anchor) {
        const wr = wrap.getBoundingClientRect()
        const ar = anchor.getBoundingClientRect()
        const px = ar.left - wr.left + ar.width * (narrow ? 0.04 : -0.1)
        const py = ar.top - wr.top + ar.height * (narrow ? 0.16 : 0.3)
        x = (px / w - 0.5) * viewH * camera.aspect
        baseY = -(py / h - 0.5) * viewH
        s = Math.min(0.62, Math.max(0.15, (ar.width * (narrow ? 0.16 : 0.19)) / unit))
      }
      group.position.set(x, baseY, 0)
      group.scale.setScalar(s)
    }
    layout()
    const ro = new ResizeObserver(layout)
    ro.observe(wrap)
    if (anchor) ro.observe(anchor)
    document.fonts?.ready.then(layout)
    const relayout = setTimeout(layout, 1600) // after the portrait load-in settles

    // Pointer
    const target = { x: 0, y: 0 }
    const cur = { x: 0, y: 0 }
    let last = { x: 0, y: 0 }
    let energy = 0
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      const dx = x - last.x
      const dy = y - last.y
      energy = Math.min(1, energy + Math.hypot(dx, dy) * 2.2)
      last = { x, y }
      target.x = x
      target.y = y
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    // Scroll — the form sinks and turns as you leave the hero
    let scrollK = 0
    const onScroll = () => {
      scrollK = Math.min(1, window.scrollY / (window.innerHeight || 1))
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    // Visibility
    let visible = true
    let running = false
    let raf = 0
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
      kick()
    })
    io.observe(wrap)
    const onVis = () => kick()
    document.addEventListener('visibilitychange', onVis)

    const clock = new THREE.Clock()
    let t = 0
    const frame = () => {
      const dt = Math.min(clock.getDelta(), 0.05)
      t += dt
      cur.x += (target.x - cur.x) * 0.045
      cur.y += (target.y - cur.y) * 0.045
      energy *= 0.965

      uniforms.uTime.value = t
      uniforms.uAmp.value = 0.19 + energy * 0.22
      blob.rotation.y = t * 0.12 + cur.x * 0.55
      blob.rotation.x = cur.y * 0.35 + scrollK * 0.8
      orbit.rotation.z = -0.32 + t * 0.18
      orbit2.rotation.z = 0.4 - t * 0.09
      moon.position.set(Math.cos(t * 0.7) * 1.95, Math.sin(t * 0.7) * 1.95, 0)
      group.rotation.x = cur.y * 0.08
      group.rotation.y = cur.x * 0.12
      group.position.y += (baseY - scrollK * 0.9 - group.position.y) * 0.08

      renderer.render(scene, camera)
      if (running) raf = requestAnimationFrame(frame)
    }

    function kick() {
      const should = visible && !document.hidden && !reduce
      if (should && !running) {
        running = true
        clock.getDelta()
        raf = requestAnimationFrame(frame)
      } else if (!should && running) {
        running = false
        cancelAnimationFrame(raf)
      }
    }

    // First frame immediately (also the only frame with reduced motion)
    renderer.render(scene, camera)
    requestAnimationFrame(() => wrap.classList.add('is-ready'))
    kick()

    return () => {
      running = false
      cancelAnimationFrame(raf)
      clearTimeout(relayout)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={wrapRef} className="hero-canvas" />
}
