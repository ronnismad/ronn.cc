# IELTS access codes

The standalone local generator signs its existing ES256 envelope with one extra
claim, `purpose: "ielts-short-code"`. It POSTs the signed envelope to
`/english/tests/api/access/issue` as JSON `{ "token": "…" }` and gives the student
only the returned ten-character `code`. The browser opens the generator as a
local file; send the request with `credentials: "omit"`. CORS is granted to
opaque origins (`Origin: null`), not to arbitrary named origins; the signed
purpose claim is the authorization, not the origin. Keep the private signing
key and the generator's key bundle entirely outside the website repository.

The shorter code is case-insensitive and preserves the signed scope and expiry.
Issuance is idempotent for a given signed envelope. Legacy signed student codes
still work. The Worker keeps the signed envelope in a private SQLite-backed
Durable Object, which removes expired records during daily cleanup. Issuance and
redemption have separate connection-based rate limits. No additional secret or
external database is needed; deploy the Worker and Durable Object migration
before using the updated local generator.

Make a separate updated copy of the existing generator with Node 24:

```sh
node tools/update-ielts-generator.mjs "Create IELTS access codes.html"
```

Pass the actual HTML path if it is in another folder. Open the new
`Create IELTS access codes - short codes.html` in your browser after deployment.
Load the same owner key file as before. The updater does not open any key files,
overwrite the original HTML, or send data over the network.

From the repository root, run the complete Node 24 suite with:

```sh
node --test worker/tests/*.test.mjs
```
