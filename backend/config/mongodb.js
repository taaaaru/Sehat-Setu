import mongoose from "mongoose"

const connectDB  = async () => { 

    mongoose.connection.on('connected',( ) =>  console.log("Database Connected"))
    try{
        await mongoose.connect(process.env.MONGODB_URL)
    }catch(err){
        console.error("error");
    }
    
}


export default connectDB