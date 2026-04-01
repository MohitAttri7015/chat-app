import User from '../models/user.model.js'
import bcrypt from 'bcryptjs'
import generateTokenAndSetCookie  from '../utils/generateToken.js';

export const register = async (req, res) => {
    try {
        const { fullName, username, password, confirmPassword, gender, profilePicture } = req.body;

        if (password !== confirmPassword) {
            return res.status(400).json({ msg: "Password and Confirm Password do not match." });
        }

        const user = await User.findOne({ username });

        if (user) {
            return res.status(400).json({ msg: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const boyProfilePic = `https://avatar.iran.liara.run/public/boy?username=${username}`;
        const girlProfilePic = `https://avatar.iran.liara.run/public/girl?username=${username}`;

        const newUser = new User({
            fullName,
            username,
            password: hashedPassword,
            gender,
            profilePicture: gender === 'male' ? boyProfilePic : girlProfilePic
        });


        generateTokenAndSetCookie(res, newUser._id);
        await newUser.save();

        res.status(201).json({
            _id: newUser._id,
            fullName: newUser.fullName,
            username: newUser.username,
            profilePicture: newUser.profilePicture
        });


    } catch (err) {
        console.log("Error in register contoller", err.message);
        res.status(500).json({error: 'Internal server error'});
     }
}

export const login = async (req, res) => {
    try{
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user) {
            return res.status(400).json({ msg: "Invalid username or password" });
        }

        const isMatch = await bcrypt.compare(password, user?.password || "");

        if (!isMatch) {
            return res.status(400).json({ msg: "Invalid username or password" });
        }

        generateTokenAndSetCookie(res, user._id);
        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            username: user.username,
            profilePicture: user.profilePicture
        });


    } catch(err){
        console.log("Error in register contoller", err.message);
        res.status(500).json({ error: 'Internal server error' });
    }
}

export const logout = (req, res) => {
    try{
        res.cookie('jwt', '', {maxAge: 0});
        res.status(200).json({ msg: "Logged out successfully" });

    } catch (err) {
        console.log("Error in register contoller", err.message);
        res.status(500).json({ error: 'Internal server error' });
    }
}