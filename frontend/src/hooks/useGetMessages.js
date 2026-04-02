import { useEffect, useState } from 'react'
import useConversation from '../zustand/useConversation'
import { toast } from "react-hot-toast";

const useGetMessage = () => {
    const [loading, setLoading] = useState(false)
    const { selectedConversation, messages, setMessages } = useConversation();

   useEffect(() => {
       const getMessage = async () => {
           setLoading(true);
           try {
               const res = await fetch(`/api/message/${selectedConversation._id}`);

               const data = await res.json();
               // console.log(data);
               if (!res.ok) {
                   setMessages([]);
                   toast.error(data.msg || "Something went wrong");
                   return;
               }

               setMessages(data);

           } catch (err) {
               toast.error(err.message)

           } finally {
               setLoading(false)
           }
       }

       if(selectedConversation?._id) getMessage();

   }, [selectedConversation?._id, setMessages])

   return { loading, messages }
}

export default useGetMessage;