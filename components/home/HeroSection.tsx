'use client'
import { useState, useEffect, useRef, memo } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, RefreshCw, Download, User, Database, 
  Send, Zap, RotateCcw, Mail, Globe, 
  Monitor, Activity, ShieldCheck, Rocket,
  ArrowRight
} from 'lucide-react'
import styles from './HeroSection.module.css'
import ParticleBackground from './ParticleBackground'

const terminalLogs = [
  { time: '10:42:15', text: 'Sistem başlatıldı', Icon: Play, color: '#10B981' },
  { time: '10:42:16', text: 'Bağlantı kontrolü yapıldı', Icon: RefreshCw, color: '#3B82F6' },
  { time: '10:42:17', text: 'Form verileri alındı', Icon: Download, color: '#F59E0B' },
  { time: '10:42:18', text: 'Müşteri kaydı oluşturuldu', Icon: User, color: '#8B5CF6' },
  { time: '10:42:19', text: 'Veritabanına kaydedildi', Icon: Database, color: '#10B981' },
  { time: '10:42:20', text: 'Telegram bildirimi gönderildi', Icon: Send, color: '#0EA5E9' },
  { time: '10:42:21', text: 'Otomasyon tetiklendi', Icon: Zap, color: '#EF4444' },
  { time: '10:42:22', text: 'İşlemler senkronize edildi', Icon: RotateCcw, color: '#F59E0B' },
  { time: '10:42:23', text: 'E-posta bildirimi gönderildi', Icon: Mail, color: '#F97316' },
  { time: '10:42:24', text: 'API isteği başarıyla tamamlandı', Icon: Globe, color: '#3B82F6' },
  { time: '10:42:25', text: 'Sunucu durumu: AKTİF', Icon: Monitor, color: '#10B981' },
  { time: '10:42:26', text: 'Sistem kaynakları kontrol edildi', Icon: Activity, color: '#8B5CF6' },
  { time: '10:42:27', text: 'Yedekleme tamamlandı', Icon: ShieldCheck, color: '#10B981' },
  { time: '10:42:28', text: 'Proje yayına alındı', Icon: Rocket, color: '#EF4444' },
]

type LogLine = (typeof terminalLogs)[number] & { id: number }

// The terminal re-renders every 1.5s; keeping its state here means the rest of
// the hero (headline, canvas) no longer re-renders with it.
const HeroTerminal = memo(function HeroTerminal() {
  const [visibleLogs, setVisibleLogs] = useState<LogLine[]>([])
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let nextId = 0
    let interval: ReturnType<typeof setInterval> | undefined
    let onScreen = true
    const tick = () => {
      const id = nextId++
      // Stable, unique keys: exactly one line enters and one leaves per tick
      // (index-based keys re-mounted all 13 lines on every tick once scrolling).
      setVisibleLogs(prev => {
        const next = [...prev, { ...terminalLogs[id % terminalLogs.length], id }]
        if (next.length > 13) next.shift()
        return next
      })
    }
    const sync = () => {
      const run = onScreen && document.visibilityState === 'visible'
      if (run && !interval) interval = setInterval(tick, 1500)
      if (!run && interval) { clearInterval(interval); interval = undefined }
    }
    // Pause while the hero is scrolled away or the tab is in the background.
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync() })
    if (rootRef.current) io.observe(rootRef.current)
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync); if (interval) clearInterval(interval) }
  }, [])

  return (
    <div className={styles.terminal} ref={rootRef}>
      <div className={styles.terminalHeader}>
        <div className={styles.dots}>
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </div>
        <div className={styles.terminalTitle}>trmn-system — terminal</div>
        <div className={styles.liveBadge}>
          <span className={styles.liveDot} />
          CANLI
        </div>
      </div>
      
      <div className={styles.terminalBody}>
        <div className={styles.logContainer}>
          <AnimatePresence mode="popLayout">
            {visibleLogs.map((log) => (
              <motion.div 
                key={log.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={styles.logLine}
              >
                <span className={styles.logTime}>[{log.time}]</span>
                <log.Icon size={14} style={{ color: log.color, flexShrink: 0 }} />
                <span className={styles.logText}>{log.text}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        <div className={styles.promptLine}>
          <span className={styles.promptText}>trmn@system:~$</span>
          <span className={styles.cursor} />
        </div>
      </div>
      
      <div className={styles.terminalGlow} />
    </div>
  )
})

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <ParticleBackground />
      
      <div className={styles.bgGlows}>
        <div className={styles.glowRed} />
        <div className={styles.glowNavy} />
      </div>

      <div className="container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <h1 className={`${styles.headline} ${styles.enterSlide}`}>
              Global Standartlarda<br />
              <span className={styles.accent}>Dijital Çözümler</span>
            </h1>

            <p className={`${styles.sub} ${styles.enterX} ${styles.delay1}`}>
              TRMN Digital olarak Diyarbakır'daki işletmeler için dünya standartlarında web siteleri, 
              özel yazılım sistemleri ve sonuç odaklı dijital stratejiler geliştiriyoruz.
            </p>

            <div className={`${styles.ctas} ${styles.enterY} ${styles.delay2}`}>
              <Link href="/hizmetler" className={`${styles.btnPrimary} btn btn-lg`}>
                Hizmetlerimiz <ArrowRight size={18} />
              </Link>
              <Link href="/projeler" className={`${styles.btnSecondary} btn btn-lg`}>
                Projelerimizi İnceleyin <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div className={`${styles.visual} ${styles.enterScale}`}>
            <HeroTerminal />
          </div>
        </div>
      </div>
    </section>
  )
}
