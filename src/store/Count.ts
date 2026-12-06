import { create } from 'zustand'

export const useCount = create((set) => ({
  count: 0,
  increamentCount: () => set((state) => ({ count: state.count + 1 })),
  decreamentCount: () => set((state) => ({ count: state.count - 1 })),
  removeAllCount: () => set({ count: 0 }),
}))