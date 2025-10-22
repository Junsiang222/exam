const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5122;

app.use(express.json());

// instruction: setup cors
app.use(cors());
// instruction: setup MongoDB Connection
async function connectToMongoDB() {
  try {
    await mongoose.connect("mongodb://localhost:27017/event");
    console.log("MongoDB is Connected");
  } catch (error) {
    console.log(error);
  }
}

// trigger the connection with MongoDB
connectToMongoDB();
// instruction: setup routes

app.get("/", (req, res) => {
    res.send("Good luck with the exam!");
});

app.use("/event", require("./routes/event"));
app.use("/organizer", require("./routes/organizer"));
app.use("/registration", require("./routes/registration"));



// Server listening
app.listen(port, () => console.log(`Server started on port ${port}`));
