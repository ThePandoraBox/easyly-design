# Tile
One app in the signed-in directory: its name, its path in mono, and a status pill.

- Markup: `<a class="ez-tile" href="/farm"><strong>Agriculture</strong><span class="ez-pill">Active</span><small>/farm</small></a>`.
- `.ez-tile-off` (on `surface-alt`, as a `<div>`, not a link) for an app the account cannot reach. The pill says why.
- One login, many apps: the tile list is the first page after sign-in, so keep it scannable. Name and state only, no descriptions.
