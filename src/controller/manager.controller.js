const userModel = require("../model/user.model")
const path  = require('path')
const fs = require('fs')
exports.getAllManeger = async(req,res)=>{
  try {
        let managers = await userModel.find({role:'manager'})
       return res.json({message:'get all Manager',managers})
  } catch (error) {
    console.log(error)
    res.json({message:"server error"})
  }
}

exports.deleteManager = async(req,res)=>{
  try {
       let id = req.params.id
       let deletedmaneger = await userModel.findByIdAndUpdate(id,{idDeleted:true},{new:true})
       return res.json({message:'Manager was Deleted',deletedmaneger})
  } catch (error) {
    console.log(error)
    res.json({message:'server error'})
  }
}


exports.updateManager = async(req,res)=>{
    try {
        let id = req.params.id

        if(req.user.role !=="admin" && req.user._id != id){
            return res.json({message:'Access Denide'})
        }

         let user = await userModel.findById(id)
               let profileImage = user.profileImage
                if(req.file){
                    if(user.profileImage !==""){
                      let deletepath = path.join(__dirname,"..",user.profileImage)
                        await fs.unlinkSync(deletepath)
                    }
        
                    profileImage = `/uploads/${req.file.filename}`
                }
        let updatedmanager = await userModel.findByIdAndUpdate(id,{...req.body,profileImage:profileImage},{new:true})
        if(!updatedmanager){
            return res.json({message:"manager not found"})
        }
        res.json({message:"Manager update successfully",updatedmanager})
    } catch (error) {
        console.log(error)
        res.json({message:"server error"})
    }
}
