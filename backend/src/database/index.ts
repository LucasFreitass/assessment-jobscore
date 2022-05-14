import mongoose, { ConnectOptions } from 'mongoose';

const mongoURI = 'mongodb+srv://lucasfreitas-jobscore:<lucas@js>@cluster0.waasa.mongodb.net/myFirstDatabase?retryWrites=true&w=majority';

const options = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
    useFindAndModify: false
} as ConnectOptions;

export function connectToMongoDB() {
    if (mongoURI) {
       mongoose.connect(mongoURI, options, () => console.log('Connect to MongoDB =)'));
    } else {
        console.log('Failed to connect to MongoDB =(')
    }

}


