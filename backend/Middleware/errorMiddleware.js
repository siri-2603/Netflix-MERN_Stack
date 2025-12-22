const errorHandler = (err,req,res,next) => {
  let statusCode = res.statusCode == 200 ? 500 : res.statusCode;
  let message = err.message;

  if(err.name == "CastError" && err.kind == "ObjectID") {
    statusCode = 404;
    message = `Resource Not Found`
  }

  res.status(statusCode).json({message});
  next();
}

const notFound = (req,res,next) => {
  const err = new Error(`Invalid Page Request`);
  res.status(404);
  next(err); 
}

export {errorHandler,notFound}