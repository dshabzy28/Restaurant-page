const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.js',

  output: {
    filename: 'main.js',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
    devtool: "eval-source-map",
  devServer: {
    watchFiles: ["./src/index.html"],
  },
   module: {
    rules: [
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
      {
      test: /\.(png|jpe?g|gif|svg)$/i, // <- handles PNG, JPG, GIF, SVG
      type: 'asset/resource',          // <- tells Webpack to treat it as a file
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html',
    }),
  ],

  mode: 'development',
};
