import { useEffect, useRef } from 'react';
import { CoffeeLoader } from './index.js';

export { CoffeeLoader };

/** Hook : retourne une fonction qui donne l'instance (créée à la demande, détruite au démontage). */
export function useCoffeeLoader(options) {
  const ref = useRef(null);
  useEffect(() => () => { ref.current?.destroy(); ref.current = null; }, []);
  return () => {
    if (!ref.current) ref.current = new CoffeeLoader(options);
    return ref.current;
  };
}

/**
 * Composant déclaratif : <CoffeeLoaderModal open={loading} progress={pct} drink="cappuccino" />
 * Quand `open` repasse à false, le verre se termine puis la modale se ferme.
 */
export function CoffeeLoaderModal({ open, progress, onHidden, ...options }) {
  const ref = useRef(null);
  const onHiddenRef = useRef(onHidden);
  onHiddenRef.current = onHidden;

  useEffect(() => {
    ref.current = new CoffeeLoader(options);
    return () => { ref.current?.destroy(); ref.current = null; };
    // options lues au montage ; utilisez `key` pour recréer le composant
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const l = ref.current;
    if (!l) return;
    if (open) l.show(typeof progress === 'number' ? { progress } : {});
    else if (l.isVisible) l.complete().then(() => onHiddenRef.current?.());
  }, [open]);

  useEffect(() => {
    if (open && typeof progress === 'number') ref.current?.setProgress(progress);
  }, [open, progress]);

  return null;
}

export default CoffeeLoaderModal;
