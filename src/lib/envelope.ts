// Shared between the envelope intro and the background-music player.

/**
 * Dispatched synchronously inside the seal's click handler, so audio.play() runs inside the
 * user's click and browsers allow it.
 */
export const INVITATION_OPEN_EVENT = "invitation:open";

/**
 * Computes the vertical counter-scale applied to envelope floral layers while the scene
 * pulls back from a tall portrait viewport into landscape envelope proportions.
 * Keeps blossoms undistorted and full-sized on mobile without altering desktop scaling.
 */
export function computeEnvelopeFloralCompY(scaleX: number, scaleY: number): number {
  if (!Number.isFinite(scaleX) || !Number.isFinite(scaleY) || scaleX <= 0 || scaleY <= 0) {
    return 1;
  }
  return scaleY < scaleX ? scaleX / scaleY : 1;
}
