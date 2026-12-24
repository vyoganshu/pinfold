import {useEffect, useRef, useState} from 'react'
import {Check, X} from 'lucide-react'
import {Button} from './ui'
import './trial.css'

export type TrialProps = {
  title: string
  onClose: () => void
  imageUrl?: string
  defaultPoint?: readonly [number, number]
  prompt?: string
  savedPrompt?: string
  placeholder?: string
  submitLabel?: string
  editLabel?: string
  resetNote?: string
}

// Self-contained template interaction. No form submissions or saved personal data.
export function Trial({
  title,
  onClose,
  imageUrl,
  defaultPoint = [62, 40],
  prompt = 'Pick a spot on the photo and leave a note.',
  savedPrompt = 'Your note is pinned to this preview.',
  placeholder = 'What would you change?',
  submitLabel = 'Pin feedback',
  editLabel = 'Edit note',
  resetNote = 'This sample resets when you close it.',
}: TrialProps) {
  const dialog=useRef<HTMLDialogElement>(null)
  const [point,place]=useState<[number,number]>([defaultPoint[0],defaultPoint[1]])
  const [note,write]=useState('')
  const [saved,save]=useState(false)
  useEffect(()=>{
    const el=dialog.current!
    const opener=document.activeElement instanceof HTMLElement && document.activeElement!==document.body
      ? document.activeElement
      : null
    el.showModal()
    return ()=>{
      el.close()
      if(opener?.isConnected) opener.focus()
    }
  },[])
  return <dialog className="pf-trial" ref={dialog} onCancel={onClose} aria-label={title}
    onClick={e=>{if(e.target===e.currentTarget) onClose()}}>
    <div>
      <div className="flex justify-between items-center"><h2>{title}</h2>
        <button type="button" aria-label="Close" onClick={onClose} className="p-2"><X size={22}/></button>
      </div>
      <p>{saved?savedPrompt:prompt}</p>
      <button
        type="button"
        className="pf-photo"
        disabled={saved}
        style={imageUrl ? { backgroundImage: `url(${JSON.stringify(imageUrl)})` } : undefined}
        aria-label="Place feedback pin. Use arrow keys to move."
        onClick={e=>{
          if(!e.detail) return
          const rect=e.currentTarget.getBoundingClientRect()
          place([100*(e.clientX-rect.left)/rect.width,100*(e.clientY-rect.top)/rect.height])
        }}
        onKeyDown={e=>{
          if(!e.key.startsWith('Arrow')) return
          e.preventDefault()
          const [x,y]=point
          place([
            Math.max(0,Math.min(100,x+(e.key==='ArrowRight'?5:e.key==='ArrowLeft'?-5:0))),
            Math.max(0,Math.min(100,y+(e.key==='ArrowDown'?5:e.key==='ArrowUp'?-5:0))),
          ])
        }}>
        <span style={{left:point[0]+'%',top:point[1]+'%'}}>1</span>
      </button>
      {saved?<><blockquote>{note}</blockquote>
        <Button type="button" onClick={()=>save(false)}>{editLabel}</Button></>:
        <form onSubmit={e=>{e.preventDefault();if(note.trim())save(true)}}>
          <textarea required aria-label="Feedback" maxLength={350} placeholder={placeholder} value={note} onChange={e=>write(e.target.value)}/>
          <Button type="submit" variant="primary" disabled={!note.trim()}><Check size={16}/>{submitLabel}</Button>
        </form>}
      <small>{resetNote}</small>
    </div>
  </dialog>
}
