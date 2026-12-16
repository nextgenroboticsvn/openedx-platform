const TerserPlugin = require('terser-webpack-plugin');
const configs = require('../../webpack.prod.config.js');

configs.parallelism = 1;
for (const config of configs) {
  if (config.optimization?.minimizer) {
    config.optimization.minimizer = config.optimization.minimizer.map(minimizer => (
      minimizer instanceof TerserPlugin ? new TerserPlugin({ parallel: false }) : minimizer
    ));
  }
}

module.exports = configs;
