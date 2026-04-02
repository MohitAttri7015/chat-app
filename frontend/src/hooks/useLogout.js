import { useState } from "react";
import { toast } from "react-hot-toast";
import { useAuthContext } from "../context/authContext.jsx";

const useLogout = () => {
    // eslint-disable-next-line no-unused-vars
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const { setUser } = useAuthContext();

    const logout = async () => {
        setIsLoggingOut(true);
        try {

            const res = await fetch("/api/auth/logout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
            })
            const data = res.json();
            if (!res.ok) {
                toast.error(data.msg || "Something went wrong");
                return;
            }

            localStorage.removeItem("user");
            setUser(null);

        } catch (err) {
            toast.error(err.message)
        } finally {
            setIsLoggingOut(false);
        }

    };


    return { logout, isLoggingOut };
}

export default useLogout;