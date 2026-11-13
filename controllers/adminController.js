const Home = require('../models/home');
const User = require('../models/user');

exports.getAddHome = (req, res, next) => {
  res.render('admin/edit-home', {
    PageTitle: 'Add Home',
    currentPage: 'add-home',
    editing: false,
    home: {},
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user
  });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === 'true';

  Home.findById(homeId).then((home) => {
    if (!home) {
      return res.redirect("/admin/admin-home-list");
    }
    res.render('admin/edit-home', {
      home: home,
      PageTitle: 'Edit Your Home Here...',
      currentPage: 'admin-home',
      editing: editing ? 'true' : false,
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    });
  }).catch(err => {
    console.error('Error fetching home for edit:', err);
    res.redirect('/admin/admin-home-list');
  });
};

exports.postAddHome = (req, res, next) => {
  const { houseName, Price, Location, Rating, PhotoURL, description } = req.body;
  
  // Handle multiple uploaded files
  let photoPaths = [];
  
  if (req.files && req.files.length > 0) {
    // Multiple files uploaded
    photoPaths = req.files.map(file => '/' + file.path.replace(/\\/g, '/'));
  } else if (PhotoURL && PhotoURL.trim() !== '') {
    // Fallback to PhotoURL if no files uploaded
    photoPaths = [PhotoURL.trim()];
  }
  
  const home = new Home({
    houseName, 
    Price, 
    Location, 
    Rating, 
    PhotoURL: photoPaths, 
    description
  });
  
  home.save().then(() => {
    res.redirect("/admin/admin-home-list");
  }).catch(err => {
    console.error('Error saving home:', err);
    res.redirect("/admin/add-home");
  });
};

exports.getadminHomesList = (req, res, next) => {
  Home.find().then(registeredHouses => {
    res.render('admin/admin-home-list', {
      registeredHouses: registeredHouses,
      PageTitle: 'Admin Home List',
      currentPage: 'admin-home',
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    });
  }).catch(err => {
    console.error('Error fetching admin homes list:', err);
    res.redirect('/');
  });
};

exports.postEditHome = (req, res, next) => {
  const { id, houseName, Price, Location, Rating, PhotoURL, description } = req.body;
  
  Home.findById(id).then((home) => {
    if (!home) {
      return res.redirect('/admin/admin-home-list');
    }

    home.houseName = houseName;
    home.Price = Price;
    home.Location = Location;
    home.Rating = Rating;
    home.description = description;
    
    // Handle photo updates
    let existingPhotos = [];
    
    // Ensure existing PhotoURL is an array
    if (home.PhotoURL) {
      if (Array.isArray(home.PhotoURL)) {
        existingPhotos = [...home.PhotoURL];
      } else if (typeof home.PhotoURL === 'string' && home.PhotoURL.trim() !== '') {
        existingPhotos = [home.PhotoURL.trim()];
      }
    }
    
    // Add newly uploaded files
    if (req.files && req.files.length > 0) {
      const newPhotoPaths = req.files.map(file => '/' + file.path.replace(/\\/g, '/'));
      existingPhotos = [...existingPhotos, ...newPhotoPaths];
    } else if (PhotoURL && PhotoURL.trim() !== '') {
      // If user provided/updated PhotoURL text and no files uploaded
      if (existingPhotos.length === 0 || existingPhotos[0] !== PhotoURL.trim()) {
        existingPhotos = [PhotoURL.trim()];
      }
    }
    
    home.PhotoURL = existingPhotos;
    
    return home.save().then(() => {
      res.redirect('/admin/admin-home-list');
    });
  }).catch(err => {
    console.error("Error while editing Home:", err);
    res.redirect('/admin/admin-home-list');
  });
};

exports.postDeleteHome = async (req, res, next) => {
  const homeId = req.params.homeId;
  try {
    await Home.findByIdAndDelete(homeId);
    // Also remove this home from any user's favourite list
    await User.updateMany(
      { favouriteHomes: homeId },
      { $pull: { favouriteHomes: homeId } }
    );
    res.redirect('/admin/admin-home-list');
  } catch (error) {
    console.error('Error while deleting home:', error);
    res.redirect('/admin/admin-home-list');
  }
};
