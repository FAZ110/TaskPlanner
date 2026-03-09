import React, { useEffect, useState } from "react";
import type { Task } from "../types";

interface AddTaskProps {
    isOpen: boolean
    onClose: () => void
    onSave: (taskData: any) => void
    selectedDate: string;
    taskToEdit: Task | null;
}



function AddTask({isOpen, onClose, onSave, selectedDate, taskToEdit}:AddTaskProps){

    const [formData, setFormData] = useState({
        title: '',
        date: selectedDate,
        startTime: '09:00',
        durationMinutes: 60,
        color: 'border-blue-500'
    })

    useEffect(() => {
        if (isOpen) {
            if (taskToEdit) {
                const [datePart, timePart] = taskToEdit.startTime.split('T');
                const timeOnly = timePart.substring(0, 5); // Gets just "09:30"

                setFormData({
                    title: taskToEdit.title,
                    date: datePart,
                    startTime: timeOnly,
                    durationMinutes: taskToEdit.durationMinutes,
                    color: taskToEdit.color
                });
            } else {
                setFormData({ 
                    title: '', 
                    date: selectedDate, 
                    startTime: '09:00', 
                    durationMinutes: 60, 
                    color: 'border-blue-500' 
                });
            }
        }
    }, [selectedDate, isOpen, taskToEdit])

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const {name, value} = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }



    const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        onSave(formData);
        onClose();

        setFormData({ title: '', date: selectedDate, startTime: '09:00', durationMinutes: 60, color: 'border-blue-500' });
    }



    return (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex justify-center items-center">

            {/* The Modal Form */}
            <form onSubmit={handleSubmit} className="z-50 bg-main w-full max-w-md rounded-2xl p-6 border border-surface-light shadow-2xl">
                <header className="font-bold text-2xl text-center mb-6 text-text-light">{taskToEdit ? 'Edit Task' : 'Add new Task'}</header>

                <div className="flex flex-col border border-surface-light rounded-xl p-3 mb-4 bg-surface focus-within:border-accent transition-colors">
                    <label className="text-xs text-secondary uppercase tracking-wider">Title</label>
                    <input 
                        name="title"
                        type="text" 
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="What needs to be done?"
                        className="bg-transparent mt-1 text-text-light outline-none"
                        required
                    />
                </div>

                <div className="flex flex-col border border-surface-light rounded-xl p-3 mb-4 bg-surface focus-within:border-accent transition-colors">
                    <label className="text-xs text-secondary uppercase tracking-wider">Date</label>
                    <input 
                        name='date'
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="bg-transparent mt-1 text-text-light outline-none"
                        required 
                    />
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex flex-col border border-surface-light rounded-xl p-3 bg-surface focus-within:border-accent transition-colors">
                        <label className="text-xs text-secondary uppercase tracking-wider">Start Time</label>
                        <input 
                            name="startTime"
                            type="time" 
                            value={formData.startTime}
                            onChange={handleChange}
                            className="bg-transparent mt-1 text-text-light outline-none"
                            required
                        />
                    </div>
                    
                    <div className="flex flex-col border border-surface-light rounded-xl p-3 bg-surface focus-within:border-accent transition-colors">
                        <label className="text-xs text-secondary uppercase tracking-wider">Duration (min)</label>
                        <input 
                            name="durationMinutes"
                            type="number" 
                            min="5"
                            step="5"
                            value={formData.durationMinutes}
                            onChange={handleChange}
                            className="bg-transparent mt-1 text-text-light outline-none"
                            required
                        />
                    </div>
                </div>

                <div className="flex flex-col border border-surface-light rounded-xl p-3 mb-8 bg-surface focus-within:border-accent transition-colors">
                    <label className="text-xs text-secondary uppercase tracking-wider mb-2">Color Label</label>
                    <select 
                        name="color"
                        value={formData.color}
                        onChange={handleChange}
                        className="bg-surface-light text-text-light p-2 rounded-lg outline-none border border-transparent focus:border-accent"
                    >
                        <option value="border-blue-500">Blue</option>
                        <option value="border-purple-500">Purple</option>
                        <option value="border-green-500">Green</option>
                        <option value="border-red-500">Red</option>
                        <option value="border-orange-500">Orange</option>
                    </select>
                </div>

                <div className="flex justify-end gap-3 mt-4">
                    <button 
                        type="button" 
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg text-secondary hover:bg-surface-light transition-colors cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit" 
                        className="px-4 py-2 rounded-lg bg-accent text-white font-medium hover:bg-accent-hover transition-colors cursor-pointer shadow-lg shadow-accent/20"
                    >
                        Save Task
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddTask