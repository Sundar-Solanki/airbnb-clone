// Core Module
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// External Module
const express = require('express');
const session = require('express-session');
const MongoDBStore = require('connect-mongodb-session')(session);
const multer = require('multer');
const mongoose = require('mongoose');

const DB_PATH = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/Airbnb";
const PORT = process.env.PORT || 3005;

// Ensure upload directory exists
const uploadDir = path.join(__dirname, 'uploads', 'images');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer for file uploads
const fileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/images');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'image/png' || file.mimetype === 'image/jpg' || file.mimetype === 'image/jpeg') {
    cb(null, true);
  } else {
    cb(null, false);
  }
};

// Local Module
const { adminRouter } = require("./routes/adminRouter");
const storeRouter = require('./routes/storeRouter');
const fileRouter = require('./routes/fileRouter');
const rootDir = require("./utils/pathUtil");
const errorController = require('./controllers/error');
const authRouter = require("./routes/authRouter");

const store = new MongoDBStore({
  uri: DB_PATH,
  collection: 'sessions'
});

store.on('error', (error) => {
  console.error('Session Store Error:', error);
});

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');
app.use(express.urlencoded({ extended: true }));
app.use(multer({ storage: fileStorage, fileFilter: fileFilter }).array('photo', 5)); // Support up to 5 images

app.use(session({
  secret: process.env.SESSION_SECRET || "Solanki's Booking App..",
  resave: false,
  saveUninitialized: false,
  store: store
}));

app.use((req, res, next) => {
  res.locals.isLoggedIn = Boolean(req.session && req.session.isLoggedIn);
  res.locals.user = (req.session && req.session.user) ? req.session.user : null;
  next();
});

app.use(storeRouter);

app.use("/admin", (req, res, next) => {
  if (req.session && req.session.isLoggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
});
app.use("/admin", adminRouter);

app.use(authRouter);
app.use(fileRouter); // File download routes with authentication

app.use('/uploads', express.static(path.join(rootDir, 'uploads')));
app.use(express.static(path.join(rootDir, 'public')));

app.use(errorController.Error);

mongoose.connect(DB_PATH).then(() => {
  console.log("Connected to MongoDB successfully!");
  app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Error while connecting to Mongo:', err);
});
