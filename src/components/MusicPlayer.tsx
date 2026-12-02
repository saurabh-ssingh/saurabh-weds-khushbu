import { useImperativeHandle, useRef, useState, type Ref } from 'react'
import { Music2, VolumeX } from 'lucide-react'
import { wedding } from '../data/weddingConfig'

export interface MusicPlayerHandle {
  play: () => Promise<void>
}

interface MusicPlayerProps {
  ref: Ref<MusicPlayerHandle>
  visible: boolean
}

export default function MusicPlayer({ ref, visible }: MusicPlayerProps) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)

  async function play() {
    const track = audio.current
    if (!track) return
    setError(false)
    try {
      await track.play()
    } catch (cause) {
      if (!(cause instanceof DOMException && cause.name === 'AbortError')) setError(true)
    }
  }

  useImperativeHandle(ref, () => ({ play }))

  function toggle() {
    const track = audio.current
    if (track?.paused) void play()
    else track?.pause()
  }

  return <>
    <div className="music-control" style={{ display: visible ? undefined : 'none' }}>
      {error && <span role="status">Music couldn’t start. Tap to retry.</span>}
      <button type="button" className="icon-button" aria-label={playing ? 'Pause background music' : 'Play background music'} aria-pressed={playing} onClick={toggle}>
        {playing ? <Music2 size={19} /> : <VolumeX size={19} />}
      </button>
    </div>
    <audio ref={audio} src={wedding.music} loop preload="none" onPause={() => setPlaying(false)}
      onPlaying={() => { setPlaying(true); setError(false) }} onError={() => { setPlaying(false); setError(true) }} />
  </>
}
