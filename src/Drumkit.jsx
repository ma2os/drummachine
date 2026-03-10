import { useCallback, useEffect, useRef, useState } from 'react'

const PAD_IDS = [
  ['kick', 'snare'],      // Kick + Snare
  ['tom1', 'tom2'],       // Toms
  ['hatClosed', 'hatOpen'], // Hats
]
const ROW_LABELS = ['Kick + Snare', 'Toms', 'Hats']

// Key bindings: top-left to bottom-right (Q W, A S, Z X)
const KEY_TO_PAD = {
  q: 'kick',
  w: 'snare',
  a: 'tom1',
  s: 'tom2',
  z: 'hatClosed',
  x: 'hatOpen',
}

function Drumkit() {
  const audioContextRef = useRef(null)
  const [pressedPad, setPressedPad] = useState(null)

  const playSound = useCallback((padId) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)()
    }
    const ctx = audioContextRef.current
    const now = ctx.currentTime

    if (padId === 'kick') {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.setValueAtTime(150, now)
      osc.frequency.exponentialRampToValueAtTime(0.01, now + 0.2)
      osc.type = 'sine'
      gain.gain.setValueAtTime(0.5, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2)
      osc.start(now)
      osc.stop(now + 0.2)
    } else if (padId === 'snare') {
      const noise = ctx.createBufferSource()
      const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate)
      const data = noiseBuffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.5
      noise.buffer = noiseBuffer
      const noiseGain = ctx.createGain()
      noise.connect(noiseGain)
      noiseGain.connect(ctx.destination)
      noiseGain.gain.setValueAtTime(0.4, now)
      noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.2)
      noise.start(now)
      noise.stop(now + 0.2)
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.setValueAtTime(200, now)
      osc.type = 'triangle'
      gain.gain.setValueAtTime(0.2, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1)
      osc.start(now)
      osc.stop(now + 0.1)
    } else if (padId.startsWith('tom')) {
      const freq = padId === 'tom1' ? 120 : 90
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.setValueAtTime(freq, now)
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.25)
      osc.type = 'sine'
      gain.gain.setValueAtTime(0.4, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25)
      osc.start(now)
      osc.stop(now + 0.25)
    } else if (padId === 'hatClosed') {
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate)
      const d = buf.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.3
      const src = ctx.createBufferSource()
      src.buffer = buf
      const g = ctx.createGain()
      src.connect(g)
      g.connect(ctx.destination)
      g.gain.setValueAtTime(0.4, now)
      g.gain.exponentialRampToValueAtTime(0.01, now + 0.05)
      src.start(now)
      src.stop(now + 0.05)
    } else if (padId === 'hatOpen') {
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate)
      const d = buf.getChannelData(0)
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.25
      const src = ctx.createBufferSource()
      src.buffer = buf
      const g = ctx.createGain()
      src.connect(g)
      g.connect(ctx.destination)
      g.gain.setValueAtTime(0.35, now)
      g.gain.exponentialRampToValueAtTime(0.01, now + 0.2)
      src.start(now)
      src.stop(now + 0.2)
    }
  }, [])

  const handlePadDown = useCallback((padId) => {
    setPressedPad(padId)
    playSound(padId)
  }, [playSound])

  const handlePadUp = useCallback(() => {
    setPressedPad(null)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key?.toLowerCase()
      const padId = KEY_TO_PAD[key]
      if (!padId || e.repeat) return
      e.preventDefault()
      handlePadDown(padId)
    }
    const handleKeyUp = (e) => {
      const key = e.key?.toLowerCase()
      if (KEY_TO_PAD[key]) {
        e.preventDefault()
        handlePadUp()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [handlePadDown, handlePadUp])

  return (
    <>
      <div className="waveform-visualizer" aria-hidden="true" />
      <div className="instrument-pads">
        {PAD_IDS.map((row, rowIndex) => (
          <div key={ROW_LABELS[rowIndex]} className="instrument-row">
            <p className="instrument-row-label">{ROW_LABELS[rowIndex]}</p>
            <div className="instrument-buttons">
              {row.map((padId) => (
                <button
                  key={padId}
                  type="button"
                  className={`drum-pad ${pressedPad === padId ? 'pressed' : ''}`}
                  onMouseDown={() => handlePadDown(padId)}
                  onMouseUp={handlePadUp}
                  onMouseLeave={handlePadUp}
                  onTouchStart={(e) => { e.preventDefault(); handlePadDown(padId); }}
                  onTouchEnd={(e) => { e.preventDefault(); handlePadUp(); }}
                  aria-label={`Play ${padId}`}
                  title={Object.entries(KEY_TO_PAD).find(([, id]) => id === padId)?.[0]?.toUpperCase() ?? ''}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Drumkit
