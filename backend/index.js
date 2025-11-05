require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const session = require("express-session");

const passport = require("passport");
const LocalStrategy = require("passport-local");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { UserModel } = require("./model/UserModel");

const PORT = process.env.PORT || 8080;
const MONGO_URL = process.env.MONGO_URL;

const app = express();
const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URL);
        console.log("DB connected!");
    } catch (error) {
        console.log(error);
    }
};

app.use(cors({
    origin: ["http://localhost:5174", "http://localhost:5173"], // your React frontend
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Express-session, SignUp ------------------------------------->
const sessionOptions = {
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 1000 * 60 * 60 * 24 * 3,
        maxAge: 1000 * 60 * 60 * 24 * 3,
        httpOnly: true
    }
};

app.use(session(sessionOptions));

//SignUp
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(UserModel.authenticate()))

passport.serializeUser(UserModel.serializeUser());
passport.deserializeUser(UserModel.deserializeUser());

//Signup route
app.post("/signup", async (req, res) => {
    try {
        const { email, username, password } = req.body;

        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.json({ message: "User already exists" });
        }

        const newUser = new UserModel({ email, username });
        await UserModel.register(newUser, password);

        res.json({ success: true, message: "Signup Successful" });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
});

//Login route
app.post("/login", (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
        if (err) return next(err);

        if (!user) {
            return res.json({ success: false, message: "Invalid username or password" });
        }

        req.logIn(user, (err) => {
            if (err) return next(err);
            return res.json({ success: true, message: "Login Successful" });
        });
    })(req, res, next);
});

// Check Authentication (for Dashboard access)
app.get("/checkAuth", (req, res) => {
    if (req.isAuthenticated()) {
        return res.json({ authenticated: true, user: req.user });
    } else {
        return res.json({ authenticated: false });
    }
});

// Logout Route
app.post("/logout", (req, res) => {
    req.logout((err) => {
        if (err) return res.json({ success: false, message: err });
        req.session.destroy();
        res.clearCookie("connect.sid");
        return res.json({ success: true, message: "Logged out successfully" });
    });
});


//Get Holdings Data
app.get("/allHoldings", async (req, res) => {
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});

//Get Positions Data
app.get("/allPositions", async (req, res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});

//Buy stock - Place new order
app.post("/newOrder", async (req, res) => {
    try {
        let newOrder = new OrdersModel({
            name: req.body.name,
            qty: req.body.qty,
            price: req.body.price,
            mode: req.body.mode,
        });

        await newOrder.save();
        res.send("Order send!");
    } catch (error) {
        console.log("Order Error", error.message);
        res.status(500).send("Order Failed");
    }
});


app.listen(PORT, () => {
    console.log(`Listening to port ${PORT}!`);
    connectDB();
});