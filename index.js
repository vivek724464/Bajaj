const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");


const healthRoute = require("./src/routes/healthRoutes");
const bfhlRoute = require("./src/routes/bfhlRoutes");


dotenv.config();


const app = express();

app.use(cors());
app.use(express.json());

app.use("/health", healthRoute);
app.use("/bfhl", bfhlRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
