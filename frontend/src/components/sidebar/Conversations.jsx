import Conversation from "./Conversation";
import useGetConversation from "../../hooks/useGetConversation";
import { getRandomEmoji } from "../../utils/emoji";

const Conversations = () => {
	const { loading, conversation } = useGetConversation();
	// console.log(conversation);
	return (
		<div className='py-2 flex flex-col overflow-auto'>
			{loading ? (
				<span className="loading loading-spinner"></span>
			) : (
				conversation.map((convo, idx) => (
					<Conversation key={convo._id} convo={convo} emoji={getRandomEmoji()} lastIdx={idx === conversation.length-1}/>
				))
			)}
		</div>
	);
};
export default Conversations;