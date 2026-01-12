require("dotenv").config();
const app = require("./src/app");
const initDB = require("./src/db/init");

initDB().then(() => {
  app.listen(process.env.PORT, () =>
    console.log(`Server running on port http://localhost/${process.env.PORT}`)
  );
});
