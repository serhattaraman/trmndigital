import { THREE } from './kit.js'
import { WebGLPathTracer } from 'three-gpu-pathtracer'

const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' })
renderer.toneMapping = THREE.NeutralToneMapping; document.body.append(renderer.domElement)
const pt = new WebGLPathTracer(renderer); pt.renderToCanvas = true; pt.renderDelay = 0; pt.fadeDuration = 0; pt.minSamples = 1; pt.dynamicLowRes = false; pt.filterGlossyFactor = .5; pt.textureSize.set(2048, 2048); pt.multipleImportanceSampling = true
window.gpu = (() => { const g = renderer.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return e && g.getParameter(e.UNMASKED_RENDERER_WEBGL) })()
window.shoot = async (name, theme, { width = 1200, spp = 60, tiles = 2, bounces = 5 } = {}) => {
  await document.fonts.ready; await Promise.all(['400', '600', '700'].map(w => document.fonts.load(w + ' 20px G', 'ağİşı')))
  const { build } = await import('./scenes.js?v=' + Date.now()); const { scene, camera, aspect, exposure, overlay } = await build(name, theme)
  const height = Math.round(width / aspect); renderer.setPixelRatio(1); renderer.setSize(width, height); renderer.toneMappingExposure = exposure
  camera.aspect = aspect; camera.updateProjectionMatrix(); camera.updateMatrixWorld(); scene.updateMatrixWorld(true)
  pt.bounces = bounces; pt.tiles.set(tiles, tiles); const t0 = performance.now(); pt.setScene(scene, camera); const t1 = performance.now()
  while (pt.samples < spp) { pt.renderSample(); await new Promise(r => setTimeout(r)) }
  const gl = renderer.getContext(); gl.finish(); const url = renderer.domElement.toDataURL('image/png')
  const project = p => { const v = p.clone().project(camera); return [+(((v.x + 1) / 2) * width).toFixed(2), +(((1 - v.y) / 2) * height).toFixed(2)] }
  const o = overlay ? overlay(project) : null
  scene.traverse(n => { n.geometry?.dispose?.(); if (n.material) { for (const k in n.material) n.material[k]?.isTexture && n.material[k].dispose(); n.material.dispose?.() } })
  return { url, overlay: o, width, height, setup: Math.round(t1 - t0), trace: Math.round(performance.now() - t1) }
}
window.ready = true
