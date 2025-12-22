import express from "express";
import protect from "../Middleware/authMiddleware.js";
import { getList,addToList,removeFromList } from "../Controllers/listController.js";

const listRouter = express.Router();

listRouter.use(protect);

listRouter.get('/', getList);
listRouter.post('/add', addToList);      
listRouter.post('/remove', removeFromList);

export default listRouter;