'use client'
import { useState } from 'react'
import styles from './TimeCalculator.module.css'

const number = new Intl.NumberFormat('tr-TR')

/** Multiplies what the visitor enters. It promises no saving. */
export function TimeCalculator() {
  const [people, setPeople] = useState(5)
  const [hours, setHours] = useState(4)
  const weekly = people * hours

  return (
    <div className={styles.calculator}>
      <div className={styles.inputs}>
        <label htmlFor="hesap-kisi">Kaç kişi elle veri giriyor veya rapor hazırlıyor? <strong>{people} kişi</strong></label>
        <input id="hesap-kisi" type="range" min={1} max={50} value={people} aria-valuetext={`${people} kişi`} onChange={e => setPeople(Number(e.target.value))} />
        <label htmlFor="hesap-saat">Kişi başı haftada kaç saat? <strong>{hours} saat</strong></label>
        <input id="hesap-saat" type="range" min={1} max={20} value={hours} aria-valuetext={`${hours} saat`} onChange={e => setHours(Number(e.target.value))} />
      </div>
      <output htmlFor="hesap-kisi hesap-saat" className={styles.result}>
        <strong>{number.format(weekly * 52)} saat</strong>
        <span>yılda bu işlere gidiyor. Haftada {number.format(weekly)} saat eder.</span>
      </output>
    </div>
  )
}
