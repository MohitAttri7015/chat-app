import useConversation from '../../zustand/useConversation';
import { useSocketContext } from '../../context/SocketContext';

const Conversation = ({convo,emoji,lastIdx}) => {
	const { selectedConversation, setSelectedConversation } = useConversation();

	const isSelected = selectedConversation?._id === convo._id;
	const { onlineUser } = useSocketContext();
	const isOnlineUser = onlineUser.includes(convo._id);
	// console.log("Checking:", convo._id);
	// console.log("Is Online:", onlineUser.includes(convo._id));


	return (
		<>
			<div className={`flex gap-2 items-center hover:bg-sky-500 rounded p-2 py-1 cursor-pointer ${isSelected ? 'bg-sky-500' : ''}`} onClick={() => setSelectedConversation(convo)}>
				<div className="relative">
					<div className="w-10 h-10 rounded-full overflow-hidden">
						<img src={convo.profilePicture} alt="user avatar" />
					</div>

					{isOnlineUser && (
						<span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
					)}
				</div>

				<div className='flex flex-col flex-1'>
					<div className='flex gap-3 justify-between'>
						<p className='font-bold text-gray-200 text-sm' >{convo.fullName}</p>
						<span className='text-xl'>{emoji}</span>
					</div>
				</div>
			</div>

			{!lastIdx && <div className='divider my-0 py-0 h-1' />}
		</>
	);
};
export default Conversation;