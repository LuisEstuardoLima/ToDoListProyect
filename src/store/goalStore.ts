import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import * as goalApi from './API/goalApi.ts';

export type Goal = {
  _id: string;
  name: string;
  description: string;
  duedate: string;
}

type GoalState = {
  goals: Goal[];
  setGoals: (goals: Goal[]) => void
  fetchGoals: () => Promise<void>;
  removeGoal: (goal: Goal) => Promise<void>;
  addGoal: (goal: Goal) => Promise<void>;
}

export const useGoalStore = create<GoalState>()(
  devtools(
    (set) => ({
    goals: [],
    setGoals: (goals) => set({ goals }, false, 'setGoals'),
    fetchGoals: async () => {
      const data = await goalApi.getGoals();
      set({ goals: data }, false, 'fetchGoals');
    },
    removeGoal: async (goal) => {
      await goalApi.removeGoal(goal._id);
      set((state) => ({ goals: state.goals.filter((g: Goal) => g._id !== goal._id) }), false, 'removeGoal');
    },
    addGoal: async (goal: Goal) => {
      const newGoal = await goalApi.addGoal(goal);
      set((state) => ({ goals: [...state.goals, newGoal] }), false, 'addGoal');
    }
  }),
    { name: 'goal-store' }
)
)



export async function initializeGoals() {
  await useGoalStore.getState().fetchGoals();
}
