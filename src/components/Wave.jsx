import { useState } from 'react'
import MessageBoard from './MessageBoard.jsx'
import Whisper from './Whisper.jsx'
import Bottle from './Bottle.jsx'
import Poem from './Poem.jsx'
import { COPY } from '../copy.js'

const SECTIONS = [
  { id: 'board', file: 'PUBLIC_MESSAGE.exe', label: '公开留言' },
  { id: 'whisper', file: 'PRIVATE_SIGNAL.exe', label: '悄悄话' },
  { id: 'bottle', file: 'MESSAGE_IN_BOTTLE.exe', label: '漂流瓶' },
  { id: 'poem', file: 'DUAL_POETRY.exe', label: '双人诗歌' },
]

export default function Wave() {
  const [section, setSection] = useState('board')

  return (
    <div className="wave">
      <div className="window-title">▦ C:\HUMAN_DATABASE\COMMS\</div>
      <div className="wave-intro">
        <div className="wave-pitch">{COPY.radio.pitch}</div>
        <div className="wave-guide">{COPY.radio.intro}</div>
      </div>
      <div className="seg">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            className={`seg-btn ${section === s.id ? 'active' : ''}`}
            onClick={() => setSection(s.id)}
          >
            <span className="seg-file">{s.file}</span>
            <span className="seg-label">{s.label}</span>
          </button>
        ))}
      </div>

      {section === 'board' && <MessageBoard />}
      {section === 'whisper' && <Whisper />}
      {section === 'bottle' && <Bottle />}
      {section === 'poem' && <Poem />}
    </div>
  )
}
