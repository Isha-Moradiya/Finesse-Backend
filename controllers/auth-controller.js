const User = require("../models/user-model");

//* Home Page

const home = async (req, res) => {
  try {
    res.status(200).send("Welcome to MERN Website FINESSE in Controllers!");
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
};

//* Register Page
const register = async (req, res) => {
  try {
    console.log(req.body);
    const { username, email, phone, password } = req.body;

    //! email exists
    const userExists = await User.findOne({ email: email });
    if (userExists) {
      return res.status(400).json({ message: "Email already exists." });
    }

    //! hash password
    // const saltRound = 10;
    // const hash_password = await bcrypt.hash(password, saltRound);

    const userCreated = await User.create({
      username,
      email,
      phone,
      password,
    });

    res.status(200).json({
      message: "User Created Successfully!",
      token: await userCreated.a(),
      userId: userCreated._id.toString(),
    });
  } catch (error) {
    res.status(500).json("Internal Server Error");
    // next(error);
  }
};

//* Login Page
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    //! email exists
    const userExist = await User.findOne({ email: email });

    if (!userExist) {
      res.status(400).json({ message: "Invalid Credentials" });
    }

    //! compare password with registered password
    // const user = await bcrypt.compare(password, userExist.password);
    const user = await userExist.comparePassword(password);
    if (user) {
      res.status(200).json({
        message: "User Login Successfully!",
        token: await userExist.generateToken(),
        userId: userExist._id.toString(),
      });
    } else {
      res.status(401).json({ message: "Invalid Email or Password" });
    }
  } catch (error) {
    res.status(500).json("Internal Server Error");
    // next(error);
  }
};

//* User Data Get
const user = async (req, res) => {
  try {
    const userData = req.user;
    console.log(userData);
    res.status(200).json({ userData });
  } catch (error) {
    console.log(error);
  }
};

module.exports = { home, register, login, user };
