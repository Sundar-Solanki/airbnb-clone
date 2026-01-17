const Home = require('../models/home');

exports.getAddHome = (req, res, next) => {
  // res.sendFile(path.join(rootDir, 'views', 'addHome.html'));
  res.render('admin/edit-home', {
    PageTitle: 'add Home Here...',
    currentPage: 'add-home',
     editing : false,
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user
  });
}

exports.getEditHome = (req, res, next) => {
  // res.sendFile(path.join(rootDir, 'views', 'addHome.html'));
  const homeId = req.params.homeId;
  const editing = req.query.editing === 'true';

  Home.findById(homeId).then((home) => {
    if(!home) {
      // console.log("Home not found for editing.");
      return res.redirect("/admin/admin-home-list");
    }
    // console.log(homeId, editing, home);
    res.render('admin/edit-home', {
      home: home,
      PageTitle: 'Edit Your Home Here...',
      currentPage: 'admin-home',
      editing : editing ? 'true' : false,
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    });
  });
};

exports.postAddHome = (req, res, next) => {
  const {houseName, Price, Location, Rating, PhotoURL, description} = req.body;
  
  // Handle multiple uploaded files
  let photoPaths = [];
  
  if (req.files && req.files.length > 0) {
    // Multiple files uploaded
    photoPaths = req.files.map(file => '/' + file.path.replace(/\\/g, '/'));
  } else if (PhotoURL && PhotoURL.trim() !== '') {
    // Fallback to PhotoURL if no files uploaded
    photoPaths = [PhotoURL];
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
        PageTitle: ' admin Home List',
        currentPage: 'admin-home',
        isLoggedIn: req.session.isLoggedIn,
        user: req.session.user
      })
  });
  // console.log(registeredHouses)
  // res.sendFile(path.join(rootDir, 'views', 'home.html'));
};

exports.postEditHome = (req, res, next) => {
  const {id, houseName, Price, Location, Rating, PhotoURL, description} = req.body;
  
  Home.findById(id).then((home) => {
    home.houseName = houseName;
    home.Price = Price;
    home.Location = Location;
    home.Rating = Rating;
    home.description = description;
    
    // Handle photo updates
    let existingPhotos = [];
    
    // Ensure existing PhotoURL is an array (backward compatibility)
    if (home.PhotoURL) {
      if (Array.isArray(home.PhotoURL)) {
        existingPhotos = home.PhotoURL;
      } else if (typeof home.PhotoURL === 'string' && home.PhotoURL.trim() !== '') {
        existingPhotos = [home.PhotoURL];
      }
    }
    
    // Add newly uploaded files
    if (req.files && req.files.length > 0) {
      const newPhotoPaths = req.files.map(file => '/' + file.path.replace(/\\/g, '/'));
      existingPhotos = [...existingPhotos, ...newPhotoPaths];
    } else if (PhotoURL && PhotoURL.trim() !== '' && existingPhotos.length === 0) {
      // Use PhotoURL only if no existing photos and no files uploaded
      existingPhotos = [PhotoURL];
    }
    
    home.PhotoURL = existingPhotos;
    
    home.save().then(() => {
      res.redirect('/admin/admin-home-list');
    }).catch(err => {
      console.error('Error updating home:', err);
      res.redirect('/admin/admin-home-list');
    });
  }).catch(err => {
    console.error("Error while finding Home", err);
    res.redirect('/admin/admin-home-list');
  });
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findByIdAndDelete(homeId).then(() => {
    Favourite.deleteFavourite(homeId, favErr => {
      if(favErr){
        // console.log('Error while deleting from favourites', favErr);
      }
      res.redirect('/admin/admin-home-list');
    });
  }).catch(error => {
      // console.log('Error while deleting', error);
      res.redirect('/admin/admin-home-list');
  });
};
