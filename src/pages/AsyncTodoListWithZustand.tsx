import { Button } from "@/components/ui/button"
import { useAsyncTodo } from "@/store/AsyncCrud"
import { useEffect, useRef, useState } from "react"

const AsyncTodoListWithZustand = () => {
    const { data, getData, deleteData, editData, addData, searchData } = useAsyncTodo()
    const [editId, setEditId] = useState<string | null>(null)
    const [editName, setEditName] = useState('')

    const inpRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        getData()
    }, [])
    return (
        <>
            <form
                onSubmit={
                    async (ev) => {
                        ev.preventDefault()
                        if (!editName.trim()) return
                        editId !== null
                            ? await editData({ id: editId, name: editName })
                            : await addData({ name: editName })
                        setEditId(null)
                        setEditName('')
                    }
                }
            >
                <input
                    type="text"
                    value={editName}
                    onChange={ev => setEditName(ev.target.value)}
                    placeholder={editId !== null ? 'edit name' : 'add name'}
                />
                <Button type="submit">{editId !== null ? 'update' : 'save'}</Button>
            </form>
            <form onSubmit={
                (ev) => {
                    ev.preventDefault()
                    searchData(inpRef.current?.value.trim() || '')
                }
            }>
                <input type="serach" placeholder="search" ref={inpRef} />
                <Button type="submit">search</Button>
            </form>
            {
                data.map(el => {
                    return <div key={el.id}>
                        <h1>{el.name}</h1>
                        <Button onClick={() => deleteData(el.id)}>delete</Button>
                        <Button onClick={() => { setEditName(el.name), setEditId(el.id) }}>edit</Button>
                    </div>
                })
            }

        </>
    )
}

export default AsyncTodoListWithZustand