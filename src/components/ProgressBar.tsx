import React from 'react'
import type { Task } from '../types'

type ProgressBarProps = {
    tasks: Task[]
}


const ProgressBar = ({tasks}: ProgressBarProps) => {


    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.isCompleted === true).length;
    
    const percentage = totalTasks === 0 ? 0 : Math.round((completedTasks/totalTasks)*100)



  return (
    <div className="mb-6 bg-surface-light/50 p-4 rounded-xl border border-surface-light">
        <div className="flex justify-between items-center mb-2">
            <span className='text-sm font-medium text-text-light'>Daily Progress</span>
            <span className="text-sm font-bold text-accent">{percentage}%</span>
        </div>

        <div className="w-full bg-surface rounded-full h-2.5 overflow-hidden shadow-inner">
            <div 
            className="bg-accent h-2.5 rounded-full transition-all duration-700 ease-out relative"
            style={{width: `${percentage}%`}}>
                {/* <div className="absolute top-0 left-0 bottom-0 right-0 bg-white/20"></div> */}
            </div>
        </div>

        <p className="text-xs text-secondary mt-2 text-right">
            {completedTasks} of {totalTasks} tasks completed
        </p>
    </div>
    
  )
}

export default ProgressBar