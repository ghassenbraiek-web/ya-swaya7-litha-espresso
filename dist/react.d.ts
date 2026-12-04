import type { CoffeeLoader, CoffeeLoaderOptions } from './index';
export { CoffeeLoader };
export declare function useCoffeeLoader(options?: CoffeeLoaderOptions): () => CoffeeLoader;
export declare function CoffeeLoaderModal(props: CoffeeLoaderOptions & { open: boolean; progress?: number; onHidden?: () => void }): null;
export default CoffeeLoaderModal;
