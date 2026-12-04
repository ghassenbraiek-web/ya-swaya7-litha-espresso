import { defineComponent, onBeforeUnmount, onMounted, watch } from 'vue';
import { CoffeeLoader } from './index.js';

export { CoffeeLoader };

/** Composable : const getLoader = useCoffeeLoader({ drink: 'lungo' }) */
export function useCoffeeLoader(options) {
  let loader = null;
  onBeforeUnmount(() => { loader?.destroy(); loader = null; });
  return () => {
    if (!loader) loader = new CoffeeLoader(options);
    return loader;
  };
}

/** <CoffeeLoaderModal :open="loading" :progress="pct" :options="{ drink: 'cappuccino' }" @hidden="..." /> */
export const CoffeeLoaderModal = defineComponent({
  name: 'CoffeeLoaderModal',
  props: {
    open: { type: Boolean, default: false },
    progress: { type: Number, default: undefined },
    options: { type: Object, default: () => ({}) },
  },
  emits: ['hidden'],
  setup(props, { emit }) {
    let loader = null;
    const sync = (open) => {
      if (!loader) return;
      if (open) loader.show(typeof props.progress === 'number' ? { progress: props.progress } : {});
      else if (loader.isVisible) loader.complete().then(() => emit('hidden'));
    };
    onMounted(() => {
      loader = new CoffeeLoader(props.options);
      sync(props.open);
    });
    watch(() => props.open, sync);
    watch(() => props.progress, (p) => {
      if (props.open && typeof p === 'number') loader?.setProgress(p);
    });
    onBeforeUnmount(() => { loader?.destroy(); loader = null; });
    return () => null;
  },
});

export default CoffeeLoaderModal;
