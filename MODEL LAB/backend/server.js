const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect("mongodb://127.0.0.1:27017/BOOKSTACK")
.then(() => console.log("DB connected"))
.catch(err => console.log("DB error:", err));


const Book = mongoose.model("Book", {
  title: String,
  author: String,
  price: Number
});

app.post("/add", async (req, res) => {
  const { title, author, price } = req.body;

  if (!title || !author || !price)
    return res.send("Fill all fields");

  await Book.create({ title, author, price });
  res.send("Added");
});
app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

app.put("/update", async (req, res) => {
  const { oldTitle, newTitle } = req.body;

  await Book.findOneAndUpdate(
    { title: oldTitle },
    { title: newTitle }
  );

  res.send("Updated");
});


app.delete("/delete/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});


app.listen(5000, () => console.log("Server running on port 5000"));