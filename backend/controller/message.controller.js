import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import { getReceiverId, io } from "../socket/socket.js";

export const sendMessage = async (req, res) => {
    try {
        const { id: receiverId } = req.params;
        const { message } = req.body;
        const senderId = req.user._id;

        let converstion = await Conversation.findOne({
            participants: { $all: [senderId, receiverId] }
        });

        if (!converstion) {
            converstion = await Conversation.create({
                participants: [senderId, receiverId],
            })
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            message
        });

        if (newMessage) {
            converstion.messages.push(newMessage._id);
        }

        // await newMessage.save();
        // await converstion.save();


        //this will execute both save operations in parallel, improving performance and ensuring that both the message and conversation are saved together.
        await Promise.all([
            newMessage.save(),
            converstion.save()
        ]);


        const receiverSocketId = getReceiverId(receiverId);
        if (receiverSocketId) {
            io.to(receiverSocketId).emit('new-message', newMessage);
        }

        res.status(201).json(newMessage);

    } catch (err) {
        console.log("Error in sendMessage controller", err.message);
        res.status(500).json({ error: "Internal server error" });
    }
};




export const getMessage = async (req, res) => {
    try {

        const { id: userToChatId } = req.params;
        const senderId = req.user._id;

        const converstion = await Conversation.findOne({
            participants: { $all: [senderId, userToChatId] }
        }).populate("messages");

        if (!converstion) {
            return res.status(200).json([]);
        }

        const messages = converstion.messages;

        res.status(200).json(messages);

    } catch (err) {
        console.log("Error in getMessage controller", err.message);
        res.status(500).json({ error: "Internal server error" });
    }
}