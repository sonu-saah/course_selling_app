import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

 const hashedPassword = await bcrypt.hash(password, 10);

 try {
    const existingUser = await User.findOne({email: email});
    if(existingUser){
        return res.status(400).json({errors: "User already existing"});
    }
   const newUser = new User({firstName, lastName, email, password:hashedPassword}) ;
   await newUser.save();
   res.status(201).json({message:"signup succeed", newUser})
 } catch (error) {
    res.status(500).json({errors: "error in signup"})
    console.log("error in signup", error);
    
 }
};