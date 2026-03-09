import React from 'react'
import { useDroppable } from '@dnd-kit/core'

type DropZoneProps = {
    id: string
    title: string
    icon: React.ReactNode
    colorClass: string
}

const DropZone = ({id, title, icon, colorClass}: DropZoneProps) => {
    
    const {isOver, setNodeRef} = useDroppable({id})

  return (
    <div 
        ref={setNodeRef}
        className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 border-dashed transition-all ${
            isOver ? `bg-${colorClass}/20 border-${colorClass} scale-105` : `border-surface-light text-secondary`
        }`}
    >
        <div className={`transition-colors ${isOver ? `text-${colorClass}` : 'text-secondary'}`}>
            {icon}
        </div>
        <span className="text-sm font-medium mt-2 text-text-light">{title}</span>
    </div>
  )
}

export default DropZone