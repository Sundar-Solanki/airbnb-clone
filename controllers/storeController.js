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
      })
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
      })
    });
  };
  

exports.getBookings = (req, res, next)  => {
      res.render('store/bookings', {
        PageTitle: 'My Bookings',
        currentPage: 'bookings',
        isLoggedIn: req.session.isLoggedIn,
        user: req.session.user
      })
  }

  exports.getFavouriteLists = async (req, res, next) => {
    try {
      const user = await User.findById(req.session.user._id).populate('favouriteHomes');
      res.render('store/favourite-list', {
        favouriteHomes: user.favouriteHomes || [],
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
    try {
      const homeId = req.body.id;
      const user = await User.findById(req.session.user._id);
      
      if (!user.favouriteHomes.includes(homeId)) {
        user.favouriteHomes.push(homeId);
        await user.save();
      }
      
      res.redirect("/favourite-list");
    } catch (err) {
      console.error('Error adding favourite:', err);
      res.redirect('/homes');
    }
};


exports.postDeleteFavourite = async (req, res, next) => {
  try {
    const homeId = req.params.homeId;
    const user = await User.findById(req.session.user._id);
    
    user.favouriteHomes = user.favouriteHomes.filter(id => id.toString() !== homeId);
    await user.save();
    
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
      res.render("store/home-detail",{
        home: home,
        PageTitle : "Home Detail",
        currentPage : "home",
        isLoggedIn: req.session.isLoggedIn,
        user: req.session.user
      }) 
    })

  }
 