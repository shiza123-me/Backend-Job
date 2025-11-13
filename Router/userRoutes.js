import express from 'express'
import {createUser , loginUser,getUser} from '../Controller/usercountroller.js'
import { authMiddleware } from '../Middleware/authMiddle.js'
const router = express.Router()


router.get('/' ,authMiddleware,getUser);
router.post('/register', createUser)
router.post('/login' , loginUser)
// router.delete('/:id' , )
// router.patch('/:id' , )

export default router
