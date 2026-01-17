// Core Modules
const path = require('path');

// External Module
const express = require('express');
const storeRouter = express.Router();

// Local Module
// const rootDir = require("../utils/pathUtil");
// const { registeredHouses } = require('../controllers/homes');
// const homesController = require('../controllers/adminController');
const homesController = require('../controllers/storeController');

storeRouter.get('/',homesController.getIndex);
storeRouter.get("/homes", homesController.getHomes);
storeRouter.get('/bookings',homesController.getBookings)
storeRouter.get('/favourite-list',homesController.getFavouriteLists);
storeRouter.get('/homes/:homeId', homesController.getHomeDetails);

storeRouter.post('/favourite-list', homesController.postAddToFavourite);
storeRouter.post('/favourites/delete/:homeId', homesController.postDeleteFavourite);


module.exports = storeRouter;