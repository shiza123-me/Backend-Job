import mongoose from "mongoose";
const userSchema = new mongoose.Schema ( 
    {
        username : String,
        email : String,
        passward : String,
        program : String,
    }

)
const User = mongoose.model('user', userSchema);
export default User;