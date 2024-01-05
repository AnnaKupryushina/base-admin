import { Configuration } from 'webpack';
//import path from 'path';

import { BuildOptions } from './types/config';

export function buildResolvers(options: BuildOptions): Configuration['resolve'] {
	return {
		extensions: ['.tsx', '.ts', '.js', '.scss'],
		preferAbsolute: true,
		modules: [options.paths.src, 'node_modules'],
		mainFiles: ['index'],
		// alias: {
		// 	'@': path.resolve(__dirname, 'src'),
		// 	'shared': path.resolve(__dirname, 'src', 'shared'),
		// 	'@entities': path.resolve(__dirname, 'src', 'entities'),
		// 	'features': path.resolve(__dirname, 'src', 'features'),
		// 	'widgets': path.resolve(__dirname, 'src', 'widgets'),
		// },
	};
}
