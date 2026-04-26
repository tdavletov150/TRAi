const router = require("express").Router();
const axios = require("axios");
const auth = require("../middleware/auth");
const User = require("../models/User");
const Generation = require("../models/Generation");

router.post("/", auth, async (req,res)=>{
  const {prompt} = req.body;

  const user = await User.findById(req.user.id);
  if(user.credits <= 0) return res.json({error:"no credits"});

  const response = await axios.post(
    "60bbf10686ff4d02a0a92bf027b138e7",
    {prompt},
    {headers:{Authorization:`Bearer ${process.env.API_KEY}`}}
  );

  user.credits -= 1;
  await user.save();

  await Generation.create({
    userId:user._id,
    prompt,
    type:"image",
    url: response.data.url || "image_url"
  });

  res.json(response.data);
});

module.exports = router;
