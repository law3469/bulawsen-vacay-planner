/**
 * A BuLawSen Kinda Vacay Planner — Frontend Configuration
 *
 * Leave API_URL blank to run in instant local/demo mode (saved in localStorage).
 * Once you deploy cloudflare-worker/ to Cloudflare Workers + D1,
 * paste your Worker URL below (e.g. "https://bulawsen-vacay-api.<subdomain>.workers.dev")
 * OR set it in Admin -> Backend.
 */
window.FAMILY_TRIP_CONFIG = {
  APP_TITLE: "A BuLawSen Kinda Vacay Planner",
  API_URL: "https://bulawsen-vacay-api.law3469.workers.dev",
  DEFAULT_FAMILY_PASSCODE: "family2027", // Only used in local/demo mode
  DEFAULT_ADMIN_PIN: "2027"              // Only used in local/demo mode
};
