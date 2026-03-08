import type { Task } from "../types"


type TaskCardProp = {
    task: Task
}

function TaskCard({task}:TaskCardProp){

    const timeMatch = task.startTime.match(/T(\d{2}:\d{2})/);
    const timeString = timeMatch ? timeMatch[1] : '';

    return (
        <div key={task.id} className={`p-4 rounded-xl bg-surface-light border-l-4 ${task.color} flex justify-between items-center group transition-colors hover:bg-surface-light/80`}>
            <div>
                <h3 className="font-bold text-text-light">{task.title}</h3>
                <p className="text-sm text-secondary mt-1 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {timeString} ({task.durationMinutes}m)
                </p>
            </div>
            <button className="opacity-0 group-hover:opacity-100 p-2 text-secondary hover:text-accent transition-all cursor-pointer">
            Edit
            </button>
        </div>
)

}

export default TaskCard