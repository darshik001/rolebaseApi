const userModel = require("../model/user.model")
const path  = require('path')
const fs = require('fs')
exports.getAllEmployee = async(req,res)=>{
  try {
        let employee = await userModel.find({role:'employee'})
       return res.json({message:'get all user',employee})
  } catch (error) {
    console.log(error)
    res.json({message:"server error"})
  }
}


exports.deleteEmployee = async(req,res)=>{
  try {
       let id = req.params.id
       let deletedemployee = await userModel.findByIdAndUpdate(id,{isDeleted:true,isActive:false},{new:true})
       return res.json({message:'Employee was Deleted',deletedemployee})
  } catch (error) {
    console.log(error)
    res.json({message:'server error'})
  }
}


exports.updateEmployee = async(req,res)=>{
    try {
        let id = req.params.id

        if(req.user.role !=="manager" && req.user._id != id){
          return   res.json({message:'Access Denide'})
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
        let updatedemployee = await userModel.findByIdAndUpdate(id,{...req.body,profileImage:profileImage},{new:true})
        if(!updatedemployee){
            return res.json({message:"employee not found"})
        }
        res.json({message:"Employee update successfully",updatedemployee})
    } catch (error) {
        console.log(error)
        res.json({message:"server error"})
    }
}