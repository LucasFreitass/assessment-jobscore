import mongoose, { Document, Model } from "mongoose";

const Schema = mongoose.Schema;

const JobsSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    apply_url: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    created_on: {
        type: String,
        required: true
    }
});

export interface IJobs extends Document {
    title: string;
    description: string;
    apply_url: string; 
    department: string;
    location: string;
    created_on: string;
}

const Jobs = (mongoose.models.Jobs as Model<IJobs>) || mongoose.model<IJobs>("Jobs", JobsSchema);

export default Jobs;