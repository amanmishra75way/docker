import express from "express";

const App = express();

App.use("/", (req, res) => {
  res.json({ success: "true", message: "Working fine" });
});

const port = process.env.PORT || 5000;
App.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
