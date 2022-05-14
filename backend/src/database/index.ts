import mongoose from 'mongoose';
import 'dotenv/config';

const mongoURI = process.env.MONGO_URI;

export const connectToMongoDB = async() => {
       if(!mongoURI) {
           throw new Error()
       }
       try {
           await mongoose.connect(mongoURI)
           console.log("Conected to MongoDB")
           
       } catch (error) {
           console.log(error);    
       }       
}  
       
       
   

