import express from "express";

const app = express();
const PORT = 8080;

app.use(express.json());

app.get("/", (req, res) => {
  console.log("Request Received on the Server");
  res.json("Hello");
});

app.listen(PORT, () => {
  console.log("Server Running on PORT");
});
