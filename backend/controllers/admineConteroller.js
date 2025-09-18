
import validator from "validator"
import bycript from 'bcrypt'
import {v2 as cloundinary} from "cloudinary"
import doctorModel from "../models/doctorModel.js"
import jwt from 'jsonwebtoken'

  //API FOR ADDING DOCTOR
 const addDoctor = async ()=> {
    
    try{
      const {name, email, password,speciality, degree ,experience,about , address } = req.body
      const imageFile = req.file

    //cheking for all data for doctor

    if(!name || !email || !password  || !speciality || !degree || !experience || !about || !about || !address) {
       return res.json({success:false,massage:"missing detail"})
    }

    //vailidate imail formate
    if(!validator.isEmail(email)){
      return res.json({success:false,message:"please enter a valid email"})
    }

    //validating strong password
    if(password.lenght<8){
      return res.json({success:false,message:"please enter a strong email"})
    }

    //hashing doctor paswword
    const salt = await bcrypt.grnSalt(10)
    const hasedPasseord = await bcrypt.hase(password,salt)


    //uplode image to coludnary
    const imageUpload = await cloundinary.uploader.upload(imageFile.path , {resource_type:"image"})
   const imageUrl = imageUpload.secure_url

   const doctorData = {
    name,
    email,
    image:imageUrl,
    speciality,
    degree,
    experience,
    about,
    fees,
    address:JSON.parse(address),
    date:Date.now()
    
   }

   const newDoctor= new doctorModel(doctorData)
   await newDoctor.save()
   
  res.josn({success:true,message:"doctor added"})


    }catch(error){
       console.log(error)
       res.josn({success:false,message :error.message})
    }
 }
//API FOR THE  ADMINE LOGING
  const loginAdmin = async(req,res) =>{
     try{
       const {email,password} = req.body

       if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
        
        const token = jwt.sign(email+password,process.env.JWT_SECRET)
        res.json({success:true,token})

       }else{
        res.json({success:false,massage:" invaild credinatials"})
       }

     } catch(error){
        console.log(error)
        res.json({success:false,message:error.massage})
     }
  }

 export {addDoctor,loginAdmin}