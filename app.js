const express = require('express');
const path = require('path');
const app = express();
const mongoose = require('mongoose');
const Listing = require('./models/listing');
const ejsMate = require('ejs-mate');


app.set('view engine', 'ejs');
app.use(express.static('public'));
app.set("views", path.join(__dirname, "init", "views"));
app.use(express.urlencoded({ extended: true }));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')));


main()
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});

async function main() {
        await mongoose.connect('mongodb://localhost:27017/Stayora', {
        });
    }
app.listen(8080, () => {
    console.log('Server is running on port 8080');
});

app.get("/", (req, res) => {
    res.redirect("/Listings");
});

// Route to display all listings
app.get("/Listings",async (req,res)=>{
    const listings = await Listing.find({});
    res.render("index.ejs",{listings});
});

app.get("/listings/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/listings", async (req, res) => {
    const listing = new Listing(req.body);
    await listing.save();
    res.redirect(`/Listings`);
});

// Route to display a specific listing by ID(read from the database)
app.get("/Listings/:id", async (req, res) => {
    const listingId = req.params.id;
   const listing = await Listing.findById(listingId)
   res.render("show.ejs", { listing });
});

app.get("/Listings/:id/edit", async (req, res) => {
    const listingId = req.params.id;
    const listing = await Listing.findById(listingId);
    res.render("edit.ejs", { listing });
});

async function updateListing(req, res) {
    const listingId = req.params.id;
    const { title, description, image, location, country, price } = req.body;
    await Listing.findByIdAndUpdate(listingId, { title, description, image, location, country, price });
    res.redirect(`/Listings/${listingId}`);
}

app.post("/Listings/:id", updateListing);
app.post("/Listings/:id/edit", updateListing);

app.post("/Listings/:id/delete", async (req, res) => {
    const listingId = req.params.id;
    await Listing.findByIdAndDelete(listingId);
    res.redirect("/Listings");
});