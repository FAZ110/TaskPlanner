import type { Task } from "../types"
import { useDraggable } from "@dnd-kit/core"
import { CSS } from "@dnd-kit/utilities"


type TaskCardProp = {
    task: Task
    onDelete: (id: string) => void
    onToggleComplete: (task: Task) => void
    onEdit: (task: Task) => void
}

function TaskCard({task, onDelete, onToggleComplete, onEdit}:TaskCardProp){

    const {attributes, listeners, setNodeRef, transform, isDragging} = useDraggable({
        id: task.id,
        data: {task}
    })

    const style = {
        transform: CSS.Translate.toString(transform),
        opacity: isDragging ? 0.6 : 1,
        zIndex: isDragging ? 50 : 'auto',
    }

    const timeMatch = task.startTime.match(/T(\d{2}:\d{2})/);
    const timeString = timeMatch ? timeMatch[1] : '';

    return (

        <div 
        ref={setNodeRef}
        style={style}
        className={`p-4 rounded-xl bg-surface-light border-l-4 ${task.color} flex justify-between items-center group transition-all hover:bg-surface-light/80 ${task.isCompleted ? 'opacity-50 grayscale' : ''}`}>
            
            <div className="flex items-center gap-3 w-full">
                <div 
                    {...attributes} 
                    {...listeners}
                    className="mt-1 cursor-grab active:cursor-grabbing text-secondary hover:text-text-light touch-action-none"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" /></svg>
                </div>

                <input 
                    type="checkbox" 
                    checked={task.isCompleted}
                    onChange={() => onToggleComplete(task)}
                    className="mt-1 w-5 h-5 accent-accent cursor-pointer"
                />
                
                <div className="flex-1">
                    <h3 className={`font-bold text-text-light ${task.isCompleted ? 'line-through' : ''}`}>
                        {task.title}
                    </h3>
                    <p className="text-sm text-secondary mt-1 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {timeString} ({task.durationMinutes}m)
                    </p>
                </div>
            </div>
            
            <div className="opacity-0 group-hover:opacity-100 flex gap-2 transition-all">
                <button 
                    onClick={() => onEdit(task)}
                    className="p-2 text-secondary hover:text-accent transition-colors cursor-pointer"
                    title="Edit Task"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                </button>
                
                <button 
                    onClick={() => onDelete(task.id)}
                    className="p-2 text-secondary hover:text-red-500 transition-colors cursor-pointer"
                    title="Delete Task"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
            </div>
        </div>
)

}

export default TaskCard