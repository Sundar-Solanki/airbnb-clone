const User = require('../models/user');
const Home = require('../models/home');

exports.getHomes = (req, res, next) => {
  Home.find().then(registeredHouses => {
    res.render('store/home-list', {
      registeredHouses: registeredHouses,
      PageTitle: 'Home List',
      currentPage: 'home',
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    });
  }).catch(err => {
    console.error('Error fetching homes:', err);
    res.redirect('/');
  });
};

exports.getIndex = (req, res, next) => {
  Home.find().then(registeredHouses => {
    res.render('store/index', {
      registeredHouses: registeredHouses,
      PageTitle: 'airbnb Home',
      currentPage: 'index',
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    });
  }).catch(err => {
    console.error('Error fetching homes for index:', err);
    res.redirect('/');
  });
};

exports.getBookings = (req, res, next) => {
  if (!req.session.isLoggedIn) {
    return res.redirect('/login');
  }
  res.render('store/bookings', {
    PageTitle: 'My Bookings',
    currentPage: 'bookings',
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user
  });
};

exports.getFavouriteLists = async (req, res, next) => {
  if (!req.session.isLoggedIn || !req.session.user) {
    return res.redirect('/login');
  }
  try {
    const user = await User.findById(req.session.user._id).populate('favouriteHomes');
    // Filter out null/deleted homes in case home was deleted from DB
    const validFavourites = (user && user.favouriteHomes ? user.favouriteHomes : []).filter(home => home != null);
    
    res.render('store/favourite-list', {
      favouriteHomes: validFavourites,
      PageTitle: 'My Favourites',
      currentPage: 'favourite-list',
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    });
  } catch (err) {
    console.error('Error fetching favourites:', err);
    res.redirect('/');
  }
};

exports.postAddToFavourite = async (req, res, next) => {
  if (!req.session.isLoggedIn || !req.session.user) {
    return res.redirect('/login');
  }
  try {
    const homeId = req.body.id;
    if (!homeId) {
      return res.redirect('/homes');
    }

    const user = await User.findById(req.session.user._id);
    if (user) {
      const alreadyFav = user.favouriteHomes.some(id => id && id.toString() === homeId.toString());
      if (!alreadyFav) {
        user.favouriteHomes.push(homeId);
        await user.save();
      }

      if (req.session.user) {
        req.session.user.favouriteHomes = user.favouriteHomes.map(id => id.toString());
      }
    }
    
    res.redirect("/favourite-list");
  } catch (err) {
    console.error('Error adding favourite:', err);
    res.redirect('/homes');
  }
};

exports.postDeleteFavourite = async (req, res, next) => {
  if (!req.session.isLoggedIn || !req.session.user) {
    return res.redirect('/login');
  }
  try {
    const homeId = req.params.homeId;
    const user = await User.findById(req.session.user._id);
    
    if (user) {
      user.favouriteHomes = user.favouriteHomes.filter(id => id && id.toString() !== homeId.toString());
      await user.save();

      if (req.session.user) {
        req.session.user.favouriteHomes = user.favouriteHomes.map(id => id.toString());
      }
    }
    
    res.redirect('/favourite-list');
  } catch (err) {
    console.error('Error deleting favourite:', err);
    res.redirect('/favourite-list');
  }
};

exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId).then(home => {
    if (!home) {
      return res.redirect("/homes");
    }
    res.render("store/home-detail", {
      home: home,
      PageTitle: "Home Detail",
      currentPage: "home",
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user
    });
  }).catch(err => {
    console.error('Error fetching home details:', err);
    res.redirect("/homes");
  });
};
