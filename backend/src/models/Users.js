import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true, max: 50 },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
}, { timestamps: true });

const Users = mongoose.model("Users", UserSchema);
export default Users;