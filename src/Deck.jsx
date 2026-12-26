import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const number = n => String(n).padStart(2, '0')
const ease = 'cubic-bezier(.2,.75,.25,1)'

export default function Deck({ photos }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const front = useRef(null)
  const drag = useRef(null)
  const turning = useRef(false)
  const at = offset => (index + offset + photos.length) % photos.length

  useLayoutEffect(() => {
    if (!turning.current) return
    turning.current = false
    if (reduced()) return
    const card = front.current
    card.animate([
      { transform: getComputedStyle(card.nextElementSibling).transform },
      { transform: getComputedStyle(card).transform }
    ], { duration: 320, easing: ease })
  }, [index])

  function turn(step) {
    if (turning.current || drag.current) return
    const card = front.current
    turning.current = true
    setDirection(step)
    if (reduced()) return setIndex(at(step))
    const flight = card.animate([
      { translate: card.style.translate || '0px 0px', rotate: card.style.rotate || '0deg' },
      { translate: `${-step * 95}% -8%`, rotate: `${-step * 16}deg`, opacity: 0 }
    ], { duration: 270, easing: ease, fill: 'forwards' })
    flight.onfinish = () => setIndex(at(step))
  }

  function start(e) {
    if (!e.isPrimary || e.button !== 0 || turning.current || drag.current) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
  }

  function move(e) {
    if (drag.current?.id !== e.pointerId) return
    const dx = e.clientX - drag.current.x
    const dy = e.clientY - drag.current.y
    if (Math.abs(dx) > 6) setDirection(dx < 0 ? 1 : -1)
    e.currentTarget.style.translate = `${dx}px ${dy}px`
    e.currentTarget.style.rotate = `${Math.max(-16, Math.min(16, dx / 15))}deg`
  }

  function release(e) {
    if (drag.current?.id !== e.pointerId) return
    const dx = e.clientX - drag.current.x
    drag.current = null
    const card = e.currentTarget
    if (e.type === 'pointerup' && Math.abs(dx) > card.clientWidth * .16) {
      turn(dx < 0 ? 1 : -1)
      return
    }
    if (!reduced() && card.style.translate) {
      card.animate([
        { translate: card.style.translate, rotate: card.style.rotate },
        { translate: '0px 0px', rotate: '0deg' }
      ], { duration: 220, easing: ease })
    }
    card.style.translate = card.style.rotate = ''
  }

  function navigate(e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    turn(e.key === 'ArrowRight' ? 1 : -1)
  }

  return <div className="deck" role="group" aria-label="生活相册" onKeyDown={navigate}>
    <div className="stack" tabIndex={0} role="group" aria-label="拖动照片或使用左右方向键翻看">
      {['front', 'middle', 'back'].map((layer, i) => {
        const photo = photos[at([0, direction, -direction][i])]
        return <figure className={'print ' + layer} key={layer + index} aria-hidden={i > 0}
          {...(i === 0 && { ref: front, onPointerDown: start, onPointerMove: move,
            onPointerUp: release, onLostPointerCapture: release, onPointerCancel: release })}>
          <img src={photo.src} alt={photo.alt} draggable={false} />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      })}
    </div>
    <div className="deckNav">
      <button aria-label="上一张照片" onClick={() => turn(-1)}><ArrowLeft /></button>
      <span role="status" aria-atomic="true">{number(index + 1)} / {number(photos.length)}</span>
      <button aria-label="下一张照片" onClick={() => turn(1)}><ArrowRight /></button>
    </div>
  </div>
}
