import { build } from 'esbuild';
import { copyFileSync, mkdirSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { readFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');

const common = { bundle: true, target: 'es2020', legalComments: 'inline', logLevel: 'warning' };

await Promise.all([
  build({ ...common, entryPoints: ['src/index.js'], format: 'esm', outfile: 'dist/litha-espresso-pour.js' }),
  build({ ...common, entryPoints: ['src/index.js'], format: 'cjs', outfile: 'dist/litha-espresso-pour.cjs', footer: { js: 'module.exports = Object.assign(module.exports.default, module.exports);' } }),
  build({ ...common, entryPoints: ['src/index.js'], format: 'iife', globalName: 'LithaEspressoPour', minify: true, outfile: 'dist/litha-espresso-pour.min.js' }),
  build({ ...common, entryPoints: ['src/react.js'], format: 'esm', external: ['react'], outfile: 'dist/react.js' }),
  build({ ...common, entryPoints: ['src/vue.js'], format: 'esm', external: ['vue'], outfile: 'dist/vue.js' }),
]);

copyFileSync('src/index.d.ts', 'dist/index.d.ts');
const adapterTypes = (fw) => `import type { CoffeeLoader, CoffeeLoaderOptions } from './index';
export { CoffeeLoader };
export declare function useCoffeeLoader(options?: CoffeeLoaderOptions): () => CoffeeLoader;
${fw === 'react'
    ? 'export declare function CoffeeLoaderModal(props: CoffeeLoaderOptions & { open: boolean; progress?: number; onHidden?: () => void }): null;'
    : 'export declare const CoffeeLoaderModal: import(\'vue\').DefineComponent<{ open?: boolean; progress?: number; options?: CoffeeLoaderOptions }>;'}
export default CoffeeLoaderModal;
`;
writeFileSync('dist/react.d.ts', adapterTypes('react'));
writeFileSync('dist/vue.d.ts', adapterTypes('vue'));

// La démo embarque sa propre copie : le dossier demo/ est déployable tel quel (GitHub Pages, Netlify…)
copyFileSync('dist/litha-espresso-pour.js', 'demo/litha-espresso-pour.js');

const min = readFileSync('dist/litha-espresso-pour.min.js');
console.log(`✔ build OK — min: ${(statSync('dist/litha-espresso-pour.min.js').size / 1024).toFixed(1)} kB, gzip: ${(gzipSync(min).length / 1024).toFixed(1)} kB`);
