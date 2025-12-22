import cookieParser from "cookie-parser";
import asyncHandler from "express-async-handler"
import jwt from 'jsonwebtoken';
import User from "../Models/userModel.js";

const protect = asyncHandler(async (req,res,next) => {
  const token = req.cookies.jwt
  
  if(token){
    try {
      const decode = jwt.verify(token,process.env.JWT_SECRET); // doesn't return null if failed throws an error hence should be in try catch

      const exists = await User.findById(decode.userId).select('-password');
      if(!exists) {
        res.status(404);
        throw new Error('User Not Found')
      }
      req.user = exists;
      next();
    }
    catch(err) {
      throw new Error(err.message);
    }
  }
  else {
    res.status(401);
    throw new Error('Token not Found')
  }
})

export default protect;