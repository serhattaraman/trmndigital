'use client'
import { useEffect, useRef } from 'react'

const rand = (min: number, max: number) => Math.random() * (max - min) + min

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    // Explicitly typed non-null alias: narrowing does not carry into hoisted
    // function declarations (drawShootingStars, drawComet) below.
    const ctx: CanvasRenderingContext2D = context

    // Reduced motion check
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    let animationFrameId = 0
    let particles: Particle[] = []
    const connectionDistance = 180
    const mouse = { x: 0, y: 0, active: false, radius: 250 }

    // ── Adaptive quality ──────────────────────────────────────────────────────
    // high:   original rendering (per-particle shadowBlur glow).
    // medium: same particles, glow drawn from a pre-rendered sprite (shadowBlur
    //         is re-rasterized every frame and is the most expensive canvas op).
    // low:    sprite glow, ~30% fewer particles, no shadow on stars/comet.
    // Starts from a device estimate and steps down if frames run slow.
    type Quality = 'high' | 'medium' | 'low'
    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
    const isSmall = () => window.innerWidth < 768
    let quality: Quality = (() => {
      const cores = nav.hardwareConcurrency || 4
      const memory = nav.deviceMemory ?? 8
      if (nav.connection?.saveData || cores <= 4 || memory <= 2) return 'low'
      if (isSmall() || memory <= 4) return 'medium'
      return 'high'
    })()
    const particleCountFor = (q: Quality) => {
      const base = isSmall() ? 40 : 100 // original counts
      return q === 'low' ? Math.round(base * 0.7) : base
    }

    // Glow sprite matching shadowBlur 10 / rgba(239, 68, 68, 0.5) closely enough.
    const glowSprite = document.createElement('canvas')
    glowSprite.width = glowSprite.height = 64
    {
      const g = glowSprite.getContext('2d')
      if (g) {
        const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32)
        rg.addColorStop(0, 'rgba(239, 68, 68, 0.5)')
        rg.addColorStop(0.35, 'rgba(239, 68, 68, 0.22)')
        rg.addColorStop(1, 'rgba(239, 68, 68, 0)')
        g.fillStyle = rg
        g.fillRect(0, 0, 64, 64)
      }
    }

    // Frame-time watchdog: step quality down after ~1.5s of slow frames.
    let lastFrameTs = 0
    let slowFrames = 0
    let sampledFrames = 0
    const watchFrame = (ts: number) => {
      if (lastFrameTs) {
        const dt = ts - lastFrameTs
        if (dt < 250) { // ignore pauses (tab switch, offscreen resume)
          sampledFrames++
          if (dt > 22) slowFrames++ // below ~45 fps
          if (sampledFrames >= 90) {
            if (slowFrames > 45 && quality !== 'low') {
              quality = quality === 'high' ? 'medium' : 'low'
              const target = particleCountFor(quality)
              if (particles.length > target) particles.length = target
            }
            sampledFrames = 0
            slowFrames = 0
          }
        }
      }
      lastFrameTs = ts
    }

    // Theme state
    let isLight = document.documentElement.getAttribute('data-theme') === 'light'
    const observer = new MutationObserver(() => {
      isLight = document.documentElement.getAttribute('data-theme') === 'light'
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    // ── Shooting Stars ────────────────────────────────────────────────────────
    interface ShootingStar {
      x: number; y: number
      vx: number; vy: number
      length: number
      life: number; maxLife: number
      active: boolean
    }

    let shootingStars: ShootingStar[] = []
    let shootTimer = Math.floor(rand(80, 200))

    function createShootingStar(w: number, h: number): ShootingStar {
      const angle = rand(20, 50) * (Math.PI / 180)
      const speed = rand(7, 14)
      const maxLife = Math.floor(rand(45, 90))
      return {
        x: rand(w * 0.05, w * 0.85),
        y: rand(h * 0.02, h * 0.45),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: rand(100, 220),
        life: 0,
        maxLife,
        active: true
      }
    }

    function drawShootingStars(w: number, h: number) {
      shootTimer--
      if (shootTimer <= 0) {
        shootingStars.push(createShootingStar(w, h))
        shootTimer = Math.floor(rand(150, 380))
      }

      shootingStars = shootingStars.filter(ss => ss.active)

      shootingStars.forEach(ss => {
        ss.life++
        if (ss.life >= ss.maxLife) { ss.active = false; return }

        const progress = ss.life / ss.maxLife
        const alpha = progress < 0.25
          ? (progress / 0.25) * (isLight ? 0.45 : 0.85)
          : (isLight ? 0.45 : 0.85) * (1 - (progress - 0.25) / 0.75)

        ss.x += ss.vx
        ss.y += ss.vy

        const len = Math.hypot(ss.vx, ss.vy)
        const tailX = ss.x - (ss.vx / len) * ss.length
        const tailY = ss.y - (ss.vy / len) * ss.length

        const grad = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY)

        if (isLight) {
          grad.addColorStop(0, `rgba(180, 30, 30, ${alpha})`)
          grad.addColorStop(0.3, `rgba(200, 50, 50, ${alpha * 0.5})`)
          grad.addColorStop(1, 'rgba(200,50,50,0)')
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`)
          grad.addColorStop(0.2, `rgba(255, 200, 200, ${alpha * 0.6})`)
          grad.addColorStop(0.6, `rgba(220, 60, 60, ${alpha * 0.25})`)
          grad.addColorStop(1, 'rgba(0,0,0,0)')
        }

        ctx.save()
        ctx.beginPath()
        ctx.moveTo(ss.x, ss.y)
        ctx.lineTo(tailX, tailY)
        ctx.strokeStyle = grad
        ctx.lineWidth = isLight ? 1.2 : 2
        ctx.lineCap = 'round'
        if (!isLight && quality !== 'low') {
          ctx.shadowBlur = 10
          ctx.shadowColor = 'rgba(255, 120, 120, 0.5)'
        }
        ctx.stroke()

        // Head dot
        ctx.beginPath()
        ctx.arc(ss.x, ss.y, isLight ? 1.2 : 2, 0, Math.PI * 2)
        ctx.fillStyle = isLight ? `rgba(180,30,30,${alpha})` : `rgba(255,255,255,${alpha})`
        ctx.fill()
        ctx.restore()
      })
    }

    // ── Comet ─────────────────────────────────────────────────────────────────
    interface Comet {
      x: number; y: number
      vx: number; vy: number
      tailLength: number
      life: number; totalLife: number
      opacity: number
      active: boolean
      restartTimer: number
      restartDelay: number
    }

    const comet: Comet = {
      x: 0, y: 0, vx: 0, vy: 0,
      tailLength: 0,
      life: 0, totalLife: 0,
      opacity: 0,
      active: false,
      restartTimer: 0,
      restartDelay: Math.floor(rand(200, 500))
    }

    function launchComet(w: number, h: number) {
      const angle = rand(10, 28) * (Math.PI / 180)
      const speed = rand(0.5, 0.9)
      comet.x = rand(-200, w * 0.15)
      comet.y = rand(-60, h * 0.3)
      comet.vx = Math.cos(angle) * speed
      comet.vy = Math.sin(angle) * speed
      comet.tailLength = rand(180, 320)
      comet.totalLife = Math.floor(rand(1600, 2600))
      comet.life = 0
      comet.opacity = 0
      comet.active = true
    }

    function drawComet(w: number, h: number) {
      comet.life++
      const progress = comet.life / comet.totalLife

      if (progress < 0.08) {
        comet.opacity = progress / 0.08
      } else if (progress > 0.78) {
        comet.opacity = 1 - (progress - 0.78) / 0.22
      } else {
        comet.opacity = 1
      }

      if (comet.life >= comet.totalLife) {
        comet.active = false
        comet.restartTimer = 0
        comet.restartDelay = Math.floor(rand(600, 1400))
        return
      }

      comet.x += comet.vx
      comet.y += comet.vy

      const alpha = comet.opacity * (isLight ? 0.5 : 0.8)
      const len = Math.hypot(comet.vx, comet.vy)
      const tailX = comet.x - (comet.vx / len) * comet.tailLength
      const tailY = comet.y - (comet.vy / len) * comet.tailLength

      const tailGrad = ctx.createLinearGradient(comet.x, comet.y, tailX, tailY)

      if (isLight) {
        tailGrad.addColorStop(0, `rgba(160, 20, 20, ${alpha})`)
        tailGrad.addColorStop(0.15, `rgba(180, 40, 40, ${alpha * 0.6})`)
        tailGrad.addColorStop(0.5, `rgba(200, 60, 60, ${alpha * 0.2})`)
        tailGrad.addColorStop(1, 'rgba(200,60,60,0)')
      } else {
        tailGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`)
        tailGrad.addColorStop(0.06, `rgba(255, 220, 200, ${alpha * 0.85})`)
        tailGrad.addColorStop(0.25, `rgba(200, 70, 60, ${alpha * 0.4})`)
        tailGrad.addColorStop(0.6, `rgba(120, 20, 20, ${alpha * 0.15})`)
        tailGrad.addColorStop(1, 'rgba(0,0,0,0)')
      }

      ctx.save()

      // Core tail
      ctx.beginPath()
      ctx.moveTo(comet.x, comet.y)
      ctx.lineTo(tailX, tailY)
      ctx.strokeStyle = tailGrad
      ctx.lineWidth = isLight ? 1.8 : 2.5
      ctx.lineCap = 'round'
      if (!isLight && quality !== 'low') {
        ctx.shadowBlur = 16
        ctx.shadowColor = 'rgba(220, 60, 60, 0.45)'
      }
      ctx.stroke()

      // Soft wide glow tail (dark only)
      if (!isLight) {
        ctx.beginPath()
        ctx.moveTo(comet.x, comet.y)
        ctx.lineTo(tailX, tailY)
        ctx.strokeStyle = tailGrad
        ctx.lineWidth = 10
        ctx.globalAlpha = 0.12
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      // Head glow
      const headR = isLight ? 6 : 10
      const headGrad = ctx.createRadialGradient(comet.x, comet.y, 0, comet.x, comet.y, headR)
      if (isLight) {
        headGrad.addColorStop(0, `rgba(180, 30, 30, ${alpha})`)
        headGrad.addColorStop(1, 'rgba(180,30,30,0)')
      } else {
        headGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`)
        headGrad.addColorStop(0.4, `rgba(255, 200, 200, ${alpha * 0.7})`)
        headGrad.addColorStop(1, 'rgba(0,0,0,0)')
      }
      ctx.beginPath()
      ctx.arc(comet.x, comet.y, headR, 0, Math.PI * 2)
      ctx.fillStyle = headGrad
      if (!isLight && quality !== 'low') {
        ctx.shadowBlur = 25
        ctx.shadowColor = 'rgba(255,255,255,0.6)'
      }
      ctx.fill()
      ctx.restore()
    }

    // ── Original Particle System ──────────────────────────────────────────────
    class Particle {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      connections: number
      isSuper: boolean
      pulse: number
      pulseDir: number
      rotation: number

      constructor(w: number, h: number) {
        this.x = Math.random() * w
        this.y = Math.random() * h
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.isSuper = Math.random() > 0.94
        this.size = this.isSuper ? Math.random() * 2 + 2 : Math.random() * 1.5 + 1
        this.connections = 0
        this.pulse = 1
        this.pulseDir = 0.01 + Math.random() * 0.02
        this.rotation = Math.random() * Math.PI
      }

      update(w: number, h: number) {
        this.x += this.vx
        this.y += this.vy

        if (this.isSuper) {
          this.pulse += this.pulseDir
          if (this.pulse > 1.4 || this.pulse < 0.7) this.pulseDir *= -1
          this.rotation += 0.01
        }

        if (this.x < 0 || this.x > w) this.vx *= -1
        if (this.y < 0 || this.y > h) this.vy *= -1

        if (mouse.active) {
          const dx = mouse.x - this.x
          const dy = mouse.y - this.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius
            this.x -= (dx / distance) * force * 1.2
            this.y -= (dy / distance) * force * 1.2
          }
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        if (this.isSuper) {
          this.drawSuper(ctx)
        } else {
          const opacity = isLight ? 0.3 : Math.min(1, 0.4 + this.connections * 0.15)
          const color = isLight ? 'rgba(220, 38, 38, 0.6)' : `rgba(239, 68, 68, ${opacity})`
          if (!isLight && quality !== 'high') {
            const r = this.size + 10
            ctx.drawImage(glowSprite, this.x - r, this.y - r, r * 2, r * 2)
          }
          ctx.beginPath()
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
          ctx.fillStyle = color
          if (!isLight && quality === 'high') {
            ctx.shadowBlur = 10
            ctx.shadowColor = 'rgba(239, 68, 68, 0.5)'
          }
          ctx.fill()
          ctx.shadowBlur = 0
        }
      }

      drawSuper(ctx: CanvasRenderingContext2D) {
        const s = this.size * this.pulse
        const x = this.x
        const y = this.y

        ctx.save()
        ctx.beginPath()
        ctx.arc(x, y, s * 2, 0, Math.PI * 2)
        const grad = ctx.createRadialGradient(x, y, 0, x, y, s * 4)
        if (isLight) {
          grad.addColorStop(0, 'rgba(220, 38, 38, 0.8)')
          grad.addColorStop(1, 'rgba(220, 38, 38, 0)')
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)')
          grad.addColorStop(0.2, 'rgba(239, 68, 68, 0.8)')
          grad.addColorStop(1, 'rgba(239, 68, 68, 0)')
        }
        ctx.fillStyle = grad
        ctx.fill()

        ctx.translate(x, y)
        ctx.rotate(this.rotation)
        ctx.beginPath()
        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI / 2)
          const spikeLen = isLight ? s * 8 : s * 15
          const spikeWidth = s * 0.8
          const spikeGrad = ctx.createLinearGradient(0, 0, spikeLen, 0)
          if (isLight) {
            spikeGrad.addColorStop(0, 'rgba(220, 38, 38, 0.6)')
            spikeGrad.addColorStop(1, 'rgba(220, 38, 38, 0)')
          } else {
            spikeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.8)')
            spikeGrad.addColorStop(0.3, 'rgba(239, 68, 68, 0.4)')
            spikeGrad.addColorStop(1, 'rgba(239, 68, 68, 0)')
          }
          ctx.fillStyle = spikeGrad
          ctx.fillRect(0, -spikeWidth / 2, spikeLen, spikeWidth)
        }
        ctx.restore()

        ctx.beginPath()
        ctx.arc(x, y, s * 0.8, 0, Math.PI * 2)
        ctx.fillStyle = isLight ? '#dc2626' : '#ffffff'
        ctx.fill()
      }
    }

    // ── Resize / Init ──────────────────────────────────────────────────────────
    // The backing store stays at 1 CSS px per canvas px (as before): the scene
    // is soft glows and thin lines, and DPR 2-3 would multiply the per-frame
    // fill cost on phones by 4-9x for no visible gain.
    let lastWidth = 0
    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const w = parent.clientWidth
      const h = parent.clientHeight
      if (w === canvas.width && h === canvas.height) return
      canvas.width = w
      canvas.height = h
      if (w !== lastWidth) {
        // Real layout change (rotation, window resize): re-seed the scene.
        lastWidth = w
        init()
      } else {
        // Height-only change (mobile URL bar showing/hiding while scrolling):
        // keep the existing particles instead of re-creating them every time.
        for (const p of particles) if (p.y > h) p.y = Math.random() * h
      }
    }

    const init = () => {
      const pCount = particleCountFor(quality)
      particles = []
      for (let i = 0; i < pCount; i++) {
        particles.push(new Particle(canvas.width, canvas.height))
      }
      // Reset shooting stars
      shootingStars = []
      shootTimer = Math.floor(rand(60, 180))
      // Reset comet
      comet.active = false
      comet.restartTimer = 0
      comet.restartDelay = Math.floor(rand(200, 500))
    }

    // ── Animate ───────────────────────────────────────────────────────────────
    // Connection lines are grouped by opacity into LINE_BUCKETS paths and
    // stroked once per bucket, instead of one beginPath/stroke per pair
    // (hundreds of draw calls per frame on desktop). The opacity steps are
    // 0.3 / 16 ≈ 0.02 apart, which is not visible.
    const LINE_BUCKETS = 16
    const bucketPaths: Path2D[] = []
    const animate = (ts: number) => {
      watchFrame(ts)
      const W = canvas.width
      const H = canvas.height

      ctx.clearRect(0, 0, W, H)
      for (const p of particles) p.connections = 0
      for (let k = 0; k < LINE_BUCKETS; k++) bucketPaths[k] = new Path2D()

      // Particles + connections (original logic)
      const n = particles.length
      const maxDistSq = connectionDistance * connectionDistance
      for (let i = 0; i < n; i++) {
        const p = particles[i]
        p.update(W, H)
        for (let j = i + 1; j < n; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const distSq = dx * dx + dy * dy
          if (distSq < maxDistSq) {
            p.connections++
            p2.connections++
            const strength = 1 - Math.sqrt(distSq) / connectionDistance // 0..1
            const k = isLight ? 0 : Math.min(LINE_BUCKETS - 1, Math.floor(strength * LINE_BUCKETS))
            const path = bucketPaths[k]
            path.moveTo(p.x, p.y)
            path.lineTo(p2.x, p2.y)
          }
        }
      }

      // Lines first, then particles on top (same layering as before, where
      // each particle was drawn after its own lines).
      ctx.lineWidth = isLight ? 0.8 : 1.2
      if (isLight) {
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.08)'
        ctx.stroke(bucketPaths[0])
      } else {
        for (let k = 0; k < LINE_BUCKETS; k++) {
          const opacity = ((k + 0.5) / LINE_BUCKETS) * 0.3
          ctx.strokeStyle = `rgba(239, 68, 68, ${opacity.toFixed(3)})`
          ctx.stroke(bucketPaths[k])
        }
      }
      for (const p of particles) p.draw(ctx)

      // Shooting stars (on top of particles)
      drawShootingStars(W, H)

      // Comet
      if (comet.active) {
        drawComet(W, H)
      } else {
        comet.restartTimer++
        if (comet.restartTimer >= comet.restartDelay) {
          launchComet(W, H)
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    // ── Run only while visible ─────────────────────────────────────────────────
    // The loop stops when the hero is scrolled out of view or the tab is in the
    // background, and resumes where it left off.
    let onScreen = true
    const syncRunning = () => {
      const shouldRun = onScreen && document.visibilityState === 'visible'
      if (shouldRun && !animationFrameId) {
        lastFrameTs = 0
        animationFrameId = requestAnimationFrame(animate)
      } else if (!shouldRun && animationFrameId) {
        cancelAnimationFrame(animationFrameId)
        animationFrameId = 0
      }
    }
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      syncRunning()
    })
    visibilityObserver.observe(canvas)

    // ── Events ─────────────────────────────────────────────────────────────────
    const handleMouseMove = (e: MouseEvent) => {
      if (!onScreen) return
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = true
    }
    const handleMouseLeave = () => { mouse.active = false }

    // Coalesce resize bursts into one per frame.
    let resizeRaf = 0
    const onResize = () => {
      if (resizeRaf) return
      resizeRaf = requestAnimationFrame(() => { resizeRaf = 0; resize() })
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('visibilitychange', syncRunning)

    resize()
    syncRunning()

    return () => {
      observer.disconnect()
      visibilityObserver.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('visibilitychange', syncRunning)
      cancelAnimationFrame(animationFrameId)
      cancelAnimationFrame(resizeRaf)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.9,
        mixBlendMode: 'normal'
      }}
    />
  )
}
