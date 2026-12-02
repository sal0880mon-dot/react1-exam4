import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { saveToken } from "@/lib/token";
import axios from "axios";
import { useNavigate } from "react-router"

const Login = () => {
    const navigate=useNavigate()
    const api='https://test-swagger-2ph6.onrender.com'

    async function LoginFn(obj:any) {
        try {
            const {data}=await axios.post(`${api}/auth/login`,obj)
            saveToken(data.token)
            if (data.token) {
                navigate(-2)
            }
        } catch (error) {
            console.error(error);
        }
    }
    const handleSubmit=(e:any)=>{
        e.preventDefault()
        let obj={
            email:e.target.email.value,
            password:e.target.password.value,
        }
        LoginFn(obj)
    }
    
  return (
    <div>
        <form onSubmit={handleSubmit} className="mx-auto w-[500px] p-[20px] ">
            <Input type="text" name="email" placeholder="email"/>
            <Input type="text" name="password" placeholder="password"/>
            <Button type="submit">submit</Button>
        </form>
    </div>
  )
}

export default Login