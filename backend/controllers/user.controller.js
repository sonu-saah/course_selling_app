import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { z } from "zod";


export const signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  const userSchema = z.object({
    firstName: z.string().min(3, { message: "firstName must be atleast 3 char long" }),
    lastName: z.string().min(3, { message: "lastName must be atleast 3 char long" }),
    email: z.string().email(),
    password: z.string().min(6, { message: "password must be atleast 6 char long" }),
  });

  const validatedData = userSchema.safeParse(req.body);
  if (!validatedData.success) {
    return res.status(400).json({ errors: validatedData.error.issues.map((err) => err.message) });
  }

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


export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email: email });
    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!user || !isPasswordCorrect) {
      return res.status(403).json({ errors: "Invalid credentials" });
    }

    // jwt code
    // const token = jwt.sign(
    //   {
    //     id: user._id,
    //   },
    //   config.JWT_USER_PASSWORD,
    //   { expiresIn: "1d" }
    // );
    // const cookieOptions = {
    //   expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
    //   httpOnly: true, //  can't be accsed via js directly
    //   secure: process.env.NODE_ENV === "production", // true for https only
    //   sameSite: "Strict", // CSRF attacks
    // };
    // res.cookie("jwt", token, cookieOptions);
    res.status(201).json({ message: "Login successful", user });
  } catch (error) {
    res.status(500).json({ errors: "Error in login" });
    console.log("error in login", error);
  }
};