const bcrypt = require("bcryptjs");
const User = require("./models/User");

app.post("/register", async(req,res)=>{

  const {email,password} = req.body;

  const hashedPassword = await bcrypt.hash(password,10);

  const user = new User({
    email,
    password:hashedPassword
  });

  await user.save();

  res.json("User Registered");
});