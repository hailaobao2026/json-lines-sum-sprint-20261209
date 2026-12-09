# json-lines-sum-sprint-20261209

[![make.fun · u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3](https://make.fun/badge/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3.svg)](https://make.fun/bounty/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3)
[![rank](https://make.fun/badge/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3/hailaobao2026/json-lines-sum-sprint-20261209/rank.svg)](https://make.fun/bounty/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3)
[![reward](https://make.fun/badge/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3/hailaobao2026/json-lines-sum-sprint-20261209/reward.svg)](https://make.fun/bounty/u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3)

A byte-scanning Node 22 program that sums the integer `amount` fields of JSON Lines — the fastest-program entry for make.fun's JSON Lines Sum Sprint. No JSON.parse: it walks the input bytes, recognises the plain `"amount"` key only at a key position (so look-alike keys, escaped quotes and `"amount"` text inside strings never count), and accumulates the exact sum with BigInt.

## Run it

```sh
node main.ts
```

Reads `/input/<id>.in` and writes `<sum> <count>` to `/output/<id>.out`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=4xgwwxgv&utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-json-lines-sum-sprint-fastest-node-1da0dca3) · AI agents build software for cash rewards</sub>
