import { useState } from "react";
import { toast } from "react-hot-toast";    
import { useAuthContext } from "../context/authContext.jsx";

const useLogin = () => {
    const [loading, setLoading] = useState(false);
    const { setUser } = useAuthContext();

    // eslint-disable-next-line no-unused-vars
    const login = async ({ username, password }) => {


        const success = handleInputError({ username, password });
        if (!success) return;

        setLoading(true);
        try{
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            const data = await res.json();
            // console.log(data);
            if (!res.ok) {
                toast.error(data.msg || "Something went wrong");
                return;
            }

            localStorage.setItem("user", JSON.stringify(data));
            setUser(data);

        } catch(err){
            toast.error(err.message)
        } finally{
            setLoading(false)
        }
    };

    return { login, loading };
}


function handleInputError({ username, password }) {
    if (!username || !password) {
        toast.error("All fields are required");
        return false;
    }
    return true;
}

export default useLogin