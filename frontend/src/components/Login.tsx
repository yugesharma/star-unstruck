import {Field,FieldError,FieldLabel,FieldLegend,FieldSet} from "./ui/field"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import {  useState } from 'react';
import { useAuth } from "@/context/AuthProvider"

const Login =() => {
    const[error,setError]=useState<string>('')
    const {login} =useAuth()

    const  handleSubmit = async(e:React.SubmitEvent<HTMLFormElement>)=> {
        setError('')
        e.preventDefault()
        const formRawData=new FormData(e.currentTarget)
        const username=formRawData.get('username') as string;
        const password=formRawData.get('password') as string;
        login(username,password)
    }

    return <>
    <form onSubmit={handleSubmit}>
    <FieldSet>
        <FieldLegend>Login</FieldLegend>
        <Field>
            <FieldLabel htmlFor='username'>Username </FieldLabel>
            <Input id="username" name="username" required/>
        </Field>
        <Field>
            <FieldLabel htmlFor='password'>Password </FieldLabel>
            <Input id="password" name="password" type='password' required/>
        </Field>
        {error && (<FieldError>{error}</FieldError>)}
    </FieldSet>
    <Button type="submit">Submit</Button>
    </form>
    </>
} 

export default Login