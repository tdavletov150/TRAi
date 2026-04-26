const router = require("express").Router();
const auth = require("../middleware/auth");
const Generation = require("../models/Generation");

router.get("/", auth, async (req,res)=>{
  const data = await Generation.find({userId:req.user.id}).sort({createdAt:-1});
  res.json(data);
});

module.exports = router;
