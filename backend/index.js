require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors= require("cors");

const {HoldingsModel} = require("./models/HoldingsModel");
const { PositionsModel} = require("./models/PositionsModel");
const { OrdersModel } = require("./models/OrdersModel");
const authRoutes = require("./routes/auth");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;


const app = express();


app.use(cors());
app.use(bodyParser.json());




app.use("/api/auth", authRoutes);



app.get("/allHoldings", async(req,res) => {
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});
app.get("/allPositions", async(req,res) => {
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
});


app.get("/allOrders", async (req, res) => {
  try {
    let allOrders = await OrdersModel.find({});
    res.json(allOrders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post("/newOrder", async (req, res) => {
  try {
    let newOrder = new OrdersModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      mode: req.body.mode,
    });

    await newOrder.save();
    res.json({ message: "Order saved", order: newOrder });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});




app.listen(PORT, ()=>{

    console.log("App started");
    
    mongoose.connect(uri);
    console.log("DB connected");

});