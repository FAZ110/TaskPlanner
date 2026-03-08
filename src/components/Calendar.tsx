import { useEffect, useState } from "react";
import type { Task } from "../types";
import AddTask from "./AddTask";
import { supabase } from "../supabaseClient";
import TaskCard from "./TaskCard";

function Calendar() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [selectedDate, setSelectedDate] = useState<string>(
        new Date().toISOString().split('T')[0]
    );
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState<Task | null>(null)
    const [weekOffset, setWeekOffset] = useState(0);



    useEffect(() => {
        const fetchTasks = async () => {
            const {data, error} = await supabase.from('tasks').select('*');

            if (error){
                console.error("Error fetching tasks:", error)
            }else if (data){
                setTasks(data);
            }
        }
        fetchTasks()
    }, []);



    const today = new Date();
    const currentDayOfWeek = today.getDay(); 
    const distanceToMonday = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
    
    const startOfWeek = new Date(today);

    startOfWeek.setDate(today.getDate() + distanceToMonday+(weekOffset*7));

    const weekDates: Date[] = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + i);
        weekDates.push(date);
    }

    const selectedDayTasks = tasks.filter(task => 
        task.startTime.startsWith(selectedDate)
    );

    const getDayName = (date: Date) => date.toLocaleDateString('en-US', { weekday: 'short' });
    const toISODate = (date: Date) => date.toISOString().split('T')[0];

    const handleSaveTask = async (taskData: any) => {
        const fullStartTime = `${taskData.date}T${taskData.startTime}:00`;

        if (taskToEdit){
            const updatedTask = {
                ...taskToEdit,
                title: taskData.title,
                startTime: fullStartTime,
                durationMinutes: Number(taskData.durationMinutes),
                color: taskData.color,
            };

            setTasks(prevTasks => prevTasks.map(task => 
                task.id === updatedTask.id ? updatedTask : task
            ))

            const { error } = await supabase.from('tasks')
                .update(updatedTask)
                .eq('id', updatedTask.id);
                
            if (error) console.error("Error updating task:", error);
        }else{
            
        const newTask: Task = {
                id: crypto.randomUUID(),
                title: taskData.title,
                startTime: fullStartTime,
                durationMinutes: Number(taskData.durationMinutes),
                color: taskData.color,
                isCompleted: false
            }
            setTasks([...tasks, newTask])

            const { error } = await supabase.from('tasks').insert([newTask]);
            if (error) console.error("Error saving to database:", error);
        }

        setTaskToEdit(null)
        
    }

    const handleDeleteTask = async (id: string) => {
        setTasks(prev => prev.filter(task => task.id !== id));

        const {error} = await supabase.from('tasks').delete().eq('id', id);
        if (error) console.error('Error deleting task:', error);
    }

    const handleToggleComplete = async (taskToToggle: Task) => {
        const updatedStatus = !taskToToggle.isCompleted;

        setTasks(prev => prev.map(task => 
            task.id === taskToToggle.id ? {...task, isCompleted: updatedStatus}: task
        ))

        const {error} = await supabase.from('tasks').update({isCompleted: updatedStatus}).eq('id', taskToToggle.id)

        if (error) console.error('Error updating task status:', error)
    }   

    const handleEditTask = (taskToEdit: Task) => {
        setTaskToEdit(taskToEdit);
        setIsModalOpen(true)
    }

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8 items-start min-h-screen">
            
            <div className="w-full lg:w-80 shrink-0 bg-surface p-6 rounded-2xl shadow-xl border border-surface-light">
                <header className="flex items-center justify-between mb-6">
                    <button className="p-2 hover:bg-surface-light rounded-lg text-secondary hover:text-text-light transition-colors cursor-pointer"
                    onClick={() => setWeekOffset(prev => prev-1)}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                    </button>
                    
                    <div className="flex flex-col items-center">
                        <h2 className="font-bold">
                            {startOfWeek.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </h2>

                        {weekOffset !== 0 && 

                            <button className="text-xs text-accent hover:text-accent-hover mt-1 font-medium cursor-pointer transition-colors"
                                onClick={() => {
                                    setWeekOffset(0);
                                    setSelectedDate(new Date().toISOString().split('T')[0])
                                }}
                                >
                                Go back to Today
                            </button>
                        
                        }

                    </div>
                    

                    <button className="p-2 hover:bg-surface-light rounded-lg text-secondary hover:text-text-light transition-colors cursor-pointer"
                    onClick={() => setWeekOffset(prev => prev + 1)}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                </header>

                <div className="grid grid-cols-7 gap-1 lg:grid-cols-2 lg:gap-3">
                    {weekDates.map((date) => {
                        const dateString = toISODate(date);
                        const isSelected = selectedDate === dateString;
                        const isToday = toISODate(new Date()) === dateString;

                        return (
                            <button 
                                key={dateString}
                                onClick={() => setSelectedDate(dateString)}
                                className={`flex flex-col items-center p-3 rounded-xl transition-all cursor-pointer ${
                                    isSelected 
                                        ? 'bg-accent text-white shadow-lg shadow-accent/20 transform scale-105' 
                                        : 'bg-surface-light hover:bg-surface-light/80 text-secondary'
                                } ${isToday && !isSelected ? 'border border-accent/50' : 'border border-transparent'}
                                  lg:col-span-1`}
                            >
                                <span className="text-[10px] uppercase tracking-wider mb-1 font-semibold opacity-80">
                                    {getDayName(date)}
                                </span>
                                <span className="text-lg font-bold">
                                    {date.getDate()}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="w-full flex-1 bg-surface p-6 rounded-2xl shadow-xl border border-surface-light">
                
                <div className="flex justify-between items-center mb-6 border-b border-surface-light pb-4">
                    <h2 className="text-xl font-semibold text-text-light flex items-center gap-3">
                        Schedule
                        <span className="text-sm font-normal text-secondary bg-surface-light px-3 py-1 rounded-full">
                            {new Date(selectedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </span>
                    </h2>
                    
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-lg shadow-accent/20 flex items-center gap-2"
                    >
                        <span className="text-lg leading-none">+</span> Add Task
                    </button>
                </div>
                
                {/* Task List Rendering */}
                <div className="space-y-4">
                    {selectedDayTasks.length > 0 ? (
                        selectedDayTasks.map(task => (
                            <TaskCard 
                            key={task.id} 
                            task={task}
                            onDelete={handleDeleteTask}
                            onToggleComplete={handleToggleComplete}
                            onEdit={handleEditTask}
                            />
                            
                        ))
                    ) : (
                        <div className="text-center py-12 flex flex-col items-center">
                            <div className="w-16 h-16 bg-surface-light rounded-full flex items-center justify-center mb-4 text-accent">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <p className="text-secondary font-medium">No tasks scheduled.</p>
                            <p className="text-sm text-secondary/70 mt-1">Enjoy your free time!</p>
                        </div>
                    )}
                </div>
            </div>

            <AddTask 
                isOpen={isModalOpen} 
                onClose={() => {setIsModalOpen(false); setTaskToEdit(null)}} 
                onSave={handleSaveTask} 
                selectedDate={selectedDate}
                taskToEdit={taskToEdit}
            />

        </div>
    );
}

export default Calendar;