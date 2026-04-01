import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_DB_URL);
        console.log('MongoDB connected successfully');

    } catch (err) {
        console.error('Error in monogo db connection',err.message);
    }
}

export default connectDB;