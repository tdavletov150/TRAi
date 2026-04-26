const router = require("express").Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

router.post("/register", async (req,res)=>{
  const {email,password} = req.body;

  const hashed = await bcrypt.hash(password,10);

  const user = await User.create({
    email,
    password: hashed
  });

  res.json(user);
});

router.post("/login", async (req,res)=>{
  const {email,password} = req.body;

  const user = await User.findOne({email});
  if(!user) return res.json({error:"user not found"});

  const ok = await bcrypt.compare(password,user.password);
  if(!ok) return res.json({error:"wrong password"});

  const token = jwt.sign({id:user._id},process.env.JWT_SECRET);

  res.json({token});
});

module.exports = router;
