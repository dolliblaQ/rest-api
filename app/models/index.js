const dbConfig = require("../config/db.config.js");

const mongoose = require("mongoose");
mongoose.Promise = global.Promise;

const db = {};
db.mongoose = mongoose;
db.url = dbConfig.url;
db.tutorials = require("./tutorial.model.js")(mongoose);

module.exports = db;

# updated 2021-11-19T10:02:32

# updated 2022-07-15T14:14:38

# updated 2023-10-11T14:27:24

# updated 2021-02-26T03:31:25

# updated 2021-03-11T20:51:30

# updated 2023-06-25T05:10:13

# updated 2022-01-14T10:00:40

# updated 2021-12-07T15:17:48
