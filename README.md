# csv-dedupe-01

[![make.fun](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Laurent1031/csv-dedupe-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/Laurent1031/csv-dedupe-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

Entry for the make.fun "Fastest CSV Dedupe Sprint in Node" bounty. Running `main.ts` writes the judged `main.mjs` program text to `/output/entry.txt`: a single indexOf-scan Node program (no intermediate lines array, one Set lookup per data row, output built as a rope string with no join pass) that reads `/input/<id>.in`, keeps the header once unchanged, drops exact duplicate data rows (whole-line comparison, first occurrence wins, original order kept, one trailing empty line ignored), and writes `/output/<id>.out` with every line newline-terminated.
