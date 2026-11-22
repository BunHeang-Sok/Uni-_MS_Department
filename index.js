require("dotenv").config();
const express = require("express");

const app = express();

const departmentRoute = require("./routes/departmentRoute");

app.use(express.json());
departmentRoute(app);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port​​ ${port}`));
