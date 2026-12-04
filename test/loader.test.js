// @vitest-environment jsdom
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { CoffeeLoader, createLoader } from '../src/index.js';

const overlay = () => document.querySelector('.lep-overlay');
const bar = () => document.querySelector('[role="progressbar"]');

beforeEach(() => {
  vi.useFakeTimers();
  document.body.innerHTML = '<main><button id="trigger">go</button></main>';
});
afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
});

describe('CoffeeLoader', () => {
  it('affiche une modale accessible', () => {
    const l = new CoffeeLoader().show();
    const dialog = document.querySelector('[role="dialog"]');
    expect(dialog).toBeTruthy();
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    const title = document.getElementById(dialog.getAttribute('aria-labelledby'));
    expect(title.textContent).toMatch(/préparation/);
    expect(l.isVisible).toBe(true);
    expect(l.state).toBe('brewing');
    expect(document.getElementById('litha-espresso-pour-styles')).toBeTruthy();
  });

  it('mode indéterminé : pas de aria-valuenow, le verre se remplit sans jamais déborder', () => {
    const l = new CoffeeLoader().show();
    expect(bar().hasAttribute('aria-valuenow')).toBe(false);
    expect(overlay().classList.contains('lep-indet')).toBe(true);
    vi.advanceTimersByTime(120_000);
    const scale = parseFloat(document.querySelector('.lep-liquid').style.transform.match(/scaleY\(([\d.]+)\)/)[1]);
    expect(scale).toBeGreaterThan(0.8);
    expect(scale).toBeLessThanOrEqual(0.85);
    expect(l.progress).toBeNull();
  });

  it('setProgress met à jour la barre et borne la valeur entre 0 et 100', () => {
    const l = new CoffeeLoader().show({ progress: 10 });
    expect(bar().getAttribute('aria-valuenow')).toBe('10');
    l.setProgress(42.4);
    expect(bar().getAttribute('aria-valuenow')).toBe('42');
    l.setProgress(250);
    expect(l.progress).toBe(100);
    l.setProgress(-5);
    expect(l.progress).toBe(0);
    l.setProgress('abc');
    expect(l.progress).toBe(0);
    l.setProgress(null);
    expect(bar().hasAttribute('aria-valuenow')).toBe(false);
  });

  it('complete() affiche le café prêt puis ferme et résout la promesse', async () => {
    const onComplete = vi.fn();
    const onHide = vi.fn();
    const l = new CoffeeLoader({ closeDelay: 500 });
    l.on('complete', onComplete);
    l.on('hide', onHide);
    l.show();
    const done = l.complete();
    expect(l.state).toBe('ready');
    expect(overlay().classList.contains('lep-ready')).toBe(true);
    expect(bar().getAttribute('aria-valuenow')).toBe('100');
    expect(onComplete).toHaveBeenCalledOnce();
    await vi.advanceTimersByTimeAsync(1000);
    await done;
    expect(overlay()).toBeNull();
    expect(onHide).toHaveBeenCalledOnce();
  });

  it('autoClose: false affiche un bouton « Déguster » qui ferme', async () => {
    const l = new CoffeeLoader({ autoClose: false }).show();
    const done = l.complete();
    const btn = document.querySelector('.lep-close');
    expect(btn.closest('[hidden]')).toBeNull();
    expect(document.activeElement).toBe(btn);
    btn.click();
    await vi.advanceTimersByTimeAsync(500);
    await done;
    expect(l.isVisible).toBe(false);
  });

  it('rend l’arrière-plan inerte et restaure le focus', async () => {
    const trigger = document.getElementById('trigger');
    trigger.focus();
    const l = new CoffeeLoader().show();
    expect(document.querySelector('main').hasAttribute('inert')).toBe(true);
    expect(document.activeElement.classList.contains('lep-modal')).toBe(true);
    const closed = l.hide();
    await vi.advanceTimersByTimeAsync(500);
    await closed;
    expect(document.querySelector('main').hasAttribute('inert')).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('Échap ne ferme pas par défaut, mais ferme si dismissible', async () => {
    const l = new CoffeeLoader().show();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(l.isVisible).toBe(true);
    l.destroy();
    const l2 = new CoffeeLoader({ dismissible: true }).show();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await vi.advanceTimersByTimeAsync(500);
    expect(l2.isVisible).toBe(false);
  });

  it('personnalisation : couleurs, textes, thème, boisson, mouvement réduit', () => {
    const l = new CoffeeLoader({
      colors: { primary: '#ff0000', accent: '#00ff00' },
      title: 'Patience…', messages: ['Un seul message'], theme: 'dark',
      drink: 'cappuccino', reducedMotion: 'always', locale: 'en',
    }).show();
    const o = overlay();
    expect(o.style.getPropertyValue('--lep-primary')).toBe('#ff0000');
    expect(o.style.getPropertyValue('--lep-accent')).toBe('#00ff00');
    expect(o.classList.contains('lep-dark')).toBe(true);
    expect(o.classList.contains('lep-reduced')).toBe(true);
    expect(document.querySelector('.lep-title').textContent).toBe('Patience…');
    expect(document.querySelector('.lep-msg').textContent).toBe('Un seul message');
    expect(document.querySelectorAll('linearGradient[id^="lep-grad"] stop').length).toBe(5); // cappuccino = 5 couches
    expect(bar().getAttribute('aria-label')).toBe('Loading');
    l.setDrink('espresso');
    expect(document.querySelectorAll('linearGradient[id^="lep-grad"] stop').length).toBe(4);
  });

  it('évolution : la machine passe de 1905 à aujourd’hui avec la progression', async () => {
    const op = () => Array.from(document.querySelectorAll('.lep-era')).map((g) => Number(g.style.opacity));
    const label = () => document.querySelector('.lep-era-label').textContent;
    const l = new CoffeeLoader({ closeDelay: 10 }).show({ progress: 0 });
    expect(op()).toEqual([1, 0, 0, 0]);
    expect(label()).toMatch(/1905/);
    l.setProgress(50);
    expect(label()).toMatch(/1961|2003/);
    l.setProgress(68);
    expect(label()).toMatch(/2003/);
    const done = l.complete();
    expect(op()).toEqual([0, 0, 0, 1]);
    expect(label()).toMatch(/Litha/);
    await vi.advanceTimersByTimeAsync(500);
    await done;
  });

  it('evolution: false affiche uniquement la machine moderne', () => {
    new CoffeeLoader({ evolution: false }).show({ progress: 0 });
    const op = Array.from(document.querySelectorAll('.lep-era')).map((g) => Number(g.style.opacity));
    expect(op).toEqual([0, 0, 0, 1]);
    expect(document.querySelector('.lep-era-label').hidden).toBe(true);
  });

  it('messages: false masque les messages', () => {
    new CoffeeLoader({ messages: false }).show();
    expect(document.querySelector('.lep-msg').hidden).toBe(true);
  });

  it('bouton son : bascule aria-pressed (son désactivé par défaut)', () => {
    const l = new CoffeeLoader({ soundToggle: true }).show();
    const b = document.querySelector('.lep-sound');
    expect(l.soundEnabled).toBe(false);
    expect(b.getAttribute('aria-pressed')).toBe('false');
    b.click();
    expect(l.soundEnabled).toBe(true);
    expect(b.getAttribute('aria-pressed')).toBe('true');
  });

  it('show() est idempotent et destroy() nettoie tout', () => {
    const l = createLoader();
    l.show(); l.show(); l.show();
    expect(document.querySelectorAll('.lep-overlay').length).toBe(1);
    l.destroy();
    expect(document.querySelectorAll('.lep-overlay').length).toBe(0);
    expect(document.querySelector('main').hasAttribute('inert')).toBe(false);
  });

  it('peut être réaffiché après fermeture', async () => {
    const l = new CoffeeLoader();
    l.show();
    await vi.advanceTimersByTimeAsync(0);
    const p = l.hide();
    await vi.advanceTimersByTimeAsync(500);
    await p;
    l.show({ progress: 30 });
    expect(l.isVisible).toBe(true);
    expect(bar().getAttribute('aria-valuenow')).toBe('30');
  });

  it('wrap() avec un tableau : progression réelle puis résultat', async () => {
    const values = [];
    let resolveA; let resolveB;
    const a = new Promise((r) => { resolveA = r; });
    const b = new Promise((r) => { resolveB = r; });
    const out = CoffeeLoader.wrap([a, b], { closeDelay: 10 });
    expect(bar().getAttribute('aria-valuenow')).toBe('0');
    resolveA('A');
    await vi.advanceTimersByTimeAsync(0);
    values.push(bar().getAttribute('aria-valuenow'));
    resolveB('B');
    await vi.advanceTimersByTimeAsync(1000);
    expect(await out).toEqual(['A', 'B']);
    expect(values).toEqual(['50']);
    expect(overlay()).toBeNull();
  });

  it('wrap() ferme le loader et propage l’erreur', async () => {
    const out = CoffeeLoader.wrap(Promise.reject(new Error('boom')));
    const assertion = expect(out).rejects.toThrow('boom');
    await vi.advanceTimersByTimeAsync(1000);
    await assertion;
    expect(overlay()).toBeNull();
  });
});
