import express from 'express';
import {
  userSign,
  userRegister,
  userLogout,
  userProfile,
  userUpdateProfile
} from '../Controllers/userController.js';

import protect from '../Middleware/authMiddleware.js';

const userRouter = express.Router();

userRouter.post('/',userRegister);
userRouter.post('/auth',userSign);
userRouter.post('/logout',userLogout);

userRouter.get('/profile',protect,userProfile);
userRouter.put('/profile',protect,userUpdateProfile);

export default userRouter;