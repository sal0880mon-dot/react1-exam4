
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"

const api = 'https://test-swagger-2ph6.onrender.com/users'

type Person = {
    id: number
    name: string
    city: string
}

const TodoListUsers = () => {
    const [data, setData] = useState<Person[]>([])

    const [dataEditId, setDataEditId] = useState<number | null>(null)
    const [name, setName] = useState('')
    const [city, setCity] = useState('')

    async function getData() {
        try {
            const { data } = await axios.get(api, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('access_token')}`
                }
            })
            setData(data)
        } catch (error) {
            console.error(error);
        }
    }

    async function deleteData(id: number) {
        try {
            await axios.delete(`${api}/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('access_token')}`
                }
            })
            getData()
        } catch (error) {
            console.error(error);
        }
    }

    async function editData(event: React.FormEvent) {
        event.preventDefault()
        try {
            await axios.put(`${api}/${dataEditId}`, {
                name,
                city
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('access_token')}`
                }
            })
            setName('')
            setCity('')
            setDataEditId(null)
            getData()
        } catch (error) {
            console.error(error);
        }
    }

    async function addData(event: React.FormEvent) {
        event.preventDefault()
        try {
            await axios.post(api, {
                name,
                city
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('access_token')}`
                }
            })
            setName('')
            setCity('')
            getData()
        } catch (error) {
            console.error(error);
        }
    }

    function handleEdit(newData: Person) {
        setName(newData.name)
        setCity(newData.city)
        setDataEditId(newData.id)
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <>
            <form onSubmit={addData}>
                <Input
                    placeholder="add name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <Input
                    placeholder="add city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
                <button type="submit">submit</button>
            </form>

            <form onSubmit={editData}>
                <Input
                    placeholder="edit name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <Input
                    placeholder="edit city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />
                <button type="submit">update</button>
            </form>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>name</TableHead>
                        <TableHead>city</TableHead>
                        <TableHead>action</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {
                        data.map(el => {
                            return <TableRow key={el.id}>
                                <TableCell>{el.name}</TableCell>
                                <TableCell>{el.city}</TableCell>

                                <TableCell>
                                    <Button onClick={() => deleteData(el.id)}>delete</Button>
                                    <Button onClick={() => handleEdit(el)}>edit</Button>
                                </TableCell>
                            </TableRow>
                        })
                    }
                </TableBody>
            </Table>
        </>
    )
}   

export default TodoListUsers
