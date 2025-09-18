import express from 'express'
import {addDoctor,loginAdmin} from '../controllers/admineConteroller.js'
import authAdmin from '../middlewares/authAdmin.js'

import upload from '../middlewares/multer.js'

const admineRouter = express.Router()

admineRouter.post('/add-doctor',authAdmin,upload.single('image'),addDoctor)
admineRouter.post('/login',loginAdmin)

export default  admineRouter