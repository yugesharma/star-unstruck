import { useEffect, useState } from "react"
import api from '../api'

interface Location {
    name: string,
    type: string
}

const Locations=()=> {
    const [locationList,setLocationList]=useState<Location[]>([])
    useEffect(()=> {
        const getLocation=async() => {
        const res=await api.get('/locations/')
        console.log(res)
        }
        getLocation();
    },[])

    return <>
        <h2>Locations</h2>
    </>
}

export default Locations