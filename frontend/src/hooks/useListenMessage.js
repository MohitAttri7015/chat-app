import { useEffect } from 'react';
import { useSocketContext } from '../context/SocketContext';
import useConversation from '../zustand/useConversation';
import notificationSound from '../assets/sound/notification.mp3';
// import notificationSound2 from '../assets/sound/notification2.mp3';

const useListenMessage = () => {
    const { socket } = useSocketContext();
    const { messages, setMessages } = useConversation();

    useEffect(() => {
        if (!socket) return;

        socket?.on('new-message', (newMessage) => {
            newMessage.shouldShake = true;
            const sound = new Audio(notificationSound);
            // const sound = new Audio(notificationSound2);
            sound.play();
            setMessages([...messages, newMessage]);
        })

        return () => socket.off('new-message');
    }, [socket, messages, setMessages]);
}

export default useListenMessage