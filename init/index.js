
const mongoose = require('mongoose');
const data = require('./data.js');
const Listing = require('../models/listing');
const path = require('path');

main()
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch(err => {
        console.log(err);
    });

async function main() {
    await mongoose.connect('mongodb://localhost:27017/Stayora');

    await Listing.deleteMany({});
    await Listing.insertMany(data);

    console.log('Data was initialized');
}

