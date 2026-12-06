import { Button } from "@/components/ui/button"
import { useSyncTodo } from "@/store/SyncCrud"
import { useState } from "react"

const TodoListWithZustand = () => {
    const { data, deleteData, editData, addData } = useSyncTodo()
    const [editId, setEditId] = useState<number | null>(null)
    const [editName, setEditName] = useState('')

    return (
        <>
            <form onSubmit={ev => {
                ev.preventDefault()
                editId !== null ? editData({ id: editId, name: editName }) : addData({ id: Date.now(), name: editName })
                setEditName('')
                setEditId(null)
            }}>
                <input
                    value={editName}
                    type="text"
                    name="name"
                    placeholder={editId!==null?'edit name':'add name'}
                    onChange={ev => setEditName(ev.target.value)}
                />
                <Button type="submit">
                    {editId !== null ? 'update' : 'save'}
                </Button>
            </form>
            {
                data.map(el => {
                    return <div key={el.id}>
                        <h1>{el.name}</h1>
                        <Button onClick={() => deleteData(el.id)}>delete</Button>
                        <Button onClick={() => { setEditId(el.id), setEditName(el.name) }}>edit</Button>
                    </div>
                })
            }
        </>
    )
}

export default TodoListWithZustand