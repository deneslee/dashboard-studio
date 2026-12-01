---
id: T06
status: planned
depends: [T01]
---

# Provide semantic tokens and shared plugin messages

Generate CSS variables, semantic TS names and the Mantine theme from DTCG input. Compile namespaced app and plugin messages through a shared Paraglide project. Exercise both on a Mantine control and a fixture plugin label and expose only public imports.

## Verification

Build two locales and switch between them. The rendered control and a plugin manifest label both change. Exercise light/dark and density combinations. Reject a duplicate message key and a raw style value outside packages/ui.

Run generation before consumers typecheck. Start from a clean checkout, compare repeated token builds byte for byte, and verify editing only a plugin locale file invalidates generation. An unknown message ID must fail typechecking. Switching locale updates mounted UI.

[Slice specification](../spec.md)
