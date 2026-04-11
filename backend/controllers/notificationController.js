const Notification = require('../models/notification');

exports.getUserNotifications = async(req,res)=>{
    try{

        const notifications = await Notification
        .find({user_id:req.user.id})
        .sort({createdAt:-1});

        res.json(notifications);

    }catch(err){
        res.status(500).json({message:'Server error'});
    }
};