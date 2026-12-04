export type Drink = 'espresso' | 'lungo' | 'cappuccino';
export type LoaderState = 'idle' | 'brewing' | 'ready' | 'hiding' | 'destroyed';
export type LoaderEvent = 'show' | 'progress' | 'complete' | 'hide';

export interface CoffeeLoaderColors {
  /** Couleur principale (défaut : vert Litha #165C2E) */
  primary?: string;
  /** Couleur d'accent (défaut : orange Litha #EC971F) */
  accent?: string;
  /** Corps de la machine */
  machine?: string;
  /** Fond de la modale */
  background?: string;
  /** Texte de la modale */
  text?: string;
  /** Voile derrière la modale */
  overlay?: string;
}

export interface CoffeeLoaderOptions {
  drink?: Drink;
  /** La machine évolue de 1905 à aujourd'hui avec la progression (défaut true) */
  evolution?: boolean;
  locale?: 'fr' | 'en';
  title?: string | null;
  readyTitle?: string | null;
  readyMessage?: string | null;
  closeLabel?: string | null;
  /** Nom accessible de la barre de progression */
  label?: string | null;
  /** true = messages humoristiques, false = aucun, ou votre liste */
  messages?: boolean | string[];
  messageInterval?: number;
  showPercent?: boolean;
  /** Ferme automatiquement après complete() (défaut true) */
  autoClose?: boolean;
  closeDelay?: number;
  /** Autorise Échap / clic sur le voile pendant le chargement */
  dismissible?: boolean;
  /** Son activé au départ (défaut false) */
  sound?: boolean;
  /** Affiche un bouton 🔇/🔊 dans la modale */
  soundToggle?: boolean;
  theme?: 'auto' | 'light' | 'dark';
  colors?: CoffeeLoaderColors;
  reducedMotion?: 'auto' | 'always' | 'never';
  container?: HTMLElement | null;
  zIndex?: number;
  /** Rend le reste de la page inerte pendant le chargement (défaut true) */
  inertBackground?: boolean;
  lockScroll?: boolean;
  /** Nonce CSP pour la balise <style> injectée */
  nonce?: string | null;
}

export declare const DRINKS: Record<Drink, unknown>;

export declare class CoffeeLoader {
  constructor(options?: CoffeeLoaderOptions);
  readonly options: CoffeeLoaderOptions;
  readonly state: LoaderState;
  readonly isVisible: boolean;
  /** null en mode indéterminé */
  readonly progress: number | null;
  readonly soundEnabled: boolean;
  show(opts?: { progress?: number; drink?: Drink }): this;
  setProgress(value: number | null): this;
  setMessage(text: string): this;
  setDrink(drink: Drink): this;
  setOptions(options: Partial<CoffeeLoaderOptions>): this;
  setSound(on: boolean): this;
  complete(): Promise<void>;
  hide(): Promise<void>;
  destroy(): void;
  on(event: 'progress', fn: (value: number, loader: CoffeeLoader) => void): () => void;
  on(event: LoaderEvent, fn: (detail: unknown, loader: CoffeeLoader) => void): () => void;
  off(event: LoaderEvent, fn: (...args: any[]) => void): this;
  static wrap<T>(
    task: Promise<T> | ((loader: CoffeeLoader) => Promise<T>),
    options?: CoffeeLoaderOptions
  ): Promise<T>;
  static wrap<T extends readonly unknown[]>(
    task: [...{ [K in keyof T]: Promise<T[K]> }],
    options?: CoffeeLoaderOptions
  ): Promise<T>;
}

export declare function createLoader(options?: CoffeeLoaderOptions): CoffeeLoader;
export default CoffeeLoader;
