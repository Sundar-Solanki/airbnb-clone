// Core Module
const path = require('path');
require('dotenv').config();

// External Module
const express = require('express');
const session = require('express-session');
const MongoDBStore = require('connect-mongodb-session')(session);
const multer = require('multer');
const DB_PATH = process.env.MONGO_URL;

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



//Local Module
const { adminRouter } = require("./routes/adminRouter");
const storeRouter = require('./routes/storeRouter');
const fileRouter = require('./routes/fileRouter');
const rootDir = require("./utils/pathUtil");
const errorController = require('./controllers/error');
// const {mongoConnect} = require('./utils/databaseUtil');
const {default : mongoose} = require('mongoose');
const authRouter = require("./routes/authRouter")

const store = new MongoDBStore({
  uri : DB_PATH,
  collection : 'sessions'
});



const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');
app.use(express.urlencoded({ extended: true }));
app.use(multer({ storage: fileStorage, fileFilter: fileFilter }).array('photo', 5)); // Support up to 5 images

app.use(session({
  secret : "Solanki's Booking App..",
  resave : false,
  saveUninitialized : true,
  store : store
}));

 app.use((req,res,next) => {
  res.locals.isLoggedIn = req.session.isLoggedIn ? true : false;
  next();
 })

app.use(storeRouter);
app.use("/admin", (req,res,next) => {
  if(req.session.isLoggedIn){
    next();
  }else{
    res.redirect("/login")
  }
});
app.use("/admin", adminRouter);

app.use(authRouter);
app.use(fileRouter); // File download routes with authentication


app.use('/uploads', express.static(path.join(rootDir, 'uploads')));
app.use(express.static(path.join(rootDir, 'public')))

app.use(errorController.Error)

const PORT = 3005;


mongoose.connect(DB_PATH).then(() => {
  console.log("Connecting To MongoDB Using Mongoose..")
  app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
}).catch(err => {
  console.log('Error while connecting to Mongo', err);
});
