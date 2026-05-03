import { createRequire as _createRequire } from "module";
const __require = _createRequire(import.meta.url);
import { Schema, model } from "mongoose";
const mongoose = __require("mongoose");
mongoose.connect('mongodb://localhost:27017/brainly');
const UserScema = new Schema({
    username: { type: String, unique: true },
    password: { type: String }
});
export const UserModel = model('User', UserScema);
const ContentSchema = new Schema({
    title: { type: String, required: true },
    link: { type: String },
    tags: [{ type: mongoose.Types.ObjectId, ref: 'Tag' }],
    userId: { type: mongoose.Types.ObjectId, ref: 'User', required: true }
});
export const ContentModel = model('Content', ContentSchema);
//# sourceMappingURL=db.js.map