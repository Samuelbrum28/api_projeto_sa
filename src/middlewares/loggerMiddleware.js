const loggerMiddleware = (req, res, next) => {
  const agora = new Date().toISOString();
  console.log(`[${agora}] ${req.method} ${req.url}`);
  next();
};

module.exports = loggerMiddleware;
