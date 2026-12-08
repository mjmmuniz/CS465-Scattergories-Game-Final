/*
import cors from 'cors';
const express = require("express");
const connectToDatabase = require("./database");
*/
const cors = require('cors')
const express = require('express');
const connectToDatabase = require('./database');
const path = require('path');

//require("dotenv").config({ path: require("path").resolve(__dirname, "../.env"), quiet: true });
require('dotenv').config({ path: path.resolve(__dirname, '../.env'), quiet: true });

const app = express();

app.use(cors({
	origin: 'http://localhost:5173'
}));
app.use(express.json());

let database;

app.get("/", (req, res) => {
    res.send("Welcome to Scattegories! You are ONLINE.");
});

app.get("/categories", async (req, res) => {
    try {
        const categories = await database
            .collection("categories")
            .find({})
            .toArray();

	// testing connection
        //console.log("Categories found:", categories.length);
        //console.log("Category data:", categories);

        res.json(categories);

    } catch (error) {
	    console.error("Could not retrieve categories :(", error);
	    
	    res.status(500).json({ error: "Could not retrieve categories" });
    }
});

async function startServer() {
    try {
        database = await connectToDatabase();

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (error) {
	    console.error("The server could not be started.");
    }
}

startServer();

