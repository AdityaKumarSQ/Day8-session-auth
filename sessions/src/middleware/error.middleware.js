const errorHandler = (err, req, res, next) => {
  // 1. Default status code & message extract karna
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal Server Error";

  // 2. Mongoose Invalid ObjectId (CastError) handle karna
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  // 3. MongoDB Duplicate Key Error (E11000) handle karna
  if (err.code === 11000) {
    statusCode = 409; // Conflict
    const field = Object.keys(err.keyValue || {})[0];
    message = field
      ? `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`
      : "Duplicate field value entered";
  }

  // 4. Mongoose ValidationError handle karna
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }

  // 5. Internal server logs (debugging ke liye full error console par rakhein)
  console.error("Error:", err);

  // 6. Unexpected 500 errors ki sensitive details client se hide karna
  const isProduction = process.env.NODE_ENV === "production";
  if (statusCode === 500 && isProduction) {
    message = "Something went wrong on the server";
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Stack trace sirf development mode mein bhejein
    ...(isProduction ? {} : { stack: err.stack }),
  });
};

module.exports=errorHandler;