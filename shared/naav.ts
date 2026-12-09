/**
 * Naav, the cloud computer provider this build uses by default for Boat-compatible
 * cloud desktops. Change NAAV_ORIGIN to the Naav server's public https address;
 * OMB_BOAT_API still overrides the API base at run time.
 */
export const NAAV_ORIGIN = "https://naav.fastlegal.in";
export const NAAV_BOAT_API = `${NAAV_ORIGIN}/api/v1`;
export const NAAV_KEYS_URL = `${NAAV_ORIGIN}/app#keys`;
/** Naav API keys; Boat's own prefixes are still accepted so Boat-compatible keys keep working. */
export const NAAV_KEY_SHAPE = /^(nv_live|boat|box)_/;
