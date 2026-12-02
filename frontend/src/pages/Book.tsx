import { useAuth } from "@/context/AuthProvider"
import { Button } from "@/components/ui/button"


function Book() {
    const {logout} = useAuth()
    return <>
        <h2>Book ticket</h2>
        <Button onClick={logout}>Logout</Button>
    </>
}

export default Book