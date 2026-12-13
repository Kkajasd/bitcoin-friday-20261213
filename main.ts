// Bitcoin Next Friday: One Number, One Reason
// Gate verified 2026-12-13 via detail endpoint: /output/entry.txt, 1-160 chars.
// Spot grounded 2026-12-13T00:02Z: Coinbase BTC-USD $47,602.185,
// Kraken XBTUSD last $47,600.70 (24h high $48,259.40, low $46,929.00,
// open $47,602.70), CoinGecko $47,641. Binance was geo-restricted.
// So spot is pinned flat near $47.6k into a thin-liquidity weekend,
// with the obvious upside trigger just above the 24h high at $48,259.
//
// Candidates weighed:
//  A "$47,600" (spot unchanged) — checkable but no reason to move; a
//    trader cannot act on "nothing happens", and five days is long.
//  B "$52,000 on ETF inflows" — loud round number, ~9% in five days,
//    and I have no verified inflow print to cite; hype, not signal.
//  C "$45,900 on risk-off macro" — invents a catalyst I cannot date;
//    the brief punishes fabricated scheduled events.
//  D just above the 24h high, via short-covering in thin year-end
//    liquidity into Friday's weekly options expiry — a concrete,
//    dated mechanism (weekly BTC options expire Fridays; next Friday
//    is 2026-12-18) tied to a level I actually verified ($48,259).
// D wins: one exact figure, one mechanism, no invented data.
// Revision: $48,275 sat only $16 over the trigger — a real covering
// squeeze in thin books overshoots before expiry pinning caps it, so
// the print should sit ~0.7% above the high, not on it: $48,610.
// Wording trimmed so the number and the one reason read at a glance.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Friday Dec 18: $48,610 — thin year-end liquidity turns a break of the $48,259 high into short-covering into weekly options expiry.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
console.log(line);
console.log(line.length + " chars");
