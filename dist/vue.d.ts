import type { CoffeeLoader, CoffeeLoaderOptions } from './index';
export { CoffeeLoader };
export declare function useCoffeeLoader(options?: CoffeeLoaderOptions): () => CoffeeLoader;
export declare const CoffeeLoaderModal: import('vue').DefineComponent<{ open?: boolean; progress?: number; options?: CoffeeLoaderOptions }>;
export default CoffeeLoaderModal;
