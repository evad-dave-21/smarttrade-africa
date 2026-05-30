import React from 'react'
import { useApp } from '../context/AppContext'
import { CheckCircle, AlertTriangle, Info, XCircle } from 'lucide-react'

export default function Notification() {
  const { notification } = useApp()
  if (!notification) return null
  const map = {
    info: { bg:'rgba(138,180,180,0.12)', border:'rgba(138,180,180,0.28)', icon:<Info size={14}/>, color:'var(--accent)' },
    success: { bg:'rgba(106,173,138,0.12)', border:'rgba(106,173,138,0.28)', icon:<CheckCircle size={14}/>, color:'var(--green)' },
    warn: { bg:'rgba(184,154,90,0.12)', border:'rgba(184,154,90,0.28)', icon:<AlertTriangle size={14}/>, color:'var(--amber)' },
    error: { bg:'rgba(184,106,106,0.12)', border:'rgba(184,106,106,0.28)', icon:<XCircle size={14}/>, color:'var(--red)' },
  }
  const c = map[notification.type] || map.info
  return (
    <div className="toast glass" style={{ background:c.bg, borderColor:c.border, color:c.color }}>
      {c.icon}
      <span style={{ color:'var(--text-primary)', fontSize:'0.86rem' }}>{notification.msg}</span>
    </div>
  )
}
