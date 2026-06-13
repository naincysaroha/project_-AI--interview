import expressAsyncHandler from "express-async-handler";
import User from "../models/user.js";
import {OAuth2Client} from 'google-auth-library';
import jwt from 'jsonwebtoken';
import { compareSync } from "bcryptjs";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);


const generateToken = (id) => {//input is user id
    return jwt.sign({ id }, process.env.JWT_SECRET, {//payload is user id, secret key is from environment variable
        expiresIn: '30d',//token will expire in 30 days
    });
}

const registerUser=expressAsyncHandler(async(req,res)=>{
    const {name,email,password,googleId}=req.body;
    if(!name ||   !email || (!password && !googleId)){
        res.status(400);
        throw new Error("Please fill all the fields");
    }

    const userExists=await User.findOne({email});//if user already exists with the same email, then throw an error
    if(userExists){
        res.status(400);
        throw new Error("User already exists");
    }
    const user=await User.create({
        name,
        email,
        password,
        
    }); 
    if(user){
        res.status(201).json({//201 means created successfully(class5junebyvivek)
            _id:user._id,
            name:user.name,
            email:user.email,
            token:generateToken(user._id),
        });
    }
    else{
        res.status(400);
        throw new Error("Invalid user data");
    }
});

const loginUser=expressAsyncHandler(async(req,res)=>{
    const {email,password}=req.body;    
    if(!email || !password){
        res.status(400);
        throw new Error("Please fill all the fields");
    }
    const user=await User.findOne({email});
    if(user && await user.matchPassword(password)){//matchpassword method i defined in user.js in models folder
    
        res.json({//sends us to frontend with user data and token if login is successful
            _id:user._id,
            name:user.name,
            email:user.email,
            preferredRole:user.preferredRole,//added preferredRole to the response so that it can be used in the frontend to display the preferred role of the user
            token:generateToken(user._id),
        });
    }
    else{
        res.status(401);
        throw new Error("Invalid email or password");
    }
});



 const googleloginUser=expressAsyncHandler(async(req,res)=>{
    const {tokenId}=req.body;
    const ticket=await client.verifyIdToken({
        idToken: tokenId,//this token id is from google sign in button in the frontend, it is sent to the backend for verification
        audience: process.env.GOOGLE_CLIENT_ID,
    });
    const {email_verified,name,email,sub:googleId}=ticket.getPayload();
    if(!email_verified){
        res.status(400);
        throw new Error("Google account not verified");
    }
    let user=await User.findOne({email});
    if(user){
       if(!user.googleId){
        user.googleId=googleId;
        await user.save();
       }
    }   
    else{
        user=await User.create({
            name,
            email,
            googleId,
            password:null
        });
    }
    if(user){

    res.status(201).json({
        _id:user._id,
        name:user.name,
        email:user.email,
        preferredRole:user.preferredRole,
        token:generateToken(user._id),
    });
}
else{
    res.status(400);
    throw new Error("Invalid user data");
}
});



const getUserProfile=expressAsyncHandler(async(req,res)=>{
    if(req.user){
        res.json({
            _id:req.user._id,
            name:req.user.name,
            email:req.user.email,
            preferredRole:req.user.preferredRole,
        });
    }
    else{
        res.status(404);
        throw new Error("User not found");
    }
}   );

const updateUserProfile=asyncHandler(async(req,res)=>{
  if(req.user){
    const user=await User.findById(req.user._id);
    user.name=req.body.name || user.name;
    user.email=req.body.email || user.email;
    user.preferredRole=req.body.preferredRole || user.preferredRole;
    if(req.body.password){
        user.password=req.body.password;
    }
    await user.save();
    res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        preferredRole: user.preferredRole,
        token: generateToken(user._id),
    })
  }
  else{
    res.status(404);
    throw new Error("User not found");
  }
})

export { registerUser, loginUser, googleLogin,getUserProfile,updateUserProfile };
