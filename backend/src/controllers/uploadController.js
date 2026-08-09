const User = require("../models/userModel");

const uploadProfile = async (req,res)=>{

    try{

        const user = await User.findById(req.params.id);

        user.profileImage = req.file.path;

        await user.save();

        res.json({
            success:true,
            image:user.profileImage
        });

    }catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

module.exports={uploadProfile};