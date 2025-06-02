const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const User   = require('../models/User');

exports.register = async (req, res) => {
  const { name, email, password, role, contact, position, yearsOfExperience } = req.body;

  // basic validation
  if (!contact?.trim()) {
    return res.status(400).json({ error: 'Contact number is required' });
  }
  if (role === 'jobseeker') {
    if (!position?.trim()) {
      return res.status(400).json({ error: 'Position is required for job seekers' });
    }
    if (yearsOfExperience == null) {
      return res.status(400).json({ error: 'Years of experience is required' });
    }
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      contact,
      position: role === 'jobseeker' ? position.trim() : undefined,
      yearsOfExperience: role === 'jobseeker' ? Number(yearsOfExperience) : undefined
    });

    const token = jwt.sign(
      { id: user._id, name: user.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.status(201).json({ token, user });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, name: user.name, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.json({ token, user });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
