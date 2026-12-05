// Shared between the envelope intro and the background-music player.

/**
 * Dispatched synchronously inside the seal's click handler, so audio.play() runs inside the
 * user's click and browsers allow it.
 */
export const INVITATION_OPEN_EVENT = "invitation:open";
