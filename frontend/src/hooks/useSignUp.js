import {  useState } from "react";
import { toast } from "react-hot-toast";
import { useAuthContext } from "../context/authContext.jsx";

const useSignUp = () => {
    const [loading, setLoading] = useState(false);
    const {setUser} = useAuthContext();

    const signUp = async ({ fullName, username, password, confirmPassword, gender }) => {

        const success = handleInputError({ fullName, username, password, confirmPassword, gender });
        if (!success) return;

        // console.log({ fullName, username, password, confirmPassword, gender });
        setLoading(true);
        try{
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ fullName, username, password, confirmPassword, gender })
            });

            const data = await res.json();
            if (!res.ok) {
                toast.error(data.msg || "Something went wrong");
                return;
            }

            localStorage.setItem("user", JSON.stringify(data));
            setUser(data);
            // console.log(data)

        } catch(err){
            toast.error(err.message)
        } finally {
            setLoading(false);
        }

    };

    return { signUp, loading };
}

function handleInputError({ fullName, username, password, confirmPassword, gender }) {
    if (!fullName || !username || !password || !confirmPassword || !gender) {
        toast.error("All fields are required");
        return false;
    }

    if (password !== confirmPassword) {
        toast.error("Password and confirm password should be same");
        return false;
    }


    if(password.length < 6) {
        toast.error("Password should be atleast 6 characters long");
        return false;
    }


    return true;

}


export default useSignUp