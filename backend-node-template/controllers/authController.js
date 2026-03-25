const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { apiResponse } = require('../utils/apiResponse');

exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json(apiResponse(false, null, 'User already exists'));
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    user = new User({ name, email, password: hashedPassword, role });
    await user.save();
    res.json(apiResponse(true, { id: user._id, email: user.email, role: user.role }, 'User registered'));
  } catch (err) {
    res.status(500).json(apiResponse(false, null, err.message));
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json(apiResponse(false, null, 'Invalid credentials'));
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json(apiResponse(false, null, 'Invalid credentials'));
    const token = jwt.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET || 'SECRET', { expiresIn: '1d' });
    res.json(apiResponse(true, { token }, 'Login successful'));
  } catch (err) {
    res.status(500).json(apiResponse(false, null, err.message));
  }
};
