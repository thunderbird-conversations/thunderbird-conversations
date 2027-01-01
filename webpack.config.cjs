// const HtmlWebpackPlugin = require("html-webpack-plugin");
const path = require("path");

const development = process.env.NODE_ENV === "development";
const common = {
  devtool: development ? "source-map" : false,
  mode: "none",
  optimization: {
    minimize: false,
    splitChunks: {
      name: false,
      chunks: "all",
      minChunks: 1,
    },
  },
  resolve: {
    extensions: [".js", ".mjs"],
  },
};

module.exports = [
  {
    ...common,
    entry: "./addon/experiment-api/stub.html",
    output: {
      path: path.resolve(__dirname, "dist", "experiment-api"),
    },
  },
  {
    ...common,
    entry: "./addon/content/standalone.html",
    output: {
      path: path.resolve(__dirname, "dist", "content"),
    },
  },
  {
    ...common,
    entry: "./addon/dev-frame/dev-frame.html",
    output: {
      path: path.resolve(__dirname, "dist-dev-html"),
    },
  },
];
