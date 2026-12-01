---
id: T07
status: planned
depends: [T02, T06]
---

# Render a static line chart through plugin contracts

Implement the SDK defineReactWidget adapter, conformance helpers and two existing plugins. Parse JSON and CSV in data.static, deliver typed frames by query refId, and render echarts/line with the contributed chart theme. Keep fetch/query ownership in the host.

## Verification

Run testPlugin, testWidget and testDatasource for echarts and data.static as applicable. Exercise malformed data, unequal columns, valid nulls, render/update/unmount and a localized error alongside a healthy sibling after a render failure.

[Slice specification](../spec.md)
