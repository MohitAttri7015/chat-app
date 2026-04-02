import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

const useGetConversation = () => {
    const [loading, setLoading] = useState(false);
    const [conversation, setConversation] = useState([]);

    useEffect(() => {
        const getConversation = async () => {
            setLoading(true);
            try{
                const res = await fetch("/api/users");
                const data = await res.json();
                if (!res.ok) {
                    toast.error(data.msg || "Something went wrong");
                    return;
                }
                setConversation(data);

            } catch(err){
                toast.error(err.message)
            } finally {
                setLoading(false);
            }
        }
        getConversation();
    },[]);


    return { conversation, loading };
}


export default useGetConversation;