import mongoose from "mongoose"

const connectDB = async () =>{
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected! DB HOST: ${connectionInstance.connection.host}`);
        return connectionInstance;
    } catch(error){
        console.error("MongoDB connection failed:", error.message);
        throw error;
    }
};




export default connectDB

