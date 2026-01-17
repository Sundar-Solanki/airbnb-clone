
const mongoose = require('mongoose');

 const homeSchema = mongoose.Schema({

    houseName : {
        type : String,
        required : true
    },

      Price : {
        type : String,
        required : true
    },


      Location: {
        type : String,
        required : true
    },


      Rating : {
        type : String,
        required : true
    },


      PhotoURL : {
        type : mongoose.Schema.Types.Mixed, // Supports both String and Array
        default: []
    },


     description : {
        type : String
    },



 });

module.exports = mongoose.model('Home', homeSchema);



















// const { ObjectId } = require('mongodb');

// module.exports = class Home {
//     constructor(houseName, Price, Location, Rating, PhotoURL, description, _id){
//         this.houseName = houseName;
//         this.Price = Price;
//         this.Location = Location;
//         this.Rating = Rating;
//         this.PhotoURL = PhotoURL;
//         this.description = description;
//         if (_id) {
//             this._id = new ObjectId(_id);
//         }
//     }

//     save(){
//      const db =  getDB();
//      if (this._id) {
//          return db.collection('homes').updateOne({_id: this._id}, {$set: this});
//      } else {
//          return db.collection('homes').insertOne(this);
//      }
//     }

//     static find(){
//        const db = getDB();
//        return db.collection('homes').find().toArray();
//     }
  
//     static findById(homeId){
//         const db = getDB();
//         return db.collection('homes').find({_id: new ObjectId(homeId)}).next();
//     }

//     static deleteById(homeId){
//         const db = getDB();
//         return db.collection('homes').deleteOne({_id: new ObjectId(homeId)});
//     }
// }



