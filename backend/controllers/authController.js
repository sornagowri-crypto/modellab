const User = require('../models/User');

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.json({ message: 'Enter username and password' });
    }

    const oldUser = await User.findOne({ username });
    if (oldUser) {
      return res.json({ message: 'User already exists' });
    }

    await User.create({ username, password });
    res.json({ message: 'Register success' });
  } catch (err) {
    res.json({ message: 'Error in register' });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.json({ success: false });
    }

    const user = await User.findOne({ username, password });

    if (user) {
      res.json({ success: true });
    } else {
      res.json({ success: false });
    }
  } catch (err) {
    res.json({ success: false });
  }
};
