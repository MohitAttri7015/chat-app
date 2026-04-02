import { toast } from "react-hot-toast";    
import  useConversations  from "../zustand/useConversation";
import useGetConversations from "./useGetConversation";


export const useSearch = () => {
    const { setSelectedConversation } = useConversations();
    const { conversation } = useGetConversations();

    const search = async ({ search, setSearch }) => {
        try{
            const searchInput = search.toLowerCase();
            if(!searchInput) return;
            if(searchInput.length < 3){
                toast.error("Search terms at least 3 charachters long");
            }

            const conversations = conversation.find((c) => c.fullName.toLowerCase().includes(searchInput));
            if(!conversations){
                toast.error("No User found");
                return;
            }

            setSelectedConversation(conversations);
            setSearch("");
            

        } catch(err){
            toast.error(err.message)
        }
    };

    return { search };
}