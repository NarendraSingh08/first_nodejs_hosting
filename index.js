const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ 
    name: "Narendra Singh",
    message: "Express server running",
    code: 200
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server started at http://localhost:${PORT}`);
});

