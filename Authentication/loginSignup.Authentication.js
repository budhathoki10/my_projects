const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userSchema = require("../Mongoose/userdetails.Mongoose");

const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const checkemail = await userSchema.findOne({ email });
    if (checkemail) {
      return res.status(400).json({ message: 'This email is already taken.' });
    }

    if (!email.endsWith('@gmail.com')) {
      return res.status(400).json({ message: 'Please use a valid Gmail address.' });
    }

    if (password.length < 5) {
      return res.status(400).json({ message: 'Password must be at least 5 characters long.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new userSchema({
      email,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(200).json({ message: 'User registered successfully.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during registration.' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const findUser = await userSchema.findOne({ email });
    if (!findUser) {
      return res.status(400).json({ message: 'Email not found.' });
    }

    const isMatch = await bcrypt.compare(password, findUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Incorrect password.' });
    }

    const accessToken = jwt.sign(
      { id: findUser._id, email: findUser.email },
      process.env.SECRET_KEY,
      { expiresIn: '10d' }
    );

    res
      .status(200)
      .cookie('token', accessToken, {
        httpOnly: true,
        maxAge: 10 * 24 * 60 * 60 * 1000,
      })
      .json({ message: 'Successfully logged in.', accessToken });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error during login.' });
  }
};

module.exports = { register, login };
