import asyncHandler from "express-async-handler";
import User from '../Models/userModel.js'
import generateToken from "../utils/generateToken.js";

const userSign = asyncHandler(async (req,res) => {
  const {email,password} = req.body;
  if(!email || !password) {
    res.status(400);
    throw new Error(`Fill all Fields`)
  }

  const user = await User.findOne({email});
  if(user && (await user.comparePassword(password)) ) {
    generateToken(user._id,res);

    res.status(200).json({
      id:user._id,
      name:user.name,
      email:user.email,
      message:"Log In Sucessfull"
    })
  }
  else {
    res.status(401);
    throw new Error(`Invalid email or Password!`);
  }
});

const userRegister = asyncHandler(async (req,res) => {
  const {name,email,password} = req.body;
  if(!name || !email || !password){
    res.status(400);
    throw new Error("Please fill all fields");
  }

  const exists = await User.findOne({email});
  if(exists) {
    res.status(400);
    throw new Error(`User already Exists invalid Request`)
  }

  const newUser = await User.create({name,email,password});
  if(!newUser) {
    res.status(400);
    throw new Error("Invalid User Data");
  }

  generateToken(newUser._id,res);
  res.status(201).json({
    id:newUser._id,
    name : name,
    email: email
  });
});

const userLogout = asyncHandler((req,res) => {
  res.cookie('jwt','',{
    httpOnly: true,
    sameSite: 'strict',
    secure:process.env.NODE_ENV !== 'development',
    expires: new Date(0),
  })

  res.status(200).json({message:"Log Out Sucessful"});
});

const userProfile = asyncHandler(async (req,res) => {
  const user = req.user;
  res.status(200).json({
    id: user._id,
    name: user.name,
    email: user.email,
    message: "Profile",
  });
});

const userUpdateProfile = asyncHandler(async (req,res) => {
  const {name,email,password} = req.body;
  const user = await User.findById(req.user._id);
  
  user.name = name || user.name;
  
  if(email && email != user.email) {
    const exists = await User.findOne({email})
    
    if(exists) {
      res.status(400);
      throw new Error('email already exists!')
    }

    user.email = email;
  }

  if(password) {
    user.password = password;
  }

  const updatedUser = await user.save();

  res.status(200).json({
    id:updatedUser._id,
    name:updatedUser.name,
    email:updatedUser.email,
    message:"Updated Profile"})
});

export {userSign,userRegister,userLogout,userProfile,userUpdateProfile};
