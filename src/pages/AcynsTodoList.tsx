import { Button } from "@/components/ui/button"
import axios from "axios"
import { useEffect, useRef, useState } from "react"

const api = 'https://6ace4295f338359cf1c358b1.mockapi.io/1234'

type Person = {
  id: string
  name: string
}

const AcynsTodoList = () => {
  const [data, setData] = useState<Person[]>([])
  const [name, setName] = useState('')

  const [editId, setEditId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')

  const searchRef = useRef<HTMLInputElement>(null)

  async function getData() {
    try {
      const { data } = await axios.get(api, { params: { name: searchRef.current?.value } })
      setData(data)
    } catch (error) {
      console.error(error);
    }
  }
  async function deleteData(id: string) {
    try {
      await axios.delete(`${api}/${id}`)
      getData()
    } catch (error) {
      console.error(error);
    }
  }
  async function addData() {
    if (!name.trim()) return
    try {
      if (editId == null) {
        await axios.post(api, { name })
      }
      else {
        await axios.put(`${api}/${editId}`, { name: editName })
      }
      getData()
      setName('')
      setEditId(null)
    } catch (error) {
      console.error(error);
    }
  }
  function openEdit(el: Person) {
    setEditId(el.id)
    setName(el.name)
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <div className="flex gap-[20px]">
        <div>
          <input type="text" placeholder={editId == null ? 'add name' : 'edit name'} onChange={event => setName(event.target.value)} value={name} />
          <Button onClick={addData}>{editId == null ? 'save' : 'update'}</Button>
        </div>
        <div>
          <input type="search" placeholder="search" ref={searchRef} />
          <Button onClick={getData}>seach</Button>
        </div>

      </div>

      <div>
        {
          data.map(el => {
            return <div key={el.id}>
              <h1>{el.name}</h1>
              <Button onClick={() => deleteData(el.id)}>delete</Button>
              <Button onClick={() => openEdit(el)}>edit</Button>
            </div>
          })
        }
      </div>
    </>
  )
}

export default AcynsTodoList