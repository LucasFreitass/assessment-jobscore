import { connectToMongoDB } from './database';
import { buildApp } from './main/buildapp';

const server = async () => {
  try {
    await connectToMongoDB();
    
    const app = buildApp();
    app.listen(3333);
    console.log("App is running")
    
  } catch (error) {
    console.log(error);
  }
} 
server();