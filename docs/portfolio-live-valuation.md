# Live portfolio valuation

The server reprices returns, the Bitcoin comparison and current allocation using Kraken quotes and the accepted release's spot and USD cash weights. The browser refreshes the percentage snapshot every 15 seconds and updates the title from the YTD return. Current allocation also displays live quotes from Kraken's public ticker. The portfolio API serves rounded percentages and valuation status. Execution prices and the release's valuation inputs stay private.

The original ledger marks are prepared once per accepted release in `portfolio_public_valuation_bases`. This server-side collection holds the release ID, valuation date and market marks. Preparing a basis verifies that the workspace matches the published performance and allocation.

With an administrator connection supplied through the environment, run the preparation command first without `--apply` to verify it, then with `--apply` to store the basis:

```sh
node --env-file=/path/to/admin.env --import tsx src/lib/btc-portfolio/cli-prepare-live-valuation.ts --database=blueprint_dev --apply
```

Use `--database=blueprint_prod` for the production release. Prepare a new basis after publishing a new holdings release. Unsupported assets, margin positions, non-USD cash or mismatched/unreconciled inputs retain the saved snapshot with delayed status. Public runtime access only needs read access to the basis collection; no private workspace access is required.

Each calculation uses the original accepted endpoint and relative allocation, then applies current price ratios. USD cash stays constant. Portfolio and benchmark endpoints advance together only when every required price is valid and fresh. Provisional endpoints are replaced, preserving accepted historical points. Failed price requests retain the last successful live snapshot where available, with delayed status and its actual valuation time; the successful API check time remains separate.

This tracks market movement on the latest recorded holdings. Trades, deposits, withdrawals, financing and newly closed prop results require a new accepted holdings release. It does not connect a private exchange account or import new activity. Missing daily history between the release and the live endpoint is not invented. Social image generation continues to use the accepted release, avoiding a new permanent image for every tick.

To roll back a holdings release, restore the previous accepted release with its existing valuation basis. Keep the current application version in place so private valuation inputs stay on the server.
