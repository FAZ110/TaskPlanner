import type {Task} from './types';

const TODAY = new Date().toISOString().split('T')[0];

export const mockTasks: Task[] = [
  {
    id: "1",
    title: "Deep Work: Coding",
    startTime: `${TODAY}T09:00:00`,
    durationMinutes: 120, // 2 hours
    color: "bg-blue-200 border-blue-400 text-blue-800",
  },
  {
    id: "2",
    title: "Team Sync",
    startTime: `${TODAY}T11:30:00`,
    durationMinutes: 45, // 45 minutes
    color: "bg-purple-200 border-purple-400 text-purple-800",
  },
  {
    id: "3",
    title: "Lunch Break",
    startTime: `${TODAY}T12:30:00`,
    durationMinutes: 60, // 1 hour
    color: "bg-green-200 border-green-400 text-green-800",
  }
];