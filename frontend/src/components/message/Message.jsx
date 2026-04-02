import { useAuthContext } from "../../context/authContext";
import  useConversation  from "../../zustand/useConversation";
import { extractTime } from "../../utils/extractTime";


const Message = ({ message }) => {
    const { user } = useAuthContext();
    const { selectedConversation } = useConversation();
    const isOwnMessage = message.senderId === user._id;
    const messageClass = isOwnMessage ? "chat chat-end" : "chat chat-start";
    const profilePic = isOwnMessage ? user.profilePic : selectedConversation?.profilePic;
    const bgColor = isOwnMessage ? "bg-blue-500" : "";
    const shouldShake = message.shouldShake ? "shake" : "";

    return (
        <div className={messageClass} mb-2>
            <div className='chat-image avatar'>
                <div className='w-10 rounded-full'>
                    <img
                        src={profilePic}
                        alt='user avatar'
                    />
                </div>
            </div>
            <div className={`chat-bubble text-white ${bgColor} ${shouldShake} pb-2 text-sm mb-1`}>{message.message}</div>
            <div className='chat-footer opacity-50 text-xs flex gap-1 items-center'>{extractTime(message.createdAt)}</div>
        </div>
    );
};
export default Message;