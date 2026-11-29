import api from '../api' 
import {Field, FieldContent,FieldDescription,FieldError,FieldLabel,FieldLegend,FieldSet,FieldTitle} from "../components/ui/field"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import { useState } from 'react';
import heroImg from '../assets/port_orbital.apng'
import { AxiosError } from 'axios';

interface LoginForm {
    username:string;
    password:string
}

const Login =() => {
    const[error,setError]=useState<string>('')
    const  handleSubmit = async(e:React.SubmitEvent<HTMLFormElement>)=> {
        setError('')
        e.preventDefault()
        const formRawData=new FormData(e.currentTarget)
        const username=formRawData.get('username') as string;
        const password=formRawData.get('password') as string;
        try {
            const res=await api.post('/login/',{'username':username,'password':password})
        }
        catch(err:unknown) {
            console.log()
            if (err instanceof AxiosError) {
                console.log(err.message)
                console.log(err)
                if (err.response) {
                    setError(err.response.data.error ?? err.message)
                }
                else {
                    setError(err.message)
                }
            }
            else{
                setError('something went wrong')
            }
        }
        
        
    }

    return <>
    <img src={heroImg} alt="animated graphic" />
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