import { createContext, useState, useEffect, useContext } from "react";
import { useAuthContext } from "./authContext.jsx";
import { io } from "socket.io-client";

// eslint-disable-next-line react-refresh/only-export-components
const SocketContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useSocketContext = () => {
    return useContext(SocketContext);
}

export const SocketContextProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const [onlineUser, setOnlineUser] = useState([]);
    const { user } = useAuthContext();

    useEffect(() => {
        if(user){
            const socket = io("http://localhost:5000",{
                query:{
                    userId: user._id
                }
            });

            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSocket(socket);

            socket.on('online-users', (users) => {
                setOnlineUser(users);
            });

            return() => socket.close();
        } else{
            if(socket){
                socket.close();
                setSocket(null);
            }
        }
    }, [user]);

    return <SocketContext.Provider value={{socket, onlineUser}}>
        {children}
    </SocketContext.Provider>
}