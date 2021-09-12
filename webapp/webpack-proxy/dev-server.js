const { createProxyConfig } = require('./proxy-config');

function devServer(configFunction) {
  const config = configFunction();
  config.proxy = createProxyConfig();

  config.before = function (app, server, compiler) {
    require('./setup-server')(app);
  }

  return (proxy, allowedHost) => {
    return config;
  }
};

module.exports = {
  devServer
};
