import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:function(){//not compulsory if user is signing up with google
            return !this.googleId
        }
    },
    googleId:{
        type:String,
        unique:true,
        sparse:true //multiple users can have null googleId
    } ,
    preferredRole:{
        type:String,
        default:"MERN Stack Developer"
    },
},{
    timestamps:true
})

userSchema.pre("save", async function (next) {
    if (!this.isModified("password") || !this.password) {
        return  ;
    }
    const salt = await bcrypt.genSalt(10);//generates a salt with 10 rounds of processing
    this.password = await bcrypt.hash(this.password, salt);
    
    
});

//method to compare entered password with hashed password in database
userSchema.methods.matchPassword=async function(enteredPassword){
    if(!this.password){
        return false
    }
    return await bcrypt.compare(enteredPassword,this.password)
}
const User=mongoose.model("User",userSchema)
export default User;
