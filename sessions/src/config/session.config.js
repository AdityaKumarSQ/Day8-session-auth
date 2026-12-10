const session=require("express-session");

const { MongoStore } = require("connect-mongo");

const sessionConfig = session({
  name: "authcore.sid",

  secret: process.env.SESSION_SECRET,

  resave: false,

  saveUninitialized: false,

  store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI,
    collectionName: "sessions",
  }),

  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: Number(process.env.SESSION_MAX_AGE || 86400000),
  },
});

module.exports= sessionConfig;