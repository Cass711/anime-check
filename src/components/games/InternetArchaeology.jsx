import { useEffect, useRef, useState } from 'react'
import { archiveGame, hiddenMemoryFile, hiddenEndingFile, puzzles } from '../../archiveData.js'
import { unlockAchievement, recordPlay } from '../../games.js'
import HowToPlay from './HowToPlay.jsx'
import { COPY } from '../../copy.js'

const PROGRESS_KEY = 'archaeology_progress'

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}')
  } catch {
    return {}
  }
}

function saveProgress(p) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(p))
  } catch {
    /* ignore */
  }
}

function Window({ title, icon, onBack, onClose, children }) {
  const [offset, setOffset] = useState(null)
  const startRef = useRef(null)

  function onTitleMouseDown(e) {
    if (e.target.closest('button')) return
    startRef.current = { x: e.clientX, y: e.clientY, ox: offset?.x || 0, oy: offset?.y || 0 }
    const move = (ev) => {
      setOffset({ x: startRef.current.ox + (ev.clientX - startRef.current.x), y: startRef.current.oy + (ev.clientY - startRef.current.y) })
    }
    const up = () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseup', up)
    }
    document.addEventListener('mousemove', move)
    document.addEventListener('mouseup', up)
  }

  return (
    <div
      className="arch-window"
      style={offset ? { transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))` } : undefined}
    >
      <div className="arch-win-title" onMouseDown={onTitleMouseDown}>
        <span className="arch-win-title-icon">{icon}</span>
        <span className="arch-win-title-text">{title}</span>
        <span className="arch-win-btns">
          {onBack && (
            <button className="arch-win-btn" onClick={onBack} title="返回">
              ◀
            </button>
          )}
          <button className="arch-win-btn" onClick={onClose} title="关闭">
            ✕
          </button>
        </span>
      </div>
      <div className="arch-win-body">{children}</div>
    </div>
  )
}

export default function InternetArchaeology({ onBack }) {
  const [progress, setProgress] = useState(loadProgress)
  const [view, setView] = useState(null) // null=桌面 | {type:'folder',folder} | {type:'file',file}
  const [stack, setStack] = useState([])
  const [glitch, setGlitch] = useState(false)
  const [chapterMsg, setChapterMsg] = useState(false)
  const [endingMsg, setEndingMsg] = useState(false)
  const [pwdFolder, setPwdFolder] = useState(null)
  const [pwdValue, setPwdValue] = useState('')
  const [pwdError, setPwdError] = useState('')
  const [puzzleFile, setPuzzleFile] = useState(null)
  const [puzzleValue, setPuzzleValue] = useState('')
  const [puzzleError, setPuzzleError] = useState('')
  const [memoriesOpened, setMemoriesOpened] = useState(0)

  const openedFiles = progress.openedFiles || []
  const vanishedFiles = progress.vanishedFiles || []
  const unlockedFolders = progress.unlockedFolders || []
  const unlockedFiles = progress.unlockedFiles || []

  function markOpened(fileId) {
    setProgress((p) => {
      const n = { ...p, openedFiles: [...new Set([...(p.openedFiles || []), fileId])] }
      saveProgress(n)
      return n
    })
  }

  function vanish(fileId) {
    setProgress((p) => {
      const n = { ...p, vanishedFiles: [...new Set([...(p.vanishedFiles || []), fileId])] }
      saveProgress(n)
      return n
    })
  }

  function unlock(folderId) {
    setProgress((p) => {
      const n = { ...p, unlockedFolders: [...new Set([...(p.unlockedFolders || []), folderId])] }
      saveProgress(n)
      return n
    })
  }

  function markChapterDone() {
    unlockAchievement('archaeology', 'chapter')
    recordPlay('archaeology', 1)
    setProgress((p) => {
      const n = { ...p, chapterDone: true }
      saveProgress(n)
      return n
    })
  }

  function markEnding() {
    unlockAchievement('archaeology', 'hidden_ending')
    setProgress((p) => {
      const n = { ...p, hiddenEnding: true }
      saveProgress(n)
      return n
    })
  }

  function pushView(v) {
    setStack((s) => [...s, view])
    setView(v)
  }

  function goBack() {
    const prev = stack[stack.length - 1]
    setStack((s) => s.slice(0, -1))
    setView(prev || null)
  }

  function closeWindow() {
    setView(null)
    setStack([])
  }

  function openFolder(folder) {
    if (folder.id === 'memories') setMemoriesOpened((m) => m + 1)
    pushView({ type: 'folder', folder })
  }

  function openIcon(icon) {
    if (icon.type === 'file') {
      pushView({
        type: 'file',
        file: { id: icon.id, name: icon.label, title: 'DO_NOT_OPEN', icon: icon.icon, lines: icon.content },
      })
      markOpened(icon.id)
      setTimeout(() => setGlitch(true), 700)
      setTimeout(() => setGlitch(false), 3000)
      return
    }
    if (icon.id === 'unknown' && !unlockedFolders.includes('unknown')) {
      setPwdFolder(icon)
      setPwdValue('')
      setPwdError('')
      return
    }
    openFolder(icon)
  }

  function openFile(folder, file) {
    if (file.locked && !unlockedFiles.includes(file.id)) {
      setPuzzleFile(file)
      setPuzzleValue('')
      setPuzzleError('')
      return
    }
    pushView({ type: 'file', file })
    markOpened(file.id)
    if (file.vanish) {
      vanish(file.id)
      // 若当前正打开的是这个会消失的文件，关闭它
      setView((v) => (v && v.type === 'folder' ? v : v))
    }
    if (file.id === 'final_message') {
      markChapterDone()
      setChapterMsg(true)
    }
    if (file.id === 'restore') {
      markEnding()
      setEndingMsg(true)
    }
  }

  function unlockFile(fileId) {
    setProgress((p) => {
      const n = { ...p, unlockedFiles: [...new Set([...(p.unlockedFiles || []), fileId])] }
      saveProgress(n)
      return n
    })
  }

  function submitPuzzle() {
    const p = puzzles.find((x) => x.id === puzzleFile?.puzzleId)
    if (!p) return
    if (puzzleValue.trim().toUpperCase() === p.answer.toUpperCase()) {
      unlockFile(puzzleFile.id)
      setPuzzleFile(null)
      pushView({ type: 'file', file: puzzleFile })
      markOpened(puzzleFile.id)
    } else {
      setPuzzleError('WRONG ANSWER. 再想想线索。')
    }
  }

  function submitPassword() {
    if (pwdValue.trim().toUpperCase() === archiveGame.password) {
      unlock('unknown')
      const folder = archiveGame.desktop.find((d) => d.id === 'unknown')
      setPwdFolder(null)
      setPwdValue('')
      setPwdError('')
      openFolder(folder)
    } else {
      setPwdError('ACCESS DENIED. WRONG PASSWORD.')
    }
  }

  function getFolderFiles(folder) {
    let files = (folder.files || []).filter((f) => !vanishedFiles.includes(f.id))
    if (folder.id === 'memories' && memoriesOpened >= 2) {
      files = [...files, hiddenMemoryFile]
    }
    if (folder.id === 'recycle' && isEndingReady()) {
      files = [...files, hiddenEndingFile]
    }
    return files
  }

  function isEndingReady() {
    return archiveGame.hiddenEndingRequires.every((id) => openedFiles.includes(id)) && unlockedFolders.includes('unknown')
  }

  function resetProgress() {
    if (!window.confirm('清除所有探索进度，从头开始？')) return
    localStorage.removeItem(PROGRESS_KEY)
    setProgress({})
    setView(null)
    setStack([])
    setMemoriesOpened(0)
    setChapterMsg(false)
    setEndingMsg(false)
  }

  const done = progress.chapterDone

  return (
    <div className="archaeology">
      <div className="arch-top">
        <button className="back-link" onClick={onBack}>
          ← 返回大厅
        </button>
        <div className="arch-top-title">
          <span className="arch-top-en">INTERNET ARCHAEOLOGY</span>
          <span className="arch-top-cn">互联网考古</span>
        </div>
        <button className="arch-reset" onClick={resetProgress} title="清除进度">
          ↺ RESET
        </button>
      </div>

      <div className="arch-sub">SOME THINGS WERE NEVER MEANT TO BE FOUND.</div>

      <HowToPlay rules={COPY.games.archaeology.rules} />

      <div className={`arch-desktop ${glitch ? 'glitching' : ''}`}>
        {!view && (
          <div className="arch-icons">
            {archiveGame.desktop.map((icon) => (
              <button
                key={icon.id}
                className={`arch-icon ${icon.id === 'unknown' && !unlockedFolders.includes('unknown') ? 'locked' : ''}`}
                onClick={() => openIcon(icon)}
              >
                <span className="arch-icon-img">{icon.icon}</span>
                <span className="arch-icon-label">
                  {icon.id === 'unknown' && !unlockedFolders.includes('unknown') ? '🔒 ' : ''}
                  {icon.label}
                </span>
              </button>
            ))}
          </div>
        )}

        {view && view.type === 'folder' && (
          <Window title={view.folder.label} icon="▣" onBack={goBack} onClose={closeWindow}>
            <div className="arch-filelist">
              {getFolderFiles(view.folder).map((f) => (
                <button
                  key={f.id}
                  className={`arch-file ${openedFiles.includes(f.id) ? 'read' : ''}`}
                  onClick={() => openFile(view.folder, f)}
                >
                  <span className="arch-file-icon">{f.icon}</span>
                  <span className="arch-file-name">{f.name}</span>
                  {openedFiles.includes(f.id) && <span className="arch-file-read">✓</span>}
                </button>
              ))}
              {getFolderFiles(view.folder).length === 0 && (
                <div className="arch-empty">（这个文件夹是空的）</div>
              )}
            </div>
          </Window>
        )}

        {view && view.type === 'file' && (
          <Window title={view.file.name} icon={view.file.icon} onBack={goBack} onClose={closeWindow}>
            <div className="arch-fileview">
              <div className="arch-fileview-title">{view.file.title}</div>
              <div className="arch-fileview-lines">
                {view.file.lines.map((l, i) =>
                  l === '' ? <div key={i} className="arch-blank" /> : <div key={i}>{l}</div>,
                )}
              </div>
            </div>
          </Window>
        )}
      </div>

      {pwdFolder && (
        <div className="arch-modal" onClick={() => setPwdFolder(null)}>
          <div className="arch-pwd" onClick={(e) => e.stopPropagation()}>
            <div className="arch-pwd-title">🔒 {pwdFolder.label}</div>
            <div className="arch-pwd-hint">ENTER PASSWORD:</div>
            <input
              className="arch-pwd-input"
              value={pwdValue}
              maxLength={10}
              onChange={(e) => setPwdValue(e.target.value)}
              autoFocus
            />
            {pwdError && <div className="arch-pwd-error">{pwdError}</div>}
            <div className="arch-pwd-actions">
              <button className="btn ghost" onClick={() => setPwdFolder(null)}>
                CANCEL
              </button>
              <button className="btn primary" onClick={submitPassword}>
                UNLOCK
              </button>
            </div>
          </div>
        </div>
      )}

      {puzzleFile && (
        <div className="arch-modal" onClick={() => setPuzzleFile(null)}>
          <div className="arch-pwd" onClick={(e) => e.stopPropagation()}>
            <div className="arch-pwd-title">🔒 {puzzleFile.title}</div>
            <div className="arch-puzzle-q">{puzzles.find((p) => p.id === puzzleFile.puzzleId)?.question}</div>
            <div className="arch-puzzle-hint">提示：{puzzles.find((p) => p.id === puzzleFile.puzzleId)?.hint}</div>
            <input
              className="arch-pwd-input"
              value={puzzleValue}
              maxLength={20}
              onChange={(e) => setPuzzleValue(e.target.value)}
              autoFocus
            />
            {puzzleError && <div className="arch-pwd-error">{puzzleError}</div>}
            <div className="arch-pwd-actions">
              <button className="btn ghost" onClick={() => setPuzzleFile(null)}>
                CANCEL
              </button>
              <button className="btn primary" onClick={submitPuzzle}>
                UNLOCK
              </button>
            </div>
          </div>
        </div>
      )}

      {chapterMsg && (
        <div className="arch-modal">
          <div className="arch-pwd arch-chapter">
            <div className="arch-chapter-line1">CHAPTER 01 COMPLETED.</div>
            <div className="arch-chapter-line2">THE DATA IS STILL INCOMPLETE.</div>
            <div className="arch-chapter-note">（第一章结束。更多章节，敬请期待。）</div>
            <button className="btn primary" onClick={() => setChapterMsg(false)}>
              CONTINUE
            </button>
          </div>
        </div>
      )}

      {endingMsg && (
        <div className="arch-modal">
          <div className="arch-pwd arch-ending">
            <div className="arch-ending-line">HIDDEN ENDING</div>
            <div className="arch-ending-title">SIGNAL RECEIVED</div>
            <div className="arch-ending-note">你找到了那个被删除的告别。</div>
            <button className="btn primary" onClick={() => setEndingMsg(false)}>
              CLOSE
            </button>
          </div>
        </div>
      )}

      {glitch && (
        <div className="arch-glitch">
          <div className="arch-glitch-text">SYSTEM ERROR</div>
          <div className="arch-glitch-sub">SOME FILES SHOULD NOT BE OPENED.</div>
        </div>
      )}

      {done && (
        <div className="arch-progress">▸ CHAPTER 01: COMPLETED</div>
      )}
    </div>
  )
}
