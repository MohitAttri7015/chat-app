import Message from "./Message";
import useGetMessages from "../../hooks/useGetMessages";
import MessageSkeleton from "../skeletons/messageSkeleton";
import { useRef, useEffect } from "react";
import useListenMessage from "../../hooks/useListenMessage";

const Messages = () => {
	const { loading, messages } = useGetMessages();
	const lastMsgRef = useRef();
	useListenMessage();

	useEffect(() => {
		setTimeout(() => {
			lastMsgRef.current?.scrollIntoView({ behavior: "smooth" });
		}, 100);
	}, [messages]);

	return (
		<div className='px-4 flex-1 overflow-auto'>

			{!loading && messages.length > 0 && messages.map((message) => (
				<div key={message._id} ref={lastMsgRef}>
					<Message message={message} />
				</div>
			))}

			{loading && [...Array(3)].map((_, i) => <MessageSkeleton key={i} />)}

			{!loading && messages.length === 0 && (
				<p className="text-center text-sm">Send a message to start a conversation</p>
			)}
		</div>
	);
};
export default Messages;