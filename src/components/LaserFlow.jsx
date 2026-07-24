import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const vertexShader = `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`

const fragmentShader = `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uColor;
  void main() {
    vec2 p = vUv - vec2(0.5, 0.15);
    float drift = sin((p.y + uTime * 0.08) * 10.0) * 0.025;
    float beam = smoothstep(0.36, 0.0, abs(p.x - drift));
    float column = smoothstep(0.72, 0.05, distance(vUv, vec2(uMouse.x, 0.18)));
    float rays = smoothstep(0.9, 0.1, abs(p.x * 1.6 + sin(p.y * 9.0 + uTime) * 0.16));
    float fade = smoothstep(1.0, 0.12, vUv.y);
    float alpha = (beam * 0.2 + rays * 0.07 + column * 0.15) * fade;
    gl_FragColor = vec4(uColor, alpha);
  }
`

export default function LaserFlow({ color = '#f5a43d' }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const uniforms = { uTime: { value: 0 }, uMouse: { value: new THREE.Vector2(.5, .5) }, uColor: { value: new THREE.Color(color) } }
    const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false })
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    scene.add(mesh)
    const resize = () => renderer.setSize(mount.clientWidth || 1, mount.clientHeight || 1, false)
    const observer = new ResizeObserver(resize)
    observer.observe(mount)
    resize()
    const move = (event) => { const rect = mount.getBoundingClientRect(); uniforms.uMouse.value.set((event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height) }
    const parent = mount.parentElement
    parent?.addEventListener('pointermove', move)
    const clock = new THREE.Clock()
    let frame
    const render = () => { uniforms.uTime.value = clock.getElapsedTime(); renderer.render(scene, camera); frame = requestAnimationFrame(render) }
    render()
    return () => { cancelAnimationFrame(frame); observer.disconnect(); parent?.removeEventListener('pointermove', move); mesh.geometry.dispose(); material.dispose(); renderer.dispose(); mount.removeChild(renderer.domElement) }
  }, [color])

  return <div className="laser-flow" ref={mountRef} aria-hidden="true" />
}
