import { create } from 'zustand'
const api='https://6ace4295f338359cf1c358b1.mockapi.io/1234'
import axios from 'axios'


export const useAsyncTodo = create((set,get) => ({
    data: [],
    getData: async () => {
        try {
            const { data } = await axios.get(api)
            set({ data: data })
        } catch (error) {
            console.error(error);
        }
    },
    deleteData: async (id: string) => {
        try {
            await axios.delete(`${api}/${id}`)
            await get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    addData:async (newData) => {
        try {
            await axios.post(api,newData)
            await get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    editData:async (datas) => {
        try {
            await axios.put(`${api}/${datas.id}`,datas)
            await get().getData()
        } catch (error) {
            console.error(error);
        }
    },
    searchData:async (query) => {
        try {
            const {data}=await axios.get(`${api}?search=${query}`)
            set({data})
        } catch (error) {
            console.error(error);
        }
    }
}))