const authService = require('../services/authService');

const register = async (req, res) => {
  try {
    const user = await authService.registerUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    res.json(await authService.loginUser(req.body));
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

module.exports = { register, login };
