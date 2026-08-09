const Notification = require("../models/notificationModel");

const getNotifications = async (req, res) => {
    try {

        const notifications = await Notification.find({
            userId: req.params.userId
        }).sort({ createdAt: -1 });

        res.json(notifications);

    } catch (err) {

        res.status(500).json({
            message: "Server Error"
        });

    }
};

const markAsRead = async (req,res)=>{

    try{

        await Notification.findByIdAndUpdate(
            req.params.id,
            {
                read:true
            }
        );

        res.json({
            success:true
        });

    }
    catch(err){

        res.status(500).json({
            success:false,
            message:"Server Error"
        });

    }

};

module.exports = { getNotifications, markAsRead };