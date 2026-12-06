const CopyPlugin = require("copy-webpack-plugin");
const path = require("path");

module.exports = {
  mode: "development",
  devtool: "inline-source-map",
  bail: true,
  entry: {
    background: "./src/background.ts",
    options: "./src/options.ts",
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  resolve: {
    extensions: [".tsx", ".ts", ".js"],
  },
  output: {
    filename: "[name].js",
    path: path.resolve("dist"),
    clean: true,
  },
  plugins: [
    new CopyPlugin({
      patterns: [
        "_locales/**/*",
        "assets/icons/**/*",
        "manifest.json",
        {
          from: "**/*.html",
          context: "src",
        },
      ],
    }),
  ],
};
