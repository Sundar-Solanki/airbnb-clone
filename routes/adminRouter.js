// Core Module
const path = require('path');

// External Module
const express = require('express');
const adminRouter = express.Router();

// Local Module
const rootDir = require("../utils/pathUtil");

const homesController = require('../controllers/adminController');

adminRouter.get("/add-home", homesController.getAddHome);
adminRouter.post("/add-home", homesController.postAddHome);
// Admin homes list (host dashboard)
adminRouter.get('/admin-home-list', homesController.getadminHomesList);
  // registeredHouses.push({houseNames : req.body.houseName, 
  //                         Price : req.body.Price,
  //                         Location :req.body.Location,
  //                         Rating : req.body.Rating,
  //                         PhotoURL : req.body.PhotoURL
  //                         });
  
                       // or

adminRouter.get("/edit-home/:homeId", homesController.getEditHome);     
adminRouter.post("/edit-home", homesController.postEditHome);                  
adminRouter.post("/delete-home/:homeId", homesController.postDeleteHome);

exports.adminRouter = adminRouter;
