const bcrypt = require('bcryptjs');
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const registerUser = async ({ name, email, password } = {}) => {
    if( !name || !email || !password) throw new Error('All fields are required');
    if(password.length < 6) throw new Error('Password must be at least 6 characters');

    const exists = await User.findOne({ email: email.toLowerCase() });
    if(exists) throw new Error('Email is already registered');

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });

    return { id: user._id, name: user.name, email: user.email, role: user.role };
};

const loginUser = async ({ email, password } = {}) => {
  if (!email || !password) throw new Error('Email and password are required');

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new Error('Invalid email or password');
  }

  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
  return { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
};

module.exports = { registerUser, loginUser };