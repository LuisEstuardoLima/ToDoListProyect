import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import * as taskApi from './API/taskApi';

export type Task = {
  _id: string;
  name: string;
  description: string;
  duedate: string;
}

type TaskStore = {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  fetchTasks: () => Promise<void>;
  removeTask: (task: Task) => Promise<void>;
  addTask: (task: Task) => Promise<void>;
}

export const useTaskStore = create<TaskStore>()(
  devtools(
    (set) => ({
    tasks: [],
    setTasks: (tasks) => set({ tasks }, false, 'setTasks'),
    fetchTasks: async () => {
      const data = await taskApi.getTasks();
      set({ tasks: data }, false, 'fetchTasks');
    },
    removeTask: async (task) => {
      await taskApi.removeTask(task._id);
      set((state) => ({ tasks: state.tasks.filter((t) => t._id !== task._id) }), false, 'removeTask');
    },
    addTask: async (task) => {
      const newTask = await taskApi.addTask(task);
      set((state) => ({ tasks: [...state.tasks, newTask] }), false, 'addTask');
    }
  }),
    { name: 'task-store' }
)
)


export async function initializeTasks() {
  await useTaskStore.getState().fetchTasks();
}
