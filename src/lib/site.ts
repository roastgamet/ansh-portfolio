// Single source of truth for the site owner's name.
// Update here — Navbar, Footer, and About all read from this.
export const SITE_NAME = "Ansh Prabhakar";
export const SITE_FIRST_NAME = SITE_NAME.split(" ")[0];

export const AVAILABLE = true;
export const STARTING_PRICE = 30000;

export function formatPrice(amount: number): string {
	return `₹${amount.toLocaleString("en-IN")}`;
}
