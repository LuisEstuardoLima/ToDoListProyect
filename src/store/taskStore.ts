import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export type Task = {
  id: number;
  name: string;
  description: string;
  dueDate: string;
}

type TaskStore = {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  removeTask: (task: Task) => void;
  addTask: (task: Task) => void;
}

export const useTaskStore = create<TaskStore>()(
  devtools(
    (set) => ({
    tasks: [],
    setTasks: (tasks) => set({ tasks }, false, 'setTasks'),
    removeTask: (task) => set((state) => ({ tasks: state.tasks.filter((t) => t.id !== task.id) }), false, 'removeTask'),
    addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] }), false, 'addTask'),
  }),
    { name: 'task-store' }
)
)