import Jwt from 'jsonwebtoken'

//admin authntication middlewRE

const {atoken} = req.headers
 try{

if (!atoken){
     return res.json({success:false,message:'Not authrised logine again'})
}
const token_decode = jwt.verify(atoken,process.env.JET_SECRET)

 if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
    return res.json({success:fals,message:'not Authried logine again'})
 }
 next()


 } catch (error){
    console.log(error)
    res.json({
        success:false,message:error.massage
    })

 }