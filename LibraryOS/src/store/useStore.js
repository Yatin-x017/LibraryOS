import { create } from 'zustand';

// Notice the 'export' keyword right here!
export const useStore = create((set) => ({
  students: [], // your initial state
  setStudents: (newStudents) => set({ students: newStudents }),
  
  // ... any other state you have
}));