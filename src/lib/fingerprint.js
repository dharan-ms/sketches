import { id } from 'ethers';

/**
 * Tiny use of `ethers`: derive a deterministic keccak-256 fingerprint from the
 * project slug and stamp a short form of it on <html data-build="…">.
 * It has no visual effect; it is handy for spotting which build is deployed.
 */
export const BUILD_FINGERPRINT = id('rocky-the-barbarian/sketchbook');

export function stampBuild() {
  document.documentElement.dataset.build = BUILD_FINGERPRINT.slice(2, 12);
}
