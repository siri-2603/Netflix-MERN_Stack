import User from "../Models/userModel.js";
import asyncHandler from "express-async-handler";

const getList = asyncHandler(async (req,res) => {
  const user = req.user;
  
  res.status(201).json({myList:user.myList,message:"MOVIES"})
});

const addToList = asyncHandler(async (req,res) => {
  const {movieId,title,image,overview,media_type} = req.body;

  if(!movieId || !title || !image) {
    res.status(400)
    throw new Error(`Need full details for the Movie`);
  }

  const updatedUser = await User.findByIdAndUpdate(req.user._id,{
    $addToSet: {
      myList: {
        movieId,title,image,overview,media_type
      }
    }
  },{new:true});

  if (updatedUser) {
    res.status(201).json({ 
      myList: updatedUser.myList, 
      message: "Movie/Series added successfully" 
    });
  } 
  else {
    res.status(404);
    throw new Error("User not found");
  }
});

const removeFromList = asyncHandler(async (req,res) => {
  const {movieId} = req.body
  if(!movieId) {
    res.status(400)
    throw new Error("Movie ID is required");
  }

  const updatedUser = await User.findByIdAndUpdate(req.user._id,{
      $pull: {
        myList: { movieId} // Removes the item where movieId matches
      }
    },
    { new: true } // Return the updated list so the UI refreshes instantly
  );

  if (!updatedUser) {
    res.status(404);
    throw new Error("User not found");
  }

  res.status(200).json({
    myList: updatedUser.myList,
    message: "Movie/Series removed successfully"
  })
  
});

export {getList,addToList,removeFromList}