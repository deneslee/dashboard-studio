---
id: T04
status: planned
depends: [T06]
---

# Sign in and open a protected route

Integrate Convex Auth v2 with the Start SPA using the auth research. Create workspace and member tables, a server membership guard, and a fixture member. Mount the basic shell with localized topnav and expanded/hidden sidebar regions, ready for contributed navigation in T08.

## Verification

Start the local backend and built SPA. Sign in, open a protected URL directly, reload, sign out and verify private data clears. Deny a signed-in nonmember on the server.

Use an idempotent development-only seed for the single workspace and owner, editor and viewer memberships. Give a separate signed-in fixture no membership. Check signed-out reads and queries with the old session after sign-out. Verify sidebar navigation in a narrow browser viewport.

[Slice specification](../spec.md)
