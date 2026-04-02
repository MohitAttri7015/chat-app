import { create } from 'zustand';

const useConversation = create((set) => ({ //create the store
    selectedConversation: null, //initial no chat selected
    setSelectedConversation: (conversation) => set({ selectedConversation: conversation }), //function to update the selected conversation
    messages: [], //initial empty messages
    setMessages: (messages) => set({ messages }), //function to update messages
}));

export default useConversation;