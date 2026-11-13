const { validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const User = require('../models/user');

exports.getLogin = (req, res, next) => {
  res.render('auth/login', {
    PageTitle: 'Login',
    currentPage: 'login',
    errors: [],
    oldInput: {},
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user
  });
};

exports.postLogin = async (req, res, next) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ email: email });
    
    // If user not found
    if (!user) {
      return res.render('auth/login', {
        PageTitle: 'Login',
        currentPage: 'login',
        errors: [{ msg: 'Invalid email or password.' }],
        oldInput: { email }
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return res.render('auth/login', {
        PageTitle: 'Login',
        currentPage: 'login',
        errors: [{ msg: 'Invalid email or password.' }],
        oldInput: { email }
      });
    }

    // Create session - store only plain data without BSON types
    req.session.isLoggedIn = true;
    req.session.user = {
      _id: user._id.toString(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      userType: user.userType,
      favouriteHomes: (user.favouriteHomes || []).map(id => id ? id.toString() : '')
    };
    
    req.session.save(err => {
      if (err) {
        console.error('Session Save Error:', err);
      }
      res.redirect('/');
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.render('auth/login', {
      PageTitle: 'Login',
      currentPage: 'login',
      errors: [{ msg: 'An error occurred. Please try again.' }],
      oldInput: { email }
    });
  }
};

exports.postLogout = (req, res, next) => {
  req.session.destroy(err => {
    if (err) {
      console.error('Session Destroy Error:', err);
    }
    res.redirect("/login");
  });
};

exports.getSignup = (req, res, next) => {
  res.render('auth/signup', {
    PageTitle: 'SignUp',
    currentPage: 'signup',
    errors: [],
    oldInput: {}
  });
};

exports.postSignup = async (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.render('auth/signup', {
      PageTitle: 'SignUp',
      currentPage: 'signup',
      errors: errors.array(),
      oldInput: req.body
    });
  }

  const { firstName, lastName, contactNo, email, password, userType } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      return res.render('auth/signup', {
        PageTitle: 'SignUp',
        currentPage: 'signup',
        errors: [{ msg: 'Email already exists. Please use a different email.' }],
        oldInput: req.body
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const user = new User({
      firstName,
      lastName,
      contactNo: contactNo || '',
      email,
      password: hashedPassword,
      userType
    });

    await user.save();
    console.log('User created successfully:', user.email);
    res.redirect('/login');
  } catch (error) {
    console.error('Error creating user:', error);
    return res.render('auth/signup', {
      PageTitle: 'SignUp',
      currentPage: 'signup',
      errors: [{ msg: 'An error occurred. Please try again.' }],
      oldInput: req.body
    });
  }
};
