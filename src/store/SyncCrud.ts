import { create } from 'zustand'

export const useSyncTodo = create((set) => ({
  data: [{ id: 1, name: 'Salmon' },{ id: 9, name: 'Alex' },{ id: 2, name: 'John' },{ id: 3, name: 'Sam' }],
  deleteData: (id) => set((state) => ({ data: state.data.filter(el => el.id !== id) })),
  editData: (user) => set((state) => ({ data: state.data.map(el => el.id === user.id?user:el) })),
  addData: (user) => set((state) => ({ data:[...state.data,user]})),
}))