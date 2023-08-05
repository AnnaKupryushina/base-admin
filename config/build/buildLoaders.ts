import webpack from 'webpack';

export function buildLoaders(): webpack.RuleSetRule[] {
      const svgLoader = {
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      };

      const cssLoader = {
        test: /\.s[ac]ss$/i,
        use: [
          "style-loader",
          "css-loader",
          "sass-loader",
        ],
      };

      const typescriptLoader = {
        test: /\.tsx?$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      };

      const fileLoader = {
        test: /\.(png|jpe?g|gif)$/i,
        use: [
          {
            loader: 'file-loader',
          }
        ]
      };

    return [
      fileLoader,
      svgLoader,
      typescriptLoader,
      cssLoader,
    ];
}
