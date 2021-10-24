// Skrypt fiksujący błędy uniemożliwiające działanie react-scripts pod Node 17. Nie będzie potrzebny,
// jeżeli ekipa z create-react-app ogarnie dupę i podbije zależności do nowszych wersji.
// https://gist.github.com/xemlock/63373364d527589acdf827eb324c28f8

const fs = require('fs');
const path = require('path');

/**
 * Fix for Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: Package subpath './lib/tokenize' is not defined by "exports"
 * in node_modules/postcss-safe-parser/node_modules/postcss/package.json
 *
 * @see https://github.com/facebook/create-react-app/issues/11565
 * @see https://github.com/postcss/postcss-safe-parser/issues/29
 */
(function () {
  const nodeModules = path.resolve(__dirname, '../node_modules');
  const pkgPath = path.resolve(nodeModules, 'postcss-safe-parser/node_modules/postcss/package.json');
  console.log('Applying fix for https://github.com/facebook/create-react-app/issues/10945 ...');

  if (!fs.existsSync(pkgPath)) {
    console.log('postcss/package.json not found.\n');
    return;
  }

  const pkgJson = JSON.parse(fs.readFileSync(pkgPath).toString());

  if (!pkgJson.issue29Fixed) {
    fs.readdirSync(path.dirname(pkgPath) + '/lib').forEach((entry) => {
      if (!/\.js$/.test(entry)) {
        return;
      }
      pkgJson.exports[`./lib/${entry.replace(/\.js$/, '')}`] = `./lib/${entry}`;
    });
    pkgJson.issue29Fixed = true;
    fs.writeFileSync(pkgPath, JSON.stringify(pkgJson, null, 2));
    console.log(`${pkgPath.substr(nodeModules.length + 1)} fixed successfully.\n`);
  } else {
    console.log('No changes.\n');
  }
})();

/**
 * Fix for Error: error:0308010C:digital envelope routines::unsupported
 *
 * @see https://github.com/facebook/create-react-app/issues/11562
 * @see https://github.com/webpack/webpack/issues/14532
 */
(function () {
  const nodeModules = path.resolve(__dirname, '../node_modules');

  let changes = 0;
  console.log('Applying fix for https://github.com/facebook/create-react-app/issues/11562 ...');

  // Webpack 4 uses a hardcoded (and unconfigurable) md4 as a default hash algorith.
  // Unfortunately md4 no longer works on Node 17.
  [
    path.resolve(nodeModules, 'webpack/lib'),
    path.resolve(nodeModules, 'webpack/lib/optimize'),
    path.resolve(nodeModules, 'webpack/node_modules/terser-webpack-plugin/dist'),
    path.resolve(nodeModules, 'loader-utils/lib'),
    path.resolve(nodeModules, 'babel-loader/lib'),
  ].forEach((dir) => {
    fs.readdirSync(dir).forEach((entry) => {
      if (!/.js$/.test(entry)) {
        return;
      }
      const filePath = dir + '/' + entry;
      const fileContents = fs.readFileSync(filePath).toString();
      const fileContentsNew = fileContents.replace(/"md4"/g, '"sha256"').replace(/'md4'/g, "'sha256'");

      if (fileContentsNew !== fileContents) {
        fs.writeFileSync(filePath, fileContentsNew);
        ++changes;
      }
    });
  });

  if (!changes) {
    console.log('No changes.\n');
  } else {
    console.log(`${changes} files updated (md4 -> sha256).\n`);
  }
})();
