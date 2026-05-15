import {Schema, model} from "mongoose";
import mongoose = require("mongoose");
mongoose.connect( 'mongodb://localhost:27017/brainly');

const UserScema = new Schema({
 username: {type: String, unique: true},
 password: {type: String}
});

export const  UserModel = model('User', UserScema);

const ContentSchema = new Schema({
    title:{type:String, required: true},
    link: {type:String},
    tags:[{type: mongoose.Types.ObjectId, ref:'Tag'}],
    userId: {type: mongoose.Types.ObjectId, ref:'User', required: true}
});
export const ContentModel = model('Content', ContentSchema);

const LinkSchema = new Schema({
    hash :String,
    UserId: {type: mongoose.Types.ObjectId, ref:'User', required: true , unique: true}
});
export const LinkModel = model('Link', LinkSchema);

