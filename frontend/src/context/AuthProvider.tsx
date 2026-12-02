import { useContext, useState, createContext, useEffect } from "react";
import type {ReactNode} from "react"
import api from '../api'
import { AxiosError } from 'axios';
import { useNavigate } from "react-router-dom";

interface User {
    id:string
    username:string
    email:string
}

interface AuthContextType {
    user: User | null
    login: (username:string, password:string) => Promise<void>
    logout: () => Promise<void>
    me: () => Promise<void>
    isLoading: boolean
}

const AuthContext=createContext<AuthContextType| undefined>(undefined)

export const AuthProvider=({children}:{children:ReactNode})=> {
    const navigate=useNavigate()
    const [user,setUser]=useState<User|null>(null)
    const [isLoading,setIsLoading]=useState<boolean>(true)

    useEffect(()=>{
        me()
    },[])

    const me =async()=> {
        try{
        const res=await api.get('/me/')
        console.log(res)
        if (res.data.user) {
            setUser(res.data.user)
        }
       
        } catch(err){
            if (err instanceof AxiosError) {
                console.log(err.message)
                console.log(err)
                if (err.response) {
                    throw new Error(err.response.data.error ?? err.message)
                }
                else {
                    throw new Error(err.message)
                }
            }
            else{
                throw new Error('something went wrong')
            }
        }
        finally {setIsLoading(false)}
        
    }
            


    const login=async(username:string, password:string) => {
        try {
            const res=await api.post('/login/',{'username':username,'password':password})
            setUser(res.data.user)
            navigate('/book')
        }
        catch(err:unknown) {
            console.log()
            if (err instanceof AxiosError) {
                console.log(err.message)
                console.log(err)
                if (err.response) {
                    throw new Error(err.response.data.error ?? err.message)
                }
                else {
                    throw new Error(err.message)
                }
            }
            else{
                throw new Error('something went wrong')
            }
        }
    }

    const logout=async() => {
        try {
            const res=await api.post('/logout/',{})
            setUser(null)
            navigate('/')
        }

        catch(err:unknown) {
            console.log()
            if (err instanceof AxiosError) {
                console.log(err.message)
                console.log(err)
                if (err.response) {
                    throw new Error(err.response.data.error ?? err.message)
                }
                else {
                    throw new Error(err.message)
                }
            }
            else{
                throw new Error('something went wrong')
            }
        }   
    }

    return (
        <AuthContext.Provider value={{user,login,logout,me,isLoading}}>
        {children}
        </AuthContext.Provider>
    );

}


export function useAuth() {
    const auth=useContext(AuthContext)
    if(!auth) {
        throw new Error('AuthContext Error')
    }
    return auth
}