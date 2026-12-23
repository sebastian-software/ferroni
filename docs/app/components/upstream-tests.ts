/** Upstream UTF-8 test files and their case counts, from the compatibility guide's parity table. */
export const UPSTREAM_UTF8 = [
  { label: "test_utf8.c", cases: 1554 },
  { label: "test_back.c", cases: 1225 },
  { label: "test_syntax.c", cases: 144 },
  { label: "test_options.c and test_regset.c", cases: 51 },
];
export const SCANNER_CASES = 15;
/** The `unsafe` sites scripts/count-unsafe.sh counts in src/; ADR-002 states the policy. */
export const UNSAFE_SITES = 10;
export const counted = (cases: number) => cases.toLocaleString("en-US");
/** Every upstream UTF-8 case, all of which Ferroni passes: "2,974". */
export const upstreamCases = counted(UPSTREAM_UTF8.reduce((total, file) => total + file.cases, 0));
