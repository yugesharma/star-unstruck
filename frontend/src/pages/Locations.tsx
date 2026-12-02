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
        setLocationList(res.data)
        console.log(res)
        }
        getLocation();
        
    },[])

    

    return <>
        <h2>Locations</h2>
       
            {locationList.map((loc)=>(
                <>
                <h3>Title: {loc.name}</h3>
                <p>Type: {loc.type}</p>
                </>
            ))}
       
    </>
}

export default Locations