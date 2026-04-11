const express = require('express');
const router = express.Router();
const Notification = require('../models/notification');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/my', authMiddleware, async (req,res)=>{
  try{

    const notifications = await Notification
      .find({user_id:req.user.id})
      .sort({createdAt:-1});

    res.json(notifications);

  }catch(err){
    res.status(500).json({message:err.message});
  }
});

module.exports = router;