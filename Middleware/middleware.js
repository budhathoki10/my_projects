const jwt = require('jsonwebtoken');
require('dotenv').config();
const uderdetails = require('../Mongoose/userdetails.Mongoose');

const auth = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({ message: 'Unauthorized. Token not found' });
    }

    const verify = jwt.verify(token, process.env.SECRET_KEY);
    const userdata = await uderdetails.findById(verify?.id);
    if (!userdata) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    req.user = userdata;

    next();
  } catch (error) {
    return res.status(401).json({ message: 'Error in header' });
  }
};

module.exports = auth ;
