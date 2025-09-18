import mongoose from "mongoose";



const doctorSchema = new mongoose.Schema({
     name:{type:String, requird:true},
     email:{type:String, requird:true ,uniqur:true} ,
    image :{type:String, requird:true},
    specialty:{type:String, requird:true}, 
    degree:{type:String, requird:true},
    exprience:{type:String, requird:true},
    about:{type:String, requird:true},
    available:{type:Boolean, default:true},
    about:{type:String, requird:true},
    fees:{type:NUMBER, requird:true},
    adderss:{type:Object, requird:true},
    date:{type:Number, requird:true},
    slots_booked:{type:Object, default:{}},
    
} ,{minimize:false})


const doctorModel = mongoose.models.doctors || mongoose.model('doctors',doctorSchema)

export default doctorModel

