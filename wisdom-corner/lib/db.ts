import mongoose from "mongoose";

let cached = (global as any).mongoose;
const db_name = "wisdom-quiz";

if(!cached){
    cached = (global as any).mongoose = {conn: null, promise: null};
}

const connectDB = async ()=>{
    if(cached.conn){
        console.log(" Using existing cached MongoDB connection");
        return cached.conn;
    }

    if(!cached.promise){
        console.log(" Creating NEW MongoDB connection...");
        const opts = {
            bufferCommands: false,
        };

        cached.promise = mongoose.connect(`${process.env.MONGODB_URI}/${db_name}`, opts)
        .then((mongoose)=>{
            console.log(`MongoDb connected : ${mongoose.connection.host}`);
            return mongoose;
        });
    }

    try {
      cached.conn = await cached.promise;
    } catch (err) {
      console.log(err);
      cached.promise = null;
      throw err;
    }

    return cached.conn;
}

export default connectDB;