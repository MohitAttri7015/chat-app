import { useState } from 'react'
import useConversation from '../zustand/useConversation'
import { toast } from "react-hot-toast";

const useSendMessage = () => {
    const [loading, setLoading] = useState(false)
    const { selectedConversation, messages, setMessages } = useConversation();

    const sendMessage = async (message) => {
        setLoading(true);
        try {
            const res = await fetch(`/api/message/send/${selectedConversation._id}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message })
            });

            const data = await res.json();
            // console.log(data);
            if (!res.ok) {
                toast.error(data.msg || "Something went wrong");
                return;
            }

            setMessages([...messages, data]);

        } catch (err) {
            toast.error(err.message)

        } finally {
            setLoading(false)
        }
    }

    return { sendMessage, loading }
}

export default useSendMessage