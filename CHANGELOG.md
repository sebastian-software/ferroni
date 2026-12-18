# Changelog

## [2.10.0](https://github.com/sebastian-software/ferroni/compare/v2.9.2...v2.10.0) (2026-12-18)


### Features

* **docs:** follow the optical reader through the Ferroni homepage ([#520](https://github.com/sebastian-software/ferroni/issues/520)) ([863bd82](https://github.com/sebastian-software/ferroni/commit/863bd8282d306da9e0c7f41ace3adfcb31130420))
* **docs:** present Ferroni with the shared magazine components ([#518](https://github.com/sebastian-software/ferroni/issues/518)) ([32b1e1f](https://github.com/sebastian-software/ferroni/commit/32b1e1fa86f7bd062bfc21632019d15da643799e))

## [2.9.2](https://github.com/sebastian-software/ferroni/compare/v2.9.1...v2.9.2) (2026-12-07)


### Bug Fixes

* **deps:** resolve dependency audit and preserve benchmark evidence ([a163631](https://github.com/sebastian-software/ferroni/commit/a163631f257a6418d01a26628103edb54389c986))
* **deps:** update docs site ([#511](https://github.com/sebastian-software/ferroni/issues/511)) ([d1cdf12](https://github.com/sebastian-software/ferroni/commit/d1cdf1284d4a4a69225bbc7b830e9ee1f362fd2d))
* **deps:** update github actions ([5752cb3](https://github.com/sebastian-software/ferroni/commit/5752cb33f0c4dc6c578c63cd2a839e796d780da1))
* **deps:** update github actions ([76c391a](https://github.com/sebastian-software/ferroni/commit/76c391aa30361dd9b41e3ae0eab8f31b4a1dd2c5))
* **deps:** update shiki benchmark to v4.6.0 ([#514](https://github.com/sebastian-software/ferroni/issues/514)) ([601a9ef](https://github.com/sebastian-software/ferroni/commit/601a9efdb4282e0b8e7c155248b65f3d8380f695))
* **deps:** update toolchain pins ([#515](https://github.com/sebastian-software/ferroni/issues/515)) ([70d390c](https://github.com/sebastian-software/ferroni/commit/70d390cb810fc501cc22201f368b56e8af92fe03))

## [2.9.1](https://github.com/sebastian-software/ferroni/compare/v2.9.0...v2.9.1) (2026-11-26)


### Bug Fixes

* **deps:** update docs site ([#498](https://github.com/sebastian-software/ferroni/issues/498)) ([e920179](https://github.com/sebastian-software/ferroni/commit/e920179976cca29d75923c751107a8503e9c4ce2))
* **deps:** update github actions ([#496](https://github.com/sebastian-software/ferroni/issues/496)) ([c1583ce](https://github.com/sebastian-software/ferroni/commit/c1583cee169fb4b961689bb1c7444e5b37dc3ff4))
* **deps:** update toolchain pins ([#499](https://github.com/sebastian-software/ferroni/issues/499)) ([29e6f45](https://github.com/sebastian-software/ferroni/commit/29e6f457b13a1e7f4ca41fd85268a41e40702f9b))
* **engine:** enforce stack cap in star loops, honor UpdateVar clear, and fix ASCII char-head stepping ([42be73a](https://github.com/sebastian-software/ferroni/commit/42be73a2988de8448cda3aeabcce3c6ff113e4ed))
* **engine:** keep Call limits live and share named-group selection in replace ([6ded64b](https://github.com/sebastian-software/ferroni/commit/6ded64b71a0da0eeff29214ae4a031ab805799f3))
* **engine:** stop backward-search retry at adjrange and key RegSet memo on nest limit ([0f90f61](https://github.com/sebastian-software/ferroni/commit/0f90f615ec257fb3bca62801057b229743dc6052))


### Performance Improvements

* **engine:** compact RegexType, CSR RegSet dispatch, and flat-pool portable DFA ([#504](https://github.com/sebastian-software/ferroni/issues/504)) ([1443db0](https://github.com/sebastian-software/ferroni/commit/1443db0674fde565988d2921ce40cfb79524b6eb))
* **engine:** fix steady-lane regressions from encoding checks, SingleTable, and VM inlining ([#507](https://github.com/sebastian-software/ferroni/issues/507)) ([16ac733](https://github.com/sebastian-software/ferroni/commit/16ac7334a963f9b9de4b750e19a4ad9e69ee685d))
* **engine:** lazy scanner caches, O(S) u16 SingleTable, pre-parsed replace templates, and fast paths ([7ab59f8](https://github.com/sebastian-software/ferroni/commit/7ab59f8434bc28c101bc50c1ea69fdcecd770451))
* **engine:** shrink StackEntry to 32B, inline EncKind, and use AltLazy for AnyCharStar ([#505](https://github.com/sebastian-software/ferroni/issues/505)) ([43f4c07](https://github.com/sebastian-software/ferroni/commit/43f4c07cb23e7cb3b3d2fa09938fd13a74b49712))
* **scanner,replace:** speed up warm scanner searches and growing literal replaces ([#508](https://github.com/sebastian-software/ferroni/issues/508)) ([0785b54](https://github.com/sebastian-software/ferroni/commit/0785b541302c58aa3f8267977f4d5159bdf6354c))

## [2.9.0](https://github.com/sebastian-software/ferroni/compare/v2.8.0...v2.9.0) (2026-11-18)


### Features

* **docs:** adopt shared Ferra theme and Ardo 6 ([#474](https://github.com/sebastian-software/ferroni/issues/474)) ([a355ea7](https://github.com/sebastian-software/ferroni/commit/a355ea732b332566ce5d6f3e64c5143f9ea67a65))
* **docs:** rebuild the homepage on the Monografie page system ([25dc9f8](https://github.com/sebastian-software/ferroni/commit/25dc9f89984e2c5efcf1841bb71017e3a45f96b8))
* **docs:** rebuild the homepage on the Monografie page system ([99467f2](https://github.com/sebastian-software/ferroni/commit/99467f2a72d7a8e1ac45ad7ac7785f40a8a1e9fa))
* **docs:** show documentation sections in the Ferra section rail ([c2ee04d](https://github.com/sebastian-software/ferroni/commit/c2ee04d5f5b2dadf7612b6bd711a0c9312aa5559))
* **docs:** show documentation sections in the Ferra section rail ([19368cd](https://github.com/sebastian-software/ferroni/commit/19368cdac65a961e40c177d01344fdbc19f2dfe5))
* GitHub as the header's mark, on Ardo 6.4 ([#486](https://github.com/sebastian-software/ferroni/issues/486)) ([95641bd](https://github.com/sebastian-software/ferroni/commit/95641bd39be5cc4f5268d26929204b2335e58472))
* report search errors in bulk replacements ([#494](https://github.com/sebastian-software/ferroni/issues/494)) ([ae2c6c1](https://github.com/sebastian-software/ferroni/commit/ae2c6c128f084dac59fd69fa68a2b815ca441e54))


### Bug Fixes

* **docs:** pin ferramenta-family with the Monografie fixes ([cb507a7](https://github.com/sebastian-software/ferroni/commit/cb507a71679995591d68c3663107a3747a0f71d5))
* **docs:** pin ferramenta-family with the Monografie fixes ([837f7e5](https://github.com/sebastian-software/ferroni/commit/837f7e575f80f78230c073fc5a150ee16c340883))
* keep table text off the frame ([#487](https://github.com/sebastian-software/ferroni/issues/487)) ([d6ce246](https://github.com/sebastian-software/ferroni/commit/d6ce2464203934608ab3bdbafbb2c8e032b7e20b))
* **site:** adopt compact code blocks and unframed docs ([#476](https://github.com/sebastian-software/ferroni/issues/476)) ([0cff29d](https://github.com/sebastian-software/ferroni/commit/0cff29de8588766bb3e7916cba051e2f2edf3846))

## [2.8.0](https://github.com/sebastian-software/ferroni/compare/v2.7.2...v2.8.0) (2026-10-26)


### Features

* **scanner:** load prepared Eager records without subset archives ([#471](https://github.com/sebastian-software/ferroni/issues/471)) ([2c7367f](https://github.com/sebastian-software/ferroni/commit/2c7367f08ae7bf9f12e8682ba0c1dd980af92780))

## [2.7.2](https://github.com/sebastian-software/ferroni/compare/v2.7.1...v2.7.2) (2026-10-25)


### Performance Improvements

* **scanner:** share host-owned precompiled archive bytes ([7b91663](https://github.com/sebastian-software/ferroni/commit/7b91663252fb30e757e190e3314eb0d08f715d08))

## [2.7.1](https://github.com/sebastian-software/ferroni/compare/v2.7.0...v2.7.1) (2026-10-25)


### Bug Fixes

* **scanner:** retire inefficient portable prefilters ([#466](https://github.com/sebastian-software/ferroni/issues/466)) ([f1e0955](https://github.com/sebastian-software/ferroni/commit/f1e0955a2e9a9a74c3ee635531fe58c4fef32fd2)), closes [#465](https://github.com/sebastian-software/ferroni/issues/465)

## [2.7.0](https://github.com/sebastian-software/ferroni/compare/v2.6.0...v2.7.0) (2026-10-24)


### Features

* **scanner:** stabilize prepared Eager archives ([077eb7d](https://github.com/sebastian-software/ferroni/commit/077eb7ddb26c3efee20737f0c4ed745d6b5094b1))

## [2.6.0](https://github.com/sebastian-software/ferroni/compare/v2.5.2...v2.6.0) (2026-10-24)


### Features

* add eager acceleration modes and bounded adaptive DFAs ([#455](https://github.com/sebastian-software/ferroni/issues/455)) ([4a6679e](https://github.com/sebastian-software/ferroni/commit/4a6679e6df2cca2ac28238f2a8335b731d8b3d32))
* **scanner:** prototype fork-free prepared Eager groups ([2a80d97](https://github.com/sebastian-software/ferroni/commit/2a80d97d56621e5a1684926031f2e1ed342bf93d))


### Bug Fixes

* **tests:** retain crate docs without prototype features ([0953789](https://github.com/sebastian-software/ferroni/commit/0953789a0a777163c9497478d39166203e410e6e))


### Performance Improvements

* **scanner:** avoid package decode copies and temporary string buffers ([ae9d1c1](https://github.com/sebastian-software/ferroni/commit/ae9d1c155c5f39347ae46409094f83234539a260))
* **scanner:** compact portable Eager images with byte planes ([770e313](https://github.com/sebastian-software/ferroni/commit/770e313fa63c427ae01106bb77906d3c1b0a952a))
* **scanner:** reduce portable Eager loading and add Zstd packages ([#458](https://github.com/sebastian-software/ferroni/issues/458)) ([a00cf15](https://github.com/sebastian-software/ferroni/commit/a00cf155eff90547617a477c59e5a9e7baaac0c7))

## [2.5.2](https://github.com/sebastian-software/ferroni/compare/v2.5.1...v2.5.2) (2026-10-22)


### Bug Fixes

* **scanner:** accept merged class runs as look-behind bodies in archives ([b5c30a4](https://github.com/sebastian-software/ferroni/commit/b5c30a4f26e64dbd07b02e96d35da4a1cdabce45)), closes [#448](https://github.com/sebastian-software/ferroni/issues/448)

## [2.5.1](https://github.com/sebastian-software/ferroni/compare/v2.5.0...v2.5.1) (2026-10-22)


### Performance Improvements

* **scanner:** speed up loading precompiled patterns ([#450](https://github.com/sebastian-software/ferroni/issues/450)) ([a86dadb](https://github.com/sebastian-software/ferroni/commit/a86dadba655e03a04bb54740d2ef3d861206b5c9)), closes [#449](https://github.com/sebastian-software/ferroni/issues/449)

## [2.5.0](https://github.com/sebastian-software/ferroni/compare/v2.4.0...v2.5.0) (2026-10-22)


### Features

* **scanner:** load precompiled patterns into the pattern cache ([b85527d](https://github.com/sebastian-software/ferroni/commit/b85527dae6f2dbbd252a9314d8fd000c41a0bec8)), closes [#444](https://github.com/sebastian-software/ferroni/issues/444)


### Bug Fixes

* **scanner:** gate archive replay tests and document startup reuse ([932f09f](https://github.com/sebastian-software/ferroni/commit/932f09f6df0fe6b6eb28689d336be68a78854949))

## [2.4.0](https://github.com/sebastian-software/ferroni/compare/v2.3.0...v2.4.0) (2026-10-22)


### Features

* execute registered callout and match callbacks ([23f155c](https://github.com/sebastian-software/ferroni/commit/23f155c23636409388b0c1087226f30afa308426))


### Bug Fixes

* initialize scanner cache and correct benchmark docs ([7ae433a](https://github.com/sebastian-software/ferroni/commit/7ae433ad446dcd9ba21de6bb36915abede80f57a))
* reject regsets beyond u16 dispatch capacity ([ecc0fe9](https://github.com/sebastian-software/ferroni/commit/ecc0fe926f0ac90e66156f111d41d0f7688ac683))


### Performance Improvements

* specialize negated byte-class runs ([#441](https://github.com/sebastian-software/ferroni/issues/441)) ([164bb80](https://github.com/sebastian-software/ferroni/commit/164bb809cea91c478fb5614d5c423922fc150197))
* **vm:** skip discarded choices in possessive negated byte runs ([#443](https://github.com/sebastian-software/ferroni/issues/443)) ([727497b](https://github.com/sebastian-software/ferroni/commit/727497bfdfaf10fb3f951a35d5b4cdb0fcfa28a2))

## [2.3.0](https://github.com/sebastian-software/ferroni/compare/v2.2.4...v2.3.0) (2026-10-21)


### Features

* **bench:** track ferrolink's HTML scanning in the corpus and across threads ([#422](https://github.com/sebastian-software/ferroni/issues/422)) ([587381b](https://github.com/sebastian-software/ferroni/commit/587381bea197c7000c5b112c5c47abebd361af79))


### Bug Fixes

* **bench:** give every timed process one environment size ([#423](https://github.com/sebastian-software/ferroni/issues/423)) ([f66a56c](https://github.com/sebastian-software/ferroni/commit/f66a56cbe0d43b6aba440fa1fe2140e4410f338d))
* **compile:** bound the inline expansion of {n,} over non-empty bodies ([#428](https://github.com/sebastian-software/ferroni/issues/428)) ([db5c031](https://github.com/sebastian-software/ferroni/commit/db5c031a2d2bd822711dec13ab93e0a90d7fa4e4))


### Performance Improvements

* **api:** build a regex's seek automaton on the first search that consults it ([#429](https://github.com/sebastian-software/ferroni/issues/429)) ([983d12d](https://github.com/sebastian-software/ferroni/commit/983d12d74e9266609187a4b1372a9c877a9baf25))
* **compile:** build a class's multi-character case folds as C does ([#427](https://github.com/sebastian-software/ferroni/issues/427)) ([0fb7b57](https://github.com/sebastian-software/ferroni/commit/0fb7b5747fbbb4a6ab0e0cd538c9f9367d7056e0)), closes [#419](https://github.com/sebastian-software/ferroni/issues/419)
* **parse:** add code ranges in place, as C does ([#425](https://github.com/sebastian-software/ferroni/issues/425)) ([929b58f](https://github.com/sebastian-software/ferroni/commit/929b58f836a23af8cdd21d24f532fabff418e6ba)), closes [#419](https://github.com/sebastian-software/ferroni/issues/419)

## [2.2.4](https://github.com/sebastian-software/ferroni/compare/v2.2.3...v2.2.4) (2026-10-21)


### Performance Improvements

* **api:** let the seek gate decide when find consults the seek ([#418](https://github.com/sebastian-software/ferroni/issues/418)) ([c5fdd3e](https://github.com/sebastian-software/ferroni/commit/c5fdd3ec41808ad34801ac9da295773698651c4f))
* **api:** slice str matches in as_str instead of validating them ([#420](https://github.com/sebastian-software/ferroni/issues/420)) ([c5fc87f](https://github.com/sebastian-software/ferroni/commit/c5fc87f2b2e64ed8d2e85c9b6db4460e09b60944))
* **api:** stop capture searches from writing shared state per match ([#417](https://github.com/sebastian-software/ferroni/issues/417)) ([1d6e4e7](https://github.com/sebastian-software/ferroni/commit/1d6e4e72c01b33d2ceac75e15ea33e522e6c0626))

## [2.2.3](https://github.com/sebastian-software/ferroni/compare/v2.2.2...v2.2.3) (2026-10-18)


### Performance Improvements

* **scanner:** hoist candidate-walk byte bounds ([#415](https://github.com/sebastian-software/ferroni/issues/415)) ([3a1b53b](https://github.com/sebastian-software/ferroni/commit/3a1b53bf0810de08f0a81c10dc9dd734bd6e6d0f))

## [2.2.2](https://github.com/sebastian-software/ferroni/compare/v2.2.1...v2.2.2) (2026-10-16)


### Performance Improvements

* **scanner:** record DFA match states out of line ([86d5604](https://github.com/sebastian-software/ferroni/commit/86d56043b89518678a4e83fffd59f774ce699eae))

## [2.2.1](https://github.com/sebastian-software/ferroni/compare/v2.2.0...v2.2.1) (2026-10-15)


### Bug Fixes

* **bench:** keep retained evidence valid across a release version bump ([#397](https://github.com/sebastian-software/ferroni/issues/397)) ([afcefda](https://github.com/sebastian-software/ferroni/commit/afcefda1574740d1587d7c20c83dbcbb8e725917))


### Performance Improvements

* **api:** keep one search state across an iterator's searches ([#400](https://github.com/sebastian-software/ferroni/issues/400)) ([1c8d45f](https://github.com/sebastian-software/ferroni/commit/1c8d45f57677ddd9f52bd45c75297c113ceb9bd6))
* **regexec:** answer anchored captures without the search wrappers ([#399](https://github.com/sebastian-software/ferroni/issues/399)) ([1f2d2e1](https://github.com/sebastian-software/ferroni/commit/1f2d2e12e6a8b04888c69e01cae5b1c3219c5c26))
* **regexec:** inline map_search's character loop again ([#396](https://github.com/sebastian-software/ferroni/issues/396)) ([29d37cf](https://github.com/sebastian-software/ferroni/commit/29d37cfef03eddcc6e7cbfa2b8f3e24fe3162520))

## [2.2.0](https://github.com/sebastian-software/ferroni/compare/v2.1.3...v2.2.0) (2026-10-15)


### Features

* **api:** build a DFA alongside a single regex with RegexBuilder::dfa ([#367](https://github.com/sebastian-software/ferroni/issues/367)) ([3a463c7](https://github.com/sebastian-software/ferroni/commit/3a463c70bb32b28ba585e5c6ec30c23e1d768536))
* **bench:** add source-backed regex comparison corpus ([8351c44](https://github.com/sebastian-software/ferroni/commit/8351c44049e8b382b67d7c97398d7f7a8593d183))
* **bench:** compare regexr and source-backed tokenizer workloads ([508a30a](https://github.com/sebastian-software/ferroni/commit/508a30a10f1fbaa2656de76699fcfc71f2760572))
* **bench:** publish verified Blacksmith regex results ([28e54a0](https://github.com/sebastian-software/ferroni/commit/28e54a0e05d2677e966629a45d21d81014a1ff96))


### Bug Fixes

* **bench:** distinguish standard and error-aware Ferroni APIs ([3f6ce91](https://github.com/sebastian-software/ferroni/commit/3f6ce9160129ad5b554b941d8887483503ea06b7))
* **ci:** reuse registered Blacksmith workflow for comparison ([e27adf6](https://github.com/sebastian-software/ferroni/commit/e27adf6a4c3e9e3b69e56b59c1090599701142be))
* **deps:** update actions/download-artifact action to v8 ([#376](https://github.com/sebastian-software/ferroni/issues/376)) ([4340b2b](https://github.com/sebastian-software/ferroni/commit/4340b2bb08392c62d6bb563e96065075202796a6))
* **deps:** update dependency jdx/mise to v2026.10.10 ([#374](https://github.com/sebastian-software/ferroni/issues/374)) ([2a692ca](https://github.com/sebastian-software/ferroni/commit/2a692ca50e78475ce674737354fdfe401c2ced02))
* **deps:** update dependency lucide-react to v1.55.0 ([94f7fb9](https://github.com/sebastian-software/ferroni/commit/94f7fb9328426bf95e7bfd4e36e83c12ec4a9fb6))
* **deps:** update docs site ([#375](https://github.com/sebastian-software/ferroni/issues/375)) ([bd30ea6](https://github.com/sebastian-software/ferroni/commit/bd30ea6af0f01ffae434a6401acbea5bddf1e8f8))
* **deps:** update github actions ([88b27c1](https://github.com/sebastian-software/ferroni/commit/88b27c12ddaad6f8f411766f6cb39f84fa393d86))
* **regcomp:** compile possessive one-character repeats as C's PUSH/POP loop ([4304395](https://github.com/sebastian-software/ferroni/commit/4304395ac9d68acc8afc99851d47f714e44498df))
* **regexec:** return the longest match only for a compiled FIND_LONGEST ([18dbc76](https://github.com/sebastian-software/ferroni/commit/18dbc76dc8eee7f0ea885ff16ad5b70585965a8e))
* **regexec:** step the character map search over malformed UTF-8 as C does ([a84b15e](https://github.com/sebastian-software/ferroni/commit/a84b15e3ed81d4c3fe6ffeac660965be896682df))
* **scanner:** key the pre-filter's last recorded state by cache clear ([#365](https://github.com/sebastian-software/ferroni/issues/365)) ([f2dee22](https://github.com/sebastian-software/ferroni/commit/f2dee22041a0780ff688e22334413617ec1bd6ca))


### Performance Improvements

* **api:** answer "match" from an exact seek without a retry bound ([#378](https://github.com/sebastian-software/ferroni/issues/378)) ([7794755](https://github.com/sebastian-software/ferroni/commit/7794755a147bf1861833d7d73d174e7381b88089))
* **api:** answer is_match from an under-approximating accept seek ([#387](https://github.com/sebastian-software/ferroni/issues/387)) ([80ff3b4](https://github.com/sebastian-software/ferroni/commit/80ff3b4b73cbcdd02407b34a8422eec1565061ee))
* **api:** reject capture searches with the seek and attempt only the anchored start ([#379](https://github.com/sebastian-software/ferroni/issues/379)) ([e77e68f](https://github.com/sebastian-software/ferroni/commit/e77e68f4c89bee06ae9c6cba26f7aad5cd00ca02))
* **api:** track captures in the first attempt and skip repeated searches after empty matches ([#381](https://github.com/sebastian-software/ferroni/issues/381)) ([01230d3](https://github.com/sebastian-software/ferroni/commit/01230d3a12ee8743a908e9803ad6bd6cf9cfd61b))
* **compile:** cut the cost of Regex::new passes ([#363](https://github.com/sebastian-software/ferroni/issues/363)) ([78fd11c](https://github.com/sebastian-software/ferroni/commit/78fd11c0c2aeae99dd71de6c8deb1e74cba83500))
* **dfa:** keep seeks exact across compiler-made possessive groups ([#383](https://github.com/sebastian-software/ferroni/issues/383)) ([fbba07c](https://github.com/sebastian-software/ferroni/commit/fbba07ce226233c6c1c4f0ce072c935c4043a99e))
* **regcomp:** possessify greedy repeats across optional groups, alternations and end anchors ([#385](https://github.com/sebastian-software/ferroni/issues/385)) ([da2642f](https://github.com/sebastian-software/ferroni/commit/da2642f18d6f752281ed0963bda5d9e5f77edba6))
* **regcomp:** run \X as one instruction and narrow multibyte lead bytes after look-behinds ([#384](https://github.com/sebastian-software/ferroni/issues/384)) ([f1fdcdc](https://github.com/sebastian-software/ferroni/commit/f1fdcdcbb57eadb1357bb1560ad95489b8a62bcd))
* **regcomp:** run bounded single-class repeats as counted loops ([#386](https://github.com/sebastian-software/ferroni/issues/386)) ([f8f0611](https://github.com/sebastian-software/ferroni/commit/f8f06115e01aff9b525821736fd7275f6013149c))
* **regex:** batch failed forward guards in the interpreter ([#362](https://github.com/sebastian-software/ferroni/issues/362)) ([42bb9c9](https://github.com/sebastian-software/ferroni/commit/42bb9c9d4f9600308094d299ca597222ed244bff))
* **regex:** batch short ASCII look-behinds in CSS scanning ([#357](https://github.com/sebastian-software/ferroni/issues/357)) ([d791bf1](https://github.com/sebastian-software/ferroni/commit/d791bf1b011f6e98619969872a4d7cb7161912a7))
* **regex:** cut fixed per-search costs and decide long guard chains with skip gates ([#366](https://github.com/sebastian-software/ferroni/issues/366)) ([3b38e91](https://github.com/sebastian-software/ferroni/commit/3b38e91f49a0fcf60ceb88c5c5f2ed95ce1ec415))
* **regexec:** fuse word look-behinds and honor the stack limit in fused paths ([#368](https://github.com/sebastian-software/ferroni/issues/368)) ([3ec52ea](https://github.com/sebastian-software/ferroni/commit/3ec52eaebe6fefd52e950534fd3b565c64ab573d))
* **regexec:** skip lazy-loop positions to the required literal and inline one-byte look-behinds ([#380](https://github.com/sebastian-software/ferroni/issues/380)) ([dfaef12](https://github.com/sebastian-software/ferroni/commit/dfaef12b1149c0559cfabb8124254cc2a2c4f1af))
* **scanner:** cheaper DFA pre-filter scans and builds, plus a cold replay lane ([#364](https://github.com/sebastian-software/ferroni/issues/364)) ([5e93328](https://github.com/sebastian-software/ferroni/commit/5e9332810a6758c3cb09fba0822e9b40a484da4b))
* seek captured lazy dot loops ([bfe4ccb](https://github.com/sebastian-software/ferroni/commit/bfe4ccb6303cf9f52bc6dfa2aa0ce0446c2587f4))
* **unicode:** decide grapheme breaks with a property table and an ASCII fast path ([#377](https://github.com/sebastian-software/ferroni/issues/377)) ([b6e4b12](https://github.com/sebastian-software/ferroni/commit/b6e4b129aacf97a73fd721db2ccd2b2e484f870f))

## [2.1.3](https://github.com/sebastian-software/ferroni/compare/v2.1.2...v2.1.3) (2026-10-13)


### Performance Improvements

* compare ASCII case-insensitive backrefs directly ([746b371](https://github.com/sebastian-software/ferroni/commit/746b371f1232819227395325082788bccbf243e3))
* compare one-byte BackRef1 captures directly ([68d833f](https://github.com/sebastian-software/ferroni/commit/68d833f35d4845017f3e8de1e2a9b8009ab5f56d))

## [2.1.2](https://github.com/sebastian-software/ferroni/compare/v2.1.1...v2.1.2) (2026-10-12)


### Bug Fixes

* **deps:** update dependency lucide-react to v1.54.0 ([e1853be](https://github.com/sebastian-software/ferroni/commit/e1853be06e5f379b5c0aa2956cb2fdfa54aab36d))
* **deps:** update toolchain pins ([392da50](https://github.com/sebastian-software/ferroni/commit/392da500403870dc81ceaaa4af2e31757f72eabd))
* **docs:** highlight and balance the Rust run sample ([01ac25e](https://github.com/sebastian-software/ferroni/commit/01ac25e498c3d7a8ca4c240ee6e4714051cbe78f))
* **docs:** highlight regex patterns and clarify matching examples ([0700e5d](https://github.com/sebastian-software/ferroni/commit/0700e5d14075b8c80ad3f95c1405b142fb9d3179))
* **docs:** unify homepage Rust syntax highlighting ([8583a57](https://github.com/sebastian-software/ferroni/commit/8583a571470fd7648aa725861f8924af94d7164c))


### Performance Improvements

* cache ASCII compatibility in untracked dot-star loops ([50fc264](https://github.com/sebastian-software/ferroni/commit/50fc2644b06e7d38d680a7baabd888c42ca3910a))
* continue captured zero-distance map searches ([961c724](https://github.com/sebastian-software/ferroni/commit/961c7240fee1e4a988e64ad399885cbe57bebae2))
* optimize bounded lookbehind searches ([1375050](https://github.com/sebastian-software/ferroni/commit/13750505bb86d12cf345b0c54562f4d2db25c31e))

## [2.1.1](https://github.com/sebastian-software/ferroni/compare/v2.1.0...v2.1.1) (2026-10-11)


### Bug Fixes

* **deps:** update dependency jdx/mise to v2026.10.7 ([9c56459](https://github.com/sebastian-software/ferroni/commit/9c5645944ee022de39ff922255ea0b7e80951b3f))
* **deps:** update dependency vite to v8.3.3 ([#333](https://github.com/sebastian-software/ferroni/issues/333)) ([8a5867c](https://github.com/sebastian-software/ferroni/commit/8a5867cffd86a6f4db3e48074090cc340f2188fc))
* **deps:** update docs site ([828dd1e](https://github.com/sebastian-software/ferroni/commit/828dd1eb064d36774dc70bbf9f5bdb6288897417))
* **deps:** update github actions ([613d54b](https://github.com/sebastian-software/ferroni/commit/613d54b36f49a3f5755f265cb153798232c359b4))

## [2.1.0](https://github.com/sebastian-software/ferroni/compare/v2.0.0...v2.1.0) (2026-10-10)


### Features

* **scanner:** build the pre-filter after a warm-up, skip tiny sets, add into_captures ([#328](https://github.com/sebastian-software/ferroni/issues/328)) ([5ce6aab](https://github.com/sebastian-software/ferroni/commit/5ce6aabc4e8747f7240cbee6a5f97730499195ea)), closes [#327](https://github.com/sebastian-software/ferroni/issues/327)

## [2.0.0](https://github.com/sebastian-software/ferroni/compare/v1.10.0...v2.0.0) (2026-10-09)


### ⚠ BREAKING CHANGES

* regint and regparse_types are no longer public; RegexType is re-exported from ferroni::oniguruma, and internal parser/compiler items are crate-private. The public surface is the Rust API plus the C API of oniguruma.h.
* **scanner:** Build ScannerConfig with ScannerConfig::default() and the options and syntax setters instead of a struct literal. Refs #287
* **regparse:** the nesting default drops from 4,096 units (2,048 groups) to 256 units (128 groups), so deeper patterns now fail with ParseDepthLimitOver. onig_set_parse_depth_limit no longer raises the expression budget, so callers that raised it for wide alternations must also call onig_set_ast_node_limit.

### Features

* **api:** implement Debug for the scanner, builder and iterator types ([#301](https://github.com/sebastian-software/ferroni/issues/301)) ([2a5afad](https://github.com/sebastian-software/ferroni/commit/2a5afad83d60b16612e7445ca6f8807f90f8675c))
* make the C-internal modules crate-private ([#310](https://github.com/sebastian-software/ferroni/issues/310)) ([bcfa53e](https://github.com/sebastian-software/ferroni/commit/bcfa53ec152b29cc70e5737c41ac997793a7ad1b))
* **scanner:** make the scanner config, match and error types extensible ([#309](https://github.com/sebastian-software/ferroni/issues/309)) ([7dd6654](https://github.com/sebastian-software/ferroni/commit/7dd66542def546c0b547fe1e82a7ce79616b9465))
* **scanner:** pre-filter RegSet searches with a multi-pattern DFA ([#321](https://github.com/sebastian-software/ferroni/issues/321)) ([e349fac](https://github.com/sebastian-software/ferroni/commit/e349faca188e71e3235e19df76af2d0898d73305))
* **unicode:** move the Unicode tables to Unicode 18.0 ([#307](https://github.com/sebastian-software/ferroni/issues/307)) ([ba840e5](https://github.com/sebastian-software/ferroni/commit/ba840e52c46a5fb3277cbe86705a52a7e2285922))


### Bug Fixes

* **deps:** update ardo to v5 ([#284](https://github.com/sebastian-software/ferroni/issues/284)) ([6289200](https://github.com/sebastian-software/ferroni/commit/62892008bbf59e3d06b9c8599a4decdf1e8ba979))
* **deps:** update GitHub Actions and CI tool pins ([#278](https://github.com/sebastian-software/ferroni/issues/278)) ([90e2c77](https://github.com/sebastian-software/ferroni/commit/90e2c778800c673d5dadec8908e6aacfc874612d))
* **deps:** update pnpm to v12 and jdx/mise-action to v5 ([#282](https://github.com/sebastian-software/ferroni/issues/282)) ([31b7138](https://github.com/sebastian-software/ferroni/commit/31b7138cbb4c472cdf556dff81015b1c545bfe4d))
* **deps:** update the docs site's vite, eslint, lucide-react and OXC toolchain ([#280](https://github.com/sebastian-software/ferroni/issues/280)) ([d8197a0](https://github.com/sebastian-software/ferroni/commit/d8197a09a15390eff17e2166b6756a99920269a5))
* **regcomp:** make onig_set_default_case_fold_flag affect onig_new as in C ([f089842](https://github.com/sebastian-software/ferroni/commit/f0898424bebe70f56ed0a955adb97de40303b569))
* **regparse:** bound nesting depth so deep patterns fail before the stack overflows ([#308](https://github.com/sebastian-software/ferroni/issues/308)) ([7d5ed8c](https://github.com/sebastian-software/ferroni/commit/7d5ed8c64c5de10b256eec320ceaa64882236b3d))


### Performance Improvements

* **scanner:** build the pre-filter lazily and share it through the pattern cache ([#323](https://github.com/sebastian-software/ferroni/issues/323)) ([a38768b](https://github.com/sebastian-software/ferroni/commit/a38768bc80121a1bd72e3e280f12063dc407bc04)), closes [#252](https://github.com/sebastian-software/ferroni/issues/252)
* **scanner:** retire the pre-filter where its cache thrashes, keep walks of a repeated subject ([#324](https://github.com/sebastian-software/ferroni/issues/324)) ([b93c6d2](https://github.com/sebastian-software/ferroni/commit/b93c6d2035f4919480f43d9b7d4134541e4cb9b5)), closes [#252](https://github.com/sebastian-software/ferroni/issues/252)
* **scanner:** store OnigString offsets as u32, plus audit cleanups ([#300](https://github.com/sebastian-software/ferroni/issues/300)) ([b6b5e21](https://github.com/sebastian-software/ferroni/commit/b6b5e2130d8a0b50de980d54360868e9d0ff3f51))

## [1.10.0](https://github.com/sebastian-software/ferroni/compare/v1.9.2...v1.10.0) (2026-10-08)


### Features

* **api:** replace and split with a regex ([#273](https://github.com/sebastian-software/ferroni/issues/273)) ([8df77af](https://github.com/sebastian-software/ferroni/commit/8df77af2788cdcaa7c538f25c19295b2975d8bee))
* **api:** search from a start position and iterate captures ([#271](https://github.com/sebastian-software/ferroni/issues/271)) ([9d6277e](https://github.com/sebastian-software/ferroni/commit/9d6277ea81c286c8724be582a641f15eccb7ab8f)), closes [#243](https://github.com/sebastian-software/ferroni/issues/243)
* **api:** share the compiled program so Regex is Clone and Captures borrow only the haystack ([#269](https://github.com/sebastian-software/ferroni/issues/269)) ([d29f246](https://github.com/sebastian-software/ferroni/commit/d29f24647fdc1038c90bfa87a783b3ee1008308e)), closes [#244](https://github.com/sebastian-software/ferroni/issues/244) [#246](https://github.com/sebastian-software/ferroni/issues/246)
* **api:** type the builder's syntax and capture options ([#268](https://github.com/sebastian-software/ferroni/issues/268)) ([5fd3c90](https://github.com/sebastian-software/ferroni/commit/5fd3c9098109a78118aa331e2512ea652c97d899)), closes [#249](https://github.com/sebastian-software/ferroni/issues/249)

## [1.9.2](https://github.com/sebastian-software/ferroni/compare/v1.9.1...v1.9.2) (2026-10-08)


### Bug Fixes

* **compile:** reject case-folded look-behinds where the syntax needs fixed lengths ([#242](https://github.com/sebastian-software/ferroni/issues/242)) ([e4142f9](https://github.com/sebastian-software/ferroni/commit/e4142f9cbbb66b9df93bb2f5fcdc171c43ec028b)), closes [#234](https://github.com/sebastian-software/ferroni/issues/234)
* **vm:** continue after a fixed-length look-behind where its body ends, as C does ([#260](https://github.com/sebastian-software/ferroni/issues/260)) ([dd86ed5](https://github.com/sebastian-software/ferroni/commit/dd86ed5378a98b9f59b7ae074696f930be2be4d9)), closes [#257](https://github.com/sebastian-software/ferroni/issues/257)
* **vm:** read a byte that starts no multibyte character as C's multibyte classes do ([aa2cfbf](https://github.com/sebastian-software/ferroni/commit/aa2cfbff177bd5fd310f53b6edc2fc8e4f223ebc)), closes [#261](https://github.com/sebastian-software/ferroni/issues/261)


### Performance Improvements

* **search:** attempt only the class run before a literal after zero-width checks ([#240](https://github.com/sebastian-software/ferroni/issues/240)) ([59ddea7](https://github.com/sebastian-software/ferroni/commit/59ddea7a80d26b794a57bf34fcd810cc386dad46))
* **search:** cut fixed per-search costs of jump checks and region clears ([#256](https://github.com/sebastian-software/ferroni/issues/256)) ([385de04](https://github.com/sebastian-software/ferroni/commit/385de0461ac8f6012569b6888ca111e536b3f560))

## [1.9.1](https://github.com/sebastian-software/ferroni/compare/v1.9.0...v1.9.1) (2026-10-07)


### Performance Improvements

* **compiler:** optimize case-insensitive literal tries as C's unravelled alternation ([#237](https://github.com/sebastian-software/ferroni/issues/237)) ([cd6fcb8](https://github.com/sebastian-software/ferroni/commit/cd6fcb8e394d035eb3ed9c9aaf6b5a94643b7d51))
* **compiler:** search an extra start map only where it filters ([#232](https://github.com/sebastian-software/ferroni/issues/232)) ([ea4d17f](https://github.com/sebastian-software/ferroni/commit/ea4d17f1dcd6490a561a1e40ab4cff74b6f5647f))
* **search:** clear the region in place and inline the no-match exit ([45fc700](https://github.com/sebastian-software/ferroni/commit/45fc70016474ce8c6e5e22b3b2a71711107cd721))
* **search:** skip failed runs whose first character is narrower than the run ([#239](https://github.com/sebastian-software/ferroni/issues/239)) ([d5a0e36](https://github.com/sebastian-software/ferroni/commit/d5a0e366afd29e78f64042da50e818673da62442))
* **vm:** continue failed attempts of a forward scan inside the VM ([f963c14](https://github.com/sebastian-software/ferroni/commit/f963c14fca78ebc224013afc7d0be2ea54422342))
* **vm:** track captures in the attempt at the search start ([#235](https://github.com/sebastian-software/ferroni/issues/235)) ([1be5bf0](https://github.com/sebastian-software/ferroni/commit/1be5bf0b1e9ece897f9e6dea67b8c28593b237dc))

## [1.9.0](https://github.com/sebastian-software/ferroni/compare/v1.8.1...v1.9.0) (2026-10-06)


### Features

* **docs:** move the site to ferramenta-family 2.0 ([a6dfa22](https://github.com/sebastian-software/ferroni/commit/a6dfa2236f08ee4547b46b52292b3bc77b98601b))
* **scanner:** share compiled patterns between scanners through a pattern cache ([a5eeed5](https://github.com/sebastian-software/ferroni/commit/a5eeed544434dc81201d3df33ee41d4bbd06f9f1))


### Bug Fixes

* **regparse:** collect crude bytes in char classes like C ([#226](https://github.com/sebastian-software/ferroni/issues/226)) ([2d3e3b9](https://github.com/sebastian-software/ferroni/commit/2d3e3b9ecb7c3e571e965334643368d4baab2037))
* **regparse:** fold completed character classes like C ([#230](https://github.com/sebastian-software/ferroni/issues/230)) ([bfaf296](https://github.com/sebastian-software/ferroni/commit/bfaf2963fd42cc534a4fb72a729e38224fce3e96))
* **regparse:** look up classes by character length like C ([22e5690](https://github.com/sebastian-software/ferroni/commit/22e5690da14a147250d5c11f48ca72cad9d182c1))
* **regparse:** split char class ranges at ASCII_LIMIT + 1 like C ([#229](https://github.com/sebastian-software/ferroni/issues/229)) ([e98168b](https://github.com/sebastian-software/ferroni/commit/e98168b64b8cada85b97933acd553da5ad8a90fa))
* **search:** never probe an empty leading class ([8b3f2b4](https://github.com/sebastian-software/ferroni/commit/8b3f2b4a8d1a48a93b1dea44c818e2503aef93a5))


### Performance Improvements

* **regset:** apply required literals to entries with position checks but no look-behind lead ([86a41c8](https://github.com/sebastian-software/ferroni/commit/86a41c89a3af10b199378cdfee34835ba70c357f))
* **regset:** decide first-instruction word boundaries on the ASCII path ([4049ba1](https://github.com/sebastian-software/ferroni/commit/4049ba1203c420aff4ead17c4b52d910aa7c69ec))

## [1.8.1](https://github.com/sebastian-software/ferroni/compare/v1.8.0...v1.8.1) (2026-10-01)


### Performance Improvements

* **regset:** reject attempts whose first instruction fails before entering the VM ([110c1ef](https://github.com/sebastian-software/ferroni/commit/110c1ef7665b2e6d2a0d3ecaddbf53269ec345de))
* **regset:** skip fallback attempts after the last required literal ([72151f5](https://github.com/sebastian-software/ferroni/commit/72151f5c06f5f6226a4b31d8c50c6276e9a74feb))
* **vm:** decide ASCII word boundaries without decoding ([8b637c0](https://github.com/sebastian-software/ferroni/commit/8b637c09625f16d0f3e047091b6f52b3c9481f40))
* **vm:** take a choice point on top of the stack without a call ([80abb91](https://github.com/sebastian-software/ferroni/commit/80abb91bdaaae0e6d5d9a30fac4cc40436dc8d71))

## [1.8.0](https://github.com/sebastian-software/ferroni/compare/v1.7.0...v1.8.0) (2026-10-01)


### Features

* add opt-in decimal backtracking optimization ([aa42bee](https://github.com/sebastian-software/ferroni/commit/aa42bee03fed0ed4090f515ed9605c5eb88ccab9))
* **bench:** isolate SCSS scanner calls and pattern diagnosis ([b2ae1fb](https://github.com/sebastian-software/ferroni/commit/b2ae1fb644a92b033ff02458c94c146c6b16a78a))
* **bench:** measure uncached captured scanner construction ([b877485](https://github.com/sebastian-software/ferroni/commit/b877485e0e0682ba8d7f8226d2a9c66b272ace7e))
* **bench:** replay captured C++ scanner workloads for profiling ([ff96e19](https://github.com/sebastian-software/ferroni/commit/ff96e1990fd32d82ad29e002ec79a44621850458))


### Bug Fixes

* **bench:** keep capture patch free of whitespace warnings ([16af64c](https://github.com/sebastian-software/ferroni/commit/16af64c93e6ecf1cb6786d04a1f434b23bd21716))
* **bench:** keep profiling example out of crate packages ([c28fea0](https://github.com/sebastian-software/ferroni/commit/c28fea051d74e3f8b6d52b916e3999b4a08aa08e))


### Performance Improvements

* **bench:** rank candidates by end-to-end HTML performance ([cba3446](https://github.com/sebastian-software/ferroni/commit/cba34468374bc1ad3903c5b1ae3b95c95621d540))
* **bench:** retain C++ scanner baseline and focused CPU profiles ([0819fb2](https://github.com/sebastian-software/ferroni/commit/0819fb24ea11899fca6cd341d1e1a51f564227c5))
* **bench:** retain mixed-alternative compiler comparison ([abdf2ec](https://github.com/sebastian-software/ferroni/commit/abdf2ec905bd05c930b446b3678d763020d480b8))
* **bench:** retain post-204 best-Shiki comparison and profiles ([5fbf4ee](https://github.com/sebastian-software/ferroni/commit/5fbf4ee34ca96095a0baacac0d62a7451043fcf8))
* **bench:** retain SCSS baseline and C++ pattern candidates ([f5ef150](https://github.com/sebastian-software/ferroni/commit/f5ef150315a67b6d16b4a0a79076a72e690e37a1))
* **compiler:** compact contiguous literal alternatives in place ([3d39d61](https://github.com/sebastian-software/ferroni/commit/3d39d61c373528efd01268ab751db857fa2b970b))
* **compiler:** lower whole literal lists in negative lookahead ([31fe655](https://github.com/sebastian-software/ferroni/commit/31fe655b853561a95e43cf070f9a12dd9d0667ca))
* **regset:** skip proven failed starts in unbounded leading runs ([c6904f4](https://github.com/sebastian-software/ferroni/commit/c6904f49d8976e38b69b9f9c70482fa3f3d4c11a))

## [1.7.0](https://github.com/sebastian-software/ferroni/compare/v1.6.2...v1.7.0) (2026-09-29)


### Features

* cap the backtrack stack at 10M entries when no limit is set ([34a3f32](https://github.com/sebastian-software/ferroni/commit/34a3f32dca0cea468958daf5ba2c6a34f494c61e)), closes [#192](https://github.com/sebastian-software/ferroni/issues/192)
* remove the opt-in match cache ([1343eeb](https://github.com/sebastian-software/ferroni/commit/1343eeb9ef6dcc00d898a2ef5f6b11401b9d72ef)), closes [#163](https://github.com/sebastian-software/ferroni/issues/163) [#173](https://github.com/sebastian-software/ferroni/issues/173) [#192](https://github.com/sebastian-software/ferroni/issues/192)
* warn about catastrophic-backtracking patterns at compile time ([6c140d1](https://github.com/sebastian-software/ferroni/commit/6c140d18508d3eba866a476a465609f969bda35e)), closes [#192](https://github.com/sebastian-software/ferroni/issues/192)


### Bug Fixes

* cut false positives of the backtracking check on real grammars ([f0dceaf](https://github.com/sebastian-software/ferroni/commit/f0dceaf7bde17660e046bcf884ae1e7d59ba912b)), closes [#192](https://github.com/sebastian-software/ferroni/issues/192)
* skip repeats that end the pattern in the backtracking check ([bb9703c](https://github.com/sebastian-software/ferroni/commit/bb9703c3f45efc84a4b0495a466c147f4c064df9)), closes [#192](https://github.com/sebastian-software/ferroni/issues/192)

## [1.6.2](https://github.com/sebastian-software/ferroni/compare/v1.6.1...v1.6.2) (2026-09-29)


### Bug Fixes

* read map chunks with as_chunks ([7b0f231](https://github.com/sebastian-software/ferroni/commit/7b0f2317c7537bc61fe7f4e80eff8ad9fb40be2d))
* read range pairs with as_chunks ([14091d1](https://github.com/sebastian-software/ferroni/commit/14091d1b0bb3eda3c00eff064a452547a08e382e))


### Performance Improvements

* anchor the search at a leading look-behind literal ([8d6c400](https://github.com/sebastian-software/ferroni/commit/8d6c400dde10d799375d3f48c52ff4d9645c96e0))
* bound the per-thread ctype cache ([b0597a9](https://github.com/sebastian-software/ferroni/commit/b0597a9e54d06d353fbd449ee0070d0452e9ba7c))
* find case-insensitive literal alternations with Aho-Corasick ([579e534](https://github.com/sebastian-software/ferroni/commit/579e534e4feec36158d5219b91316a0c85029e2b))
* find the first match without a region ([c10182d](https://github.com/sebastian-software/ferroni/commit/c10182d4132917a226123eae1aaa4085f00c7d7a))
* find the next line start with memchr after a failed .* attempt ([a73273b](https://github.com/sebastian-software/ferroni/commit/a73273b3a5a39dc5cef0d900ad43ab31655f13ee))
* gather optimizer map bits instead of scanning every byte ([8205c59](https://github.com/sebastian-software/ferroni/commit/8205c59f9791e5a9aff295d119ee54a3c30a3c6c))
* iterate matches without a region ([43e2049](https://github.com/sebastian-software/ferroni/commit/43e2049c06b5801ced282ac6f5df69b751e71fb4))
* jump to positions that pass the leading checks ([#186](https://github.com/sebastian-software/ferroni/issues/186)) ([e316362](https://github.com/sebastian-software/ferroni/commit/e31636278f9b7a9fa521c16690ec8567393ab3fe))
* keep the folded alternation scan out of line ([c8366b7](https://github.com/sebastian-software/ferroni/commit/c8366b78d4cc1d63e85c62bce56219e8b76b074b))
* keep the fused lazy loop out of the VM's hot path ([b500c39](https://github.com/sebastian-software/ferroni/commit/b500c39376a209c31156b60be81002cb8921dabf))
* keep the line-start skip out of the search loop ([230e93e](https://github.com/sebastian-software/ferroni/commit/230e93e3c3f8dd1fef7432fc42d5b5b9db05e2bd))
* look up Unicode ctypes below U+10000 in a bitmap ([a6e231b](https://github.com/sebastian-software/ferroni/commit/a6e231b1dd3a3b99e0e2346c42175ecd53f5cddb))
* reuse case-fold expansions of large classes ([d197f8b](https://github.com/sebastian-software/ferroni/commit/d197f8bd71c6efe7eb3fbe407d92c96be4996bcf))
* reuse Unicode ctype ranges and gather map bits by multiplication ([0c7e6a0](https://github.com/sebastian-software/ferroni/commit/0c7e6a081aa80b3eea2f83b557bd040e4ed0249b))
* run the lazy .*?c loop to its stop in one step ([9596ddc](https://github.com/sebastian-software/ferroni/commit/9596ddc736c812dbfcb2a02a562f83f22474d46f))
* scan long map gaps eight ASCII bytes at a time ([6d36fda](https://github.com/sebastian-software/ferroni/commit/6d36fda2ef534932b59dafdd3fedc1d0b45cc7e5))
* skip start positions inside leading class runs ([#184](https://github.com/sebastian-software/ferroni/issues/184)) ([b0d1652](https://github.com/sebastian-software/ferroni/commit/b0d16522bb2f18474b0fcdf05486e930b738c1ec))

## [1.6.1](https://github.com/sebastian-software/ferroni/compare/v1.6.0...v1.6.1) (2026-09-26)


### Performance Improvements

* evaluate boxed match-state reuse ([#176](https://github.com/sebastian-software/ferroni/issues/176)) ([c422640](https://github.com/sebastian-software/ferroni/commit/c4226403fe38c31810c601e2ab384ecb9e929e57))

## [1.6.0](https://github.com/sebastian-software/ferroni/compare/v1.5.2...v1.6.0) (2026-09-26)


### Features

* add opt-in failed-state match caching ([2bb39aa](https://github.com/sebastian-software/ferroni/commit/2bb39aaa2f2d602948934a7ee3cd19cacf6b0f56))


### Bug Fixes

* preserve logical end bounds in class runs ([2eba6f4](https://github.com/sebastian-software/ferroni/commit/2eba6f4515f9f4964870fe6e20af3ed75a1b70e1))


### Performance Improvements

* accelerate Unicode lookup with direct interval search ([#177](https://github.com/sebastian-software/ferroni/issues/177)) ([405e283](https://github.com/sebastian-software/ferroni/commit/405e2835915dceae1a7ba9a431af7d516bf5322f))
* batch adjacent ASCII character classes ([2f5d58f](https://github.com/sebastian-software/ferroni/commit/2f5d58fc0adee9247716649a66a5d66827c954fe))
* reuse compiled substring finders for forward searches ([#179](https://github.com/sebastian-software/ferroni/issues/179)) ([780e7ed](https://github.com/sebastian-software/ferroni/commit/780e7edf395fcd1af66ca19736143d9ef6529faf))
* skip impossible atomic ASCII class prefixes ([aa3daa4](https://github.com/sebastian-software/ferroni/commit/aa3daa46bf3c2d3368a84ae17f54be32e7f2b97a))

## [1.5.2](https://github.com/sebastian-software/ferroni/compare/v1.5.1...v1.5.2) (2026-09-26)


### Bug Fixes

* **regexec:** let .* match nothing when an absent operator lowers the range ([#170](https://github.com/sebastian-software/ferroni/issues/170)) ([bcf6997](https://github.com/sebastian-software/ferroni/commit/bcf6997a04522815cc605daa167e3ee9a7d23814))
* **regexec:** stop at the buffer around truncated multibyte characters ([#168](https://github.com/sebastian-software/ferroni/issues/168)) ([7482c5f](https://github.com/sebastian-software/ferroni/commit/7482c5f1d510f2e0ab677b70dd56747821cd2070))
* **regset:** attempt only the positions C's optimizer admits ([#171](https://github.com/sebastian-software/ferroni/issues/171)) ([ff8c5c2](https://github.com/sebastian-software/ferroni/commit/ff8c5c28ea7e62979f07fd01c2719aa5d6d3f56b))

## [1.5.1](https://github.com/sebastian-software/ferroni/compare/v1.5.0...v1.5.1) (2026-09-24)


### Bug Fixes

* **regcomp:** choose REPEAT over expansion by C's body length ([6e91bf5](https://github.com/sebastian-software/ferroni/commit/6e91bf5088a47dc0aa7a970b3d759801e20c2497))
* **regcomp:** count every backtrack a guarded push skips ([e3ab278](https://github.com/sebastian-software/ferroni/commit/e3ab278ce8178c14d6c355f26b70985605c6d6dc))
* **regexec:** stop at the retry limit like C, not one retry later ([20770b4](https://github.com/sebastian-software/ferroni/commit/20770b4e41d3392d2ad434f8bb988a2d93c1f63c))


### Performance Improvements

* **regcomp:** push back-referenced captures only where a restore is observable ([49b0eb9](https://github.com/sebastian-software/ferroni/commit/49b0eb928254c3e3f0f999757b543f51c4765e5c))
* **regcomp:** run single-byte star loops as class stars ([cd0659d](https://github.com/sebastian-software/ferroni/commit/cd0659d7a3a2e36eb3460ba3d1baf0e05071b531))
* **regexec:** cut per-attempt overhead in the matcher ([b2df0cc](https://github.com/sebastian-software/ferroni/commit/b2df0cc301fd48cf8355077d152619e11e40c895))
* **regexec:** guard pushes whose skipped retries depend on checks ([4da116b](https://github.com/sebastian-software/ferroni/commit/4da116bb3c217dce7250c100d503199a169d515a))

## [1.5.0](https://github.com/sebastian-software/ferroni/compare/v1.4.2...v1.5.0) (2026-09-24)


### Features

* **api:** take per-search limits as a SearchOptions value ([0c76667](https://github.com/sebastian-software/ferroni/commit/0c76667748fb7bebe4c079d6fa9c2a44432d247f))
* **unicode:** generate tables from UCD 17.0 (C Oniguruma ships 16.0); some existing characters change properties, e.g. 672 leave Extended_Pictographic, U+0295 moves from Ll to Lo, and some \X boundaries move ([2402352](https://github.com/sebastian-software/ferroni/commit/2402352959f37cd6572a0126e8f8f6aadcc9ae66))


### Bug Fixes

* **api:** treat captures with start &gt; end as not participating ([1709775](https://github.com/sebastian-software/ferroni/commit/17097756e67abcd472098f8c8b18c5b68788901e))
* **error:** drop the name placeholder when no name was recorded ([00b4cbb](https://github.com/sebastian-software/ferroni/commit/00b4cbb301a894dd8fd886d29eca51d87c006efa))
* **regcomp:** check backref bounds after the named-group check like C ([2190510](https://github.com/sebastian-software/ferroni/commit/2190510cee76a7a2e33ed21c7cb58d9005d2f6db))
* **regcomp:** compile crude strings through add_compile_string ([86ec38f](https://github.com/sebastian-software/ferroni/commit/86ec38ffccadba1209066a4c6097daaeca59443a))
* **regcomp:** reject numbered calls next to named groups like C ([ee14a4b](https://github.com/sebastian-software/ferroni/commit/ee14a4b54b87bc2e4eb38ce630503924af5f0f26))
* **regcomp:** reset look-behinds whose shortest body is empty, as C does ([5e05d76](https://github.com/sebastian-software/ferroni/commit/5e05d76dc5ece066fbc94b26b544ff5cf5fc2527))
* **regexec:** bound the FIND_LONGEST winner by the search's upper range ([0521e1f](https://github.com/sebastian-software/ferroni/commit/0521e1f24a0fdca807434ad1656a76fe7e05692c))
* **regexec:** cap match retries by the search's remaining retry budget ([528ccfa](https://github.com/sebastian-software/ferroni/commit/528ccfa7905cc10a64b3726a29a2c85c45f28de7))
* **regexec:** count time-limit backtracks per search, not per position ([78dfb15](https://github.com/sebastian-software/ferroni/commit/78dfb15c20f5886b3b066b4d604684391ccdb297))
* **regexec:** enforce the subexpression call limits like C ([07fdaaa](https://github.com/sebastian-software/ferroni/commit/07fdaaaf44d0e8c2a247f64de3314fb4d60fcd11))
* **regexec:** keep BEGIN_LINE from matching at the end of the subject ([4790917](https://github.com/sebastian-software/ferroni/commit/479091777217507857b0bdd4a727500e323da2b3))
* **regexec:** keep the previous capture end on OP_MEM_START ([3c0b8cf](https://github.com/sebastian-software/ferroni/commit/3c0b8cfa91ff1199ad0497270f348eced86d9d81))
* **regexec:** port C's capture-aware empty-loop checks ([177327b](https://github.com/sebastian-software/ferroni/commit/177327b3d319e716851ea85186fd64a07561b9db))
* **regexec:** report an unknown callout tag like C ([9ef8b3b](https://github.com/sebastian-software/ferroni/commit/9ef8b3b648b148003595e260d732e15a3f753db6))
* **regexec:** restore captures when popping to a mark ([6dea02d](https://github.com/sebastian-software/ferroni/commit/6dea02d1c5a632aefb432f26e43b121a0d38e5c0))
* **regexec:** scan backward searches like C inside multibyte characters ([b0242c0](https://github.com/sebastian-software/ferroni/commit/b0242c0c61cdc05633ec15636f6d1d64f1059103))
* **regexec:** skip completed calls when reading a repeat count ([ca828a7](https://github.com/sebastian-software/ferroni/commit/ca828a75566839e958a2ad23592f3fadcdb1f237))
* **regparse:** keep level backrefs whose level is zero ([363829b](https://github.com/sebastian-software/ferroni/commit/363829b6ec276ab5ca675dd384a6fd93ec3d3d82))
* **regparse:** leave an invalid interval's brace as a literal like C ([1c123b2](https://github.com/sebastian-software/ferroni/commit/1c123b27bccc196235fe6271a6dc079c5f72c125))
* **regparse:** parse callout names and tags like C ([3ce433c](https://github.com/sebastian-software/ferroni/commit/3ce433cd7f19d3694790ec0e7c8a78f9d11b0dbc))
* **regparse:** parse group names like C's fetch_name and fetch_name_with_level ([dff9d33](https://github.com/sebastian-software/ferroni/commit/dff9d33e602d60c02e103087959c5bf97e4f0c6e))
* **regparse:** reject unknown characters after (? like C ([eca9da9](https://github.com/sebastian-software/ferroni/commit/eca9da9e1c47363d11027a38d5147f48789638a7))
* **regparse:** report a pattern ending after (?&lt; as an unclosed group ([a265350](https://github.com/sebastian-software/ferroni/commit/a2653509f1add1a9a34146f02ab51a7053b1fcec))
* **regparse:** report the offending name in error messages ([4eeeda9](https://github.com/sebastian-software/ferroni/commit/4eeeda93a7c98ca77708d6f82c7bedd2216ad021))
* **regparse:** require the closing parenthesis of a condition body ([c50412c](https://github.com/sebastian-software/ferroni/commit/c50412c84998895771e85da1fe594ebd6a7b217e))
* **regparse:** switch on the whole code point after (? like C ([51f932b](https://github.com/sebastian-software/ferroni/commit/51f932b10c1e5e06a8896ae9da5c26207a04dbde))
* **regparse:** switch on the whole escaped code point in a char class ([58fa71c](https://github.com/sebastian-software/ferroni/commit/58fa71c2d4dba848da8c4b36917c87424fa3f0a9))
* **regparse:** treat \xNN escapes as ordinary literals like C ([e707bcd](https://github.com/sebastian-software/ferroni/commit/e707bcd22d9a40df7897fba74d12fadda4365a0c))
* **regset:** let a leading .* match at a mid-line search start ([f9ca85f](https://github.com/sebastian-software/ferroni/commit/f9ca85f42d0f8182bb9b28cbd61640ff99c6bf48))
* **regset:** let regex-lead matches run to the original range ([3ce3140](https://github.com/sebastian-software/ferroni/commit/3ce314001e67a2bfe8431e0bac87753305c75ff1))
* **scanner:** compile Scanner patterns with CAPTURE_GROUP by default, like vscode-oniguruma; unnamed groups next to named groups now capture, so capture indices can shift (pass ONIG_OPTION_NONE to keep the old behavior) ([20fdc32](https://github.com/sebastian-software/ferroni/commit/20fdc32628cfdf2647a0fbbd09f8b4e507e30dd5))
* **scanner:** keep per-regex route results equal to the RegSet search ([f72dd69](https://github.com/sebastian-software/ferroni/commit/f72dd691cf6c4ac84a465b667c4694fbb8ad5312))
* **unicode:** bound case folding by the logical end like C ([220a9ee](https://github.com/sebastian-software/ferroni/commit/220a9ee6d19fffacd9c65f3cd781f8e33b400f0e))
* **unicode:** decode text-segment neighbours against the logical end ([e4ee3d3](https://github.com/sebastian-software/ferroni/commit/e4ee3d3c9fe7fd81a5a7e2af948072d73e5cee50))
* **unicode:** keep every InCB range when merging property sections ([b3cfb92](https://github.com/sebastian-software/ferroni/commit/b3cfb92a88632bdce58df2fbb020505576558d32))


### Performance Improvements

* **regcomp:** tune look-behinds in C order and check the tail literal first ([f0b1e42](https://github.com/sebastian-software/ferroni/commit/f0b1e4267ffb81061264bc500763c77369e41125))

## [1.4.2](https://github.com/sebastian-software/ferroni/compare/v1.4.1...v1.4.2) (2026-09-23)


### Performance Improvements

* **regcomp:** extend literal tries to prefixes and case-insensitive lists ([b9b70bc](https://github.com/sebastian-software/ferroni/commit/b9b70bca40727399dc1778c9a7d659d803a04de5))
* **regcomp:** fill a multibyte class's byte map from its ASCII half ([91aadfc](https://github.com/sebastian-software/ferroni/commit/91aadfcbb5219ee84891255276c31ed981494124))
* **regcomp:** scan class bitsets by word during compilation ([a7ed701](https://github.com/sebastian-software/ferroni/commit/a7ed70170855c37f19a2e15b59fbcbaf51468e57))
* **regexec:** check one-instruction look-behinds in a single opcode ([e93b074](https://github.com/sebastian-software/ferroni/commit/e93b07417aecc726c295d300127a89f552f93e1b))
* **regparse:** stream Unicode ctype ranges into class buffers ([0127f1a](https://github.com/sebastian-software/ferroni/commit/0127f1a83a779a0dcbf6b34b23d0841aa1804f20))
* **regset:** derive start bytes through positive look-aheads ([a9a8212](https://github.com/sebastian-software/ferroni/commit/a9a821271ca38ec178ebb55dbda88d565fe2a9ae))
* **regset:** make settled fallback entries cheap on warm calls ([556cb29](https://github.com/sebastian-software/ferroni/commit/556cb2987d72bf0ce12678f1a5b1be613074fa52))
* speed up grammar tokenization and case-insensitive compilation ([#145](https://github.com/sebastian-software/ferroni/issues/145)) ([e5bb273](https://github.com/sebastian-software/ferroni/commit/e5bb2735572a9dc0c0d04e501bf55daf99349868))

## [1.4.1](https://github.com/sebastian-software/ferroni/compare/v1.4.0...v1.4.1) (2026-09-22)


### Bug Fixes

* handle recursive captures beyond the bitset width ([9d72d4f](https://github.com/sebastian-software/ferroni/commit/9d72d4fc9b9ab35b42a262c8274ff6aa212701e5))
* handle recursive captures beyond the bitset width ([#139](https://github.com/sebastian-software/ferroni/issues/139)) ([9d72d4f](https://github.com/sebastian-software/ferroni/commit/9d72d4fc9b9ab35b42a262c8274ff6aa212701e5))
* remove redundant recursive capture cast ([31f2c93](https://github.com/sebastian-software/ferroni/commit/31f2c93f8f252d232cabed9b66ff64220dc571b5))

## [1.4.0](https://github.com/sebastian-software/ferroni/compare/v1.3.3...v1.4.0) (2026-09-14)


### Features

* add a fuzz workspace for the parser, matcher, and scanner ([#108](https://github.com/sebastian-software/ferroni/issues/108)) ([29b40ab](https://github.com/sebastian-software/ferroni/commit/29b40ab74cc691cc6bf4b8978694116c2ee210f7))


### Bug Fixes

* bound optimizer retries and stop nested quantifiers doubling the bytecode ([#116](https://github.com/sebastian-software/ferroni/issues/116)) ([4d35b0a](https://github.com/sebastian-software/ferroni/commit/4d35b0abb72a9de9512080442dbfde3de4365cdd))
* bump MSRV to Rust 1.86 and update benchmark dependencies ([#92](https://github.com/sebastian-software/ferroni/issues/92)) ([79205a0](https://github.com/sebastian-software/ferroni/commit/79205a039b329adf6810e463cc11a81371cd1935))
* correct stale facts in docs, tests, and coverage config ([#103](https://github.com/sebastian-software/ferroni/issues/103)) ([4bb8703](https://github.com/sebastian-software/ferroni/commit/4bb8703c35c76329c0df532c93bec09e49c9d27c))
* keep search positions inside the haystack ([#111](https://github.com/sebastian-software/ferroni/issues/111)) ([9cfff66](https://github.com/sebastian-software/ferroni/commit/9cfff66acb99a09963c01b22505161f3df2843f7))
* reject left-recursive subexpression calls at compile time ([#119](https://github.com/sebastian-software/ferroni/issues/119)) ([d3521bf](https://github.com/sebastian-software/ferroni/commit/d3521bf520ff4708ae62a23b9f5a68f07d67c16b))
* report the kept match start from the scanner ([#127](https://github.com/sebastian-software/ferroni/issues/127)) ([450f24f](https://github.com/sebastian-software/ferroni/commit/450f24f121acb604c7d120a929816c15c6e2b3e3))
* require Rust 1.94 and move to edition 2024 ([#104](https://github.com/sebastian-software/ferroni/issues/104)) ([578208c](https://github.com/sebastian-software/ferroni/commit/578208ce993296876bf51ec27a473bd2cabd0f73))

## [1.3.3](https://github.com/sebastian-software/ferroni/compare/v1.3.2...v1.3.3) (2026-09-05)


### Bug Fixes

* restore docs sidebar order and clean up after dependency update ([#89](https://github.com/sebastian-software/ferroni/issues/89)) ([30ef472](https://github.com/sebastian-software/ferroni/commit/30ef472cb0e32de67064e82ee6e64319dfa34744))

## [1.3.2](https://github.com/sebastian-software/ferroni/compare/v1.3.1...v1.3.2) (2026-08-26)


### Bug Fixes

* **api:** honor multi-line anchor builder option ([#80](https://github.com/sebastian-software/ferroni/issues/80)) ([a5dea53](https://github.com/sebastian-software/ferroni/commit/a5dea532a24a72de4f874510488845e4899bd19b))
* **api:** resolve multiplex capture names by participation ([#83](https://github.com/sebastian-software/ferroni/issues/83)) ([a0299f0](https://github.com/sebastian-software/ferroni/commit/a0299f009400c5cb7108f438a0618d23d8825e44))
* **ffi:** validate subject offsets ([#77](https://github.com/sebastian-software/ferroni/issues/77)) ([f82bba7](https://github.com/sebastian-software/ferroni/commit/f82bba73be16f4e9feab641522d05ed285ea26c2))
* own regex syntax configuration ([#78](https://github.com/sebastian-software/ferroni/issues/78)) ([27f8db6](https://github.com/sebastian-software/ferroni/commit/27f8db6aeae722fa4a3b255b2d11467ec07d3fb6))
* **regcomp:** preserve literal alternation semantics ([#71](https://github.com/sebastian-software/ferroni/issues/71)) ([ec9251a](https://github.com/sebastian-software/ferroni/commit/ec9251a1526e11b384c7bf6eb4bf09d4e1d325bf))
* **regexec:** normalize search bounds ([#75](https://github.com/sebastian-software/ferroni/issues/75)) ([168bea5](https://github.com/sebastian-software/ferroni/commit/168bea5ecdf94a6044cf511b6a5bb6e2f3fcc0c2))
* **regexec:** respect logical UTF-8 end ([#76](https://github.com/sebastian-software/ferroni/issues/76)) ([d4dee63](https://github.com/sebastian-software/ferroni/commit/d4dee639916fcadd7b57a801dbd518094a8faae3))
* **regparse:** bound flat AST spines ([#82](https://github.com/sebastian-software/ferroni/issues/82)) ([335dc0e](https://github.com/sebastian-software/ferroni/commit/335dc0ecb372cbfd2fd8d895ab1f55de46e8e5df))
* **regparse:** bound group reference numbers ([#74](https://github.com/sebastian-software/ferroni/issues/74)) ([b89b833](https://github.com/sebastian-software/ferroni/commit/b89b8338f1af21743589ac7533a0745038880c60))
* **regparse:** encode Latin-1 case folds as multibyte ([#72](https://github.com/sebastian-software/ferroni/issues/72)) ([8ca8efe](https://github.com/sebastian-software/ferroni/commit/8ca8efe699cfc77090337b634fe0c2212c0075e0))
* **regset:** preserve variable-distance match starts ([#81](https://github.com/sebastian-software/ferroni/issues/81)) ([a41cffa](https://github.com/sebastian-software/ferroni/commit/a41cffad67984c141a5e85611a9c28d52da92cd9))
* remove compile AST aliasing ([#79](https://github.com/sebastian-software/ferroni/issues/79)) ([09f0f35](https://github.com/sebastian-software/ferroni/commit/09f0f352fe6ecbdd93f048448472a14d824393c5))
* **scanner:** report zero-width matches at end ([#85](https://github.com/sebastian-software/ferroni/issues/85)) ([38961b9](https://github.com/sebastian-software/ferroni/commit/38961b9ed8b0751e6250831626106d1a3c9233d5))


### Performance Improvements

* **api:** reuse capture regions ([#86](https://github.com/sebastian-software/ferroni/issues/86)) ([9582109](https://github.com/sebastian-software/ferroni/commit/9582109ec0b02a8eb23f2ab0cbcba0809bd73bdf))

## [1.3.1](https://github.com/sebastian-software/ferroni/compare/v1.3.0...v1.3.1) (2026-08-25)


### Bug Fixes

* clamp ASCII non-word truncated UTF-8 ([0675e20](https://github.com/sebastian-software/ferroni/commit/0675e20a62f79329eefe172e738c8f4ad7cd13e8))
* clamp truncated UTF-8 matcher steps ([0c4e7fe](https://github.com/sebastian-software/ferroni/commit/0c4e7fe261f1a5747184cb414e7780d6c8269907))
* clamp truncated UTF-8 matcher steps ([f166a67](https://github.com/sebastian-software/ferroni/commit/f166a671253800fd9546752c67a5763068425cb8))
* make the ffi feature survive crate packaging and gate it in CI ([847c0a2](https://github.com/sebastian-software/ferroni/commit/847c0a2e37e18856eab96c62b3ce96b2d534b4c8))
* make the ffi feature survive crate packaging and gate it in CI ([118c95d](https://github.com/sebastian-software/ferroni/commit/118c95dc561a1afb468079cf8d826d058164b824))
* **regcomp:** bound finite quantifier expansion ([17baae6](https://github.com/sebastian-software/ferroni/commit/17baae631fed9ebc7379b01ecb4c273d9eadbae6))
* **regcomp:** bound finite quantifier expansion ([84f3e0a](https://github.com/sebastian-software/ferroni/commit/84f3e0aad647a4cec5a7ecbdb4eaa7ca666e3513))
* **regcomp:** keep expansion bound with unrelated calls ([acf1049](https://github.com/sebastian-software/ferroni/commit/acf104999e8782509b9d4fd45fec429214547de7))
* reset cached capture buffers ([4b22b26](https://github.com/sebastian-software/ferroni/commit/4b22b2627a1608320b6a5fb8c9ff3c72fa528dc7))
* reset cached capture buffers ([08396d3](https://github.com/sebastian-software/ferroni/commit/08396d359b651bda5016e54e2ff5e2828438534e))
* validate numbered backreference bounds ([baf82e7](https://github.com/sebastian-software/ferroni/commit/baf82e7fe5bc490457672a6baeae45e5829f47a0))
* validate numbered backreference bounds ([f437095](https://github.com/sebastian-software/ferroni/commit/f437095554aba307a852d0d455fc4415501ea15c))

## [1.3.0](https://github.com/sebastian-software/ferroni/compare/v1.2.8...v1.3.0) (2026-07-25)


### Features

* added new website ([b5a51a1](https://github.com/sebastian-software/ferroni/commit/b5a51a15397b595f80f81a45347b29a92e5b453b))
* **bench:** add fast C-vs-Rust smoke benchmark mode ([f2959fe](https://github.com/sebastian-software/ferroni/commit/f2959fe543610742ea56a31709f0261a2bb28fe5))
* **bench:** add memory comparison harness ([47dba7c](https://github.com/sebastian-software/ferroni/commit/47dba7c21ed3e6685a402126926d8bdc87a189a3))
* **bench:** split default suite from detailed C-vs-Rust benchmarks ([380e77a](https://github.com/sebastian-software/ferroni/commit/380e77a22e0064873b2a5a6fc7e8e2f318d3862a))
* **website:** add marketing homepage and publish docs ([2902f02](https://github.com/sebastian-software/ferroni/commit/2902f02b28e4fa2fee7681b1dbe22a791548da3d))


### Bug Fixes

* **bench:** remove unnecessary casts in capture end extraction ([eb1555a](https://github.com/sebastian-software/ferroni/commit/eb1555a22131f77bc300c2cc8b7f42fed60a9b92))
* **ci:** keep Cargo.lock in the MSRV lane to stop dependency drift ([5238076](https://github.com/sebastian-software/ferroni/commit/523807604c7147ae2e904b5bef13a960281bb7ff))
* **ci:** point pnpm setup to docs/package.json for version detection ([c07d0e0](https://github.com/sebastian-software/ferroni/commit/c07d0e033c0ec63ed6e6a131e42a1e108601393f))
* read version from Cargo.toml for Ardo footer display ([0e99fb9](https://github.com/sebastian-software/ferroni/commit/0e99fb978a2edd4f9f3dc3832fcc78a9dc67d686))
* **regcomp:** stabilize compat utf8 rewrites ([1f14097](https://github.com/sebastian-software/ferroni/commit/1f14097e4f860193079253ed395b24deb0c54b05))
* **release:** drop stale release-as pin and match existing v* tags ([91053ac](https://github.com/sebastian-software/ferroni/commit/91053ace567a78e7ae04334356524a6a43c57a87))
* repair the MSRV lane and Release Please versioning ([9c3cb0b](https://github.com/sebastian-software/ferroni/commit/9c3cb0b8c5bfd59df28757204e42e1aa15641244))
* **website:** restore H1 headings in MDX docs for proper rendering ([8c3fe0f](https://github.com/sebastian-software/ferroni/commit/8c3fe0f02f299930754fcc88ec5c5542088fe639))

## [1.2.8](https://github.com/sebastian-software/ferroni/compare/v1.2.7...v1.2.8) (2026-03-05)


### Bug Fixes

* **regexec:** guard capture stack indices in region population ([3c270c3](https://github.com/sebastian-software/ferroni/commit/3c270c35291b8f2a0008c76f53891e5492122606))
* **regexec:** guard stale capture stack refs during region population ([a949b17](https://github.com/sebastian-software/ferroni/commit/a949b174ffea6d9d5597c9db7c2b743123ab85e4))
* **regexec:** guard stale stack idx in is_empty_check_after_backtrack ([61bf200](https://github.com/sebastian-software/ferroni/commit/61bf2006ee7317b8d616a93fb2f9c74490e333af))

## [1.2.7](https://github.com/sebastian-software/ferroni/compare/v1.2.6...v1.2.7) (2026-03-04)


### Bug Fixes

* add lead bytes to opt map for negated CClass with mbuf ([44ef3c3](https://github.com/sebastian-software/ferroni/commit/44ef3c31d29c5e77d3105cff3f4d6b2c72ca5720))
* **ci:** use debug mode for compat_back, skip deep-recursion on MSRV ([297bf82](https://github.com/sebastian-software/ferroni/commit/297bf82e98a8b0b3da027a01e99384d13ef72718))


### Performance Improvements

* 28x faster CSS compilation via inverted case-fold and skip-if-present ([bd1c9a0](https://github.com/sebastian-software/ferroni/commit/bd1c9a0cfe0410f4dce328f143b4189f23a8b814))
* Aho-Corasick fast path for pure literal alternations ([05cd612](https://github.com/sebastian-software/ferroni/commit/05cd6126ae7731e6973c605142e704ded26c3987))
* **css:** add trie-based literal alternation optimization ([8a99c7c](https://github.com/sebastian-software/ferroni/commit/8a99c7c6e328e3871d5234b09496ba6c2007b217))
* **css:** lower literal alternation trie threshold from 8 to 4 ([0bb2c4a](https://github.com/sebastian-software/ferroni/commit/0bb2c4a4d6d24ca7324ade209384c6986e2d1797))
* extend AC fast path to captured literal alternations ([817c17e](https://github.com/sebastian-software/ferroni/commit/817c17ea910c525b8ac5540f5c520d0a6d78116c))
* extend trie optimizer for nested alternation patterns ([66ae8db](https://github.com/sebastian-software/ferroni/commit/66ae8dbcb2ebac05a1d1e72658f57bd2e18fcecd))
* **regset:** add first-byte prefilter map for regset dispatch ([e0685e1](https://github.com/sebastian-software/ferroni/commit/e0685e155c40acfcc77d59e9f542cc90bb8c8e05))
* thread-local MatchArg cache avoids heap alloc per search/match ([f68d57d](https://github.com/sebastian-software/ferroni/commit/f68d57db04473971159a7e598e0d7952941e88d7))
* unroll small exact quantifiers into flat bytecode ([2c33486](https://github.com/sebastian-software/ferroni/commit/2c33486d136ee6a45ed86112427f540c109dd1b9))

## [1.2.6](https://github.com/sebastian-software/ferroni/compare/v1.2.5...v1.2.6) (2026-03-02)


### Performance Improvements

* **css:** add ascii vm fastpaths and log rejected ideas ([63f79eb](https://github.com/sebastian-software/ferroni/commit/63f79ebfd27707c0d76341a9c5fee55027120d93))
* **css:** speed up scanner tm css path and anchor semantics ([52ba6d9](https://github.com/sebastian-software/ferroni/commit/52ba6d916dc5106b2b2ae46262771349220d1964))

## [1.2.5](https://github.com/sebastian-software/ferroni/compare/v1.2.4...v1.2.5) (2026-03-02)


### Performance Improvements

* reuse regset match state and skip no-capture region work ([03f67c7](https://github.com/sebastian-software/ferroni/commit/03f67c7eb0082a8cafd97ae355d694a930ebe4aa))
* speed up scanner css hot paths ([1d0e060](https://github.com/sebastian-software/ferroni/commit/1d0e060d45528c9be154c0c038beb3b71d5f1fc7))

## [1.2.4](https://github.com/sebastian-software/ferroni/compare/v1.2.3...v1.2.4) (2026-03-02)


### Bug Fixes

* **scanner:** avoid caching misses from truncated search ranges ([a440ddf](https://github.com/sebastian-software/ferroni/commit/a440ddfe9bd7d689ce4aa6c1e4923a2fa6eaf848))


### Performance Improvements

* **cclass:** add ascii fast paths for case-insensitive classes ([6c0cc0e](https://github.com/sebastian-software/ferroni/commit/6c0cc0ed7edb78dd3e16ada50e785bfd7e897502))
* **scanner:** improve CSS hot path matching ([2409817](https://github.com/sebastian-software/ferroni/commit/2409817560bc20c8b3ae7ff4ee88cedd08cc9ab0))
* **scanner:** reduce CSS warm-path overhead in matcher ([403e567](https://github.com/sebastian-software/ferroni/commit/403e567ea527bac559f2bc4ee9f6b3bc43b962c7))

## [1.2.3](https://github.com/sebastian-software/ferroni/compare/v1.2.2...v1.2.3) (2026-02-28)


### Performance Improvements

* strip redundant case-fold alternatives in lookbehind ([e76ba5e](https://github.com/sebastian-software/ferroni/commit/e76ba5e639eb10109ec9a7c298f38ac83403a799))

## [1.2.2](https://github.com/sebastian-software/ferroni/compare/v1.2.1...v1.2.2) (2026-02-28)


### Performance Improvements

* add character class star opcodes with lazy backtracking ([c7e7dfb](https://github.com/sebastian-software/ferroni/commit/c7e7dfbfaeb65e3cddf2b5d8835547e6c104c97a))
* add PeekNext star variants with memrchr-accelerated backtracking ([0986a1a](https://github.com/sebastian-software/ferroni/commit/0986a1ab40a4271c58dd6d2a3dd6e1beae89bcdb))
* use regset position-lead path for uncached scanner searches ([3ee6f31](https://github.com/sebastian-software/ferroni/commit/3ee6f31694d7632cfe8cf036698a7dbcba43af47))

## [1.2.1](https://github.com/sebastian-software/ferroni/compare/v1.2.0...v1.2.1) (2026-02-27)


### Performance Improvements

* compact MemPtr from 16 to 8 bytes, shrink StackEntry from 56 to 40 bytes ([6ff71a5](https://github.com/sebastian-software/ferroni/commit/6ff71a5122cde815a24935a9ca5e293cefe25376))
* reuse MatchArg across RegSet position-lead loop ([0ad4f71](https://github.com/sebastian-software/ferroni/commit/0ad4f71fa4bbe30f6e73b1ad42c1159c158624f8))

## [1.2.0](https://github.com/sebastian-software/ferroni/compare/v1.1.0...v1.2.0) (2026-02-27)


### Features

* major Scanner performance improvements for TextMate grammar workloads ([e829b55](https://github.com/sebastian-software/ferroni/commit/e829b559cd43513a134c70a1e92ab4bb42af734d))


### Performance Improvements

* add first-byte dispatch table for RegSet position-lead search ([a94ea51](https://github.com/sebastian-software/ferroni/commit/a94ea5173eeac2750617dcab0f85212a72531d34))
* add memchr-based position skipping for RegSet search ([134c6fe](https://github.com/sebastian-software/ferroni/commit/134c6fe561d395825f270da5331db13e0be9aff6))
* batch Unicode range compilation and first-byte pre-filter ([6ee7690](https://github.com/sebastian-software/ferroni/commit/6ee76901081249a51fc76a250c6cf9193a2b3b59))
* deduplicate regex compilation and add range narrowing in Scanner ([111d63e](https://github.com/sebastian-software/ferroni/commit/111d63e94973a06ebb096f0cb8b3c6494389455a))
* hoist region resize out of search loops, use idiomatic fill ([59d8412](https://github.com/sebastian-software/ferroni/commit/59d8412341f116a9b066bb634d9f1ce4b04748aa))

## [1.1.0](https://github.com/sebastian-software/ferroni/compare/v1.0.1...v1.1.0) (2026-02-16)


### Features

* add Scanner API compatible with vscode-oniguruma ([69606e9](https://github.com/sebastian-software/ferroni/commit/69606e9cad0bf29558a8a8b9cc0e672d1119133b))
* add vscode-oniguruma C scanner benchmarks ([ad96196](https://github.com/sebastian-software/ferroni/commit/ad96196d0f883dec0a552d359fa2f8f37d299962))


### Performance Improvements

* optimize scanner warm path with lazy MatchArg and SmallVec captures ([8ef6252](https://github.com/sebastian-software/ferroni/commit/8ef6252f08b50e594c44e493a2a9756e9d3ab3cd))

## [1.0.1](https://github.com/sebastian-software/ferroni/compare/v1.0.0...v1.0.1) (2026-02-15)


### Bug Fixes

* run cargo fmt and bump MSRV from 1.80 to 1.81 ([1306df0](https://github.com/sebastian-software/ferroni/commit/1306df075e26c188081ec6e2d5eb6f59927b86f1))

## [1.0.0](https://github.com/sebastian-software/ferroni/compare/v0.1.0...v1.0.0) (2026-02-15)


### ⚠ BREAKING CHANGES

* onig_new() return type changed from Result<RegexType, i32> to Result<RegexType, RegexError>. OnigOptionType is now a bitflags struct instead of a u32 type alias. RegexType fields are pub(crate). Syntax parameters take references instead of raw pointers.

### Features

* add code coverage infrastructure and improve coverage to &gt;80% ([d31210b](https://github.com/sebastian-software/ferroni/commit/d31210b6e3937fccde10c470992be9515ac2fdbc))
* add idiomatic Rust API layer and type-safe internals ([25e4505](https://github.com/sebastian-software/ferroni/commit/25e4505763efd6e44bb665dbe8cb302341be48a5))
* implement 9 missing C API functions for ~99% API parity ([d7ebbda](https://github.com/sebastian-software/ferroni/commit/d7ebbdab954cebd85977306b9c6de865f793b954))


### Bug Fixes

* **ci:** resolve clippy, format, and MSRV failures ([41580d0](https://github.com/sebastian-software/ferroni/commit/41580d057d188267f070cf2c7c850bff95b7d3e3))

## 0.1.0 (2026-02-13)


### Features

* achieve 100% C test parity with full Unicode text segmentation ([03b82fb](https://github.com/sebastian-software/ferroni/commit/03b82fbc0df09fea76fcab39db746859470a1b2a))
* add ASCII encoding implementation (encodings/ascii.rs) ([3e377c2](https://github.com/sebastian-software/ferroni/commit/3e377c21719b9ba714d5990e14a9cbe7b329ff23))
* add character class parser, group parser, and smoke tests (regparse.rs) ([46502a6](https://github.com/sebastian-software/ferroni/commit/46502a669c15ace6fd33fa8e7229fd3c9f67863b))
* add compiler infrastructure and code generation (regcomp.rs) ([7f1365f](https://github.com/sebastian-software/ferroni/commit/7f1365fd65472ce3e94727477296857c4f800c83))
* add Criterion benchmark suite comparing Rust port vs C original ([caae133](https://github.com/sebastian-software/ferroni/commit/caae1336b063028d60bf792501e368898f1fe770))
* add Encoding trait and shared utilities (regenc.rs) ([2dfb1da](https://github.com/sebastian-software/ferroni/commit/2dfb1da19273c652c3885e4f323d8fa55f905dee))
* add full Unicode property support (\p{...}, \pL) ([22dab14](https://github.com/sebastian-software/ferroni/commit/22dab14ce8840a4beac9779b4242d41f6715692f))
* add internal types, OpCode, and regex_t (regint.rs) ([791fef1](https://github.com/sebastian-software/ferroni/commit/791fef1d1f93002a3921a92ad9d4990201b8143d))
* add OnigCaptureTreeNode helpers and OnigRegion convenience methods ([8286a76](https://github.com/sebastian-software/ferroni/commit/8286a768468017e0dc2a9552d17083caa62535c8))
* add parser AST types and supporting structures (regparse_types.rs) ([ba6db3e](https://github.com/sebastian-software/ferroni/commit/ba6db3e772f94a9d5de23a50cd01f8de7c5d62e3))
* add parser infrastructure, tokenizer, and recursive descent parser (regparse.rs) ([20c878c](https://github.com/sebastian-software/ferroni/commit/20c878ceecef76d6e25f44f9684bd81f6cbbd2f2))
* add parser support for \y/\Y boundaries, capture history, (?y{g/w}) ([5cc2a6c](https://github.com/sebastian-software/ferroni/commit/5cc2a6c92ffdd1c71f978f67812b92935e32c8a0))
* add public API, UTF-8 support, integration tests, and error module ([808ca40](https://github.com/sebastian-software/ferroni/commit/808ca40512fc615139d7f8f3b14be5cdc738964b))
* add public types and constants (oniguruma.rs) ([cc56ecb](https://github.com/sebastian-software/ferroni/commit/cc56ecb479e9b02350be5949829d9d446f434720))
* add regtrav (capture tree traversal) and regset (multi-regex set) ([d1ff11e](https://github.com/sebastian-software/ferroni/commit/d1ff11eff00fdc26b4d983ad27f36484841efb14))
* add syntax definitions for all 12 regex flavors (regsyntax.rs) ([996e256](https://github.com/sebastian-software/ferroni/commit/996e25656a3d800553093708d40d5105fc1b3765))
* add tune_tree pass with empty-loop detection ([5d21f99](https://github.com/sebastian-software/ferroni/commit/5d21f999f9f677349dfde291f9aaa0c9fa9410fa))
* add Unicode module with stub functions (unicode/mod.rs) ([67d0538](https://github.com/sebastian-software/ferroni/commit/67d053876d3e33f7d1bd4067b04d0d0400ecb3d2))
* add UTF-8 encoding implementation (encodings/utf8.rs) ([bf63451](https://github.com/sebastian-software/ferroni/commit/bf63451b4c1f944b5c0f7e1b109e6a4385a113b8))
* add VM executor with backtracking engine (regexec.rs) ([964eca3](https://github.com/sebastian-software/ferroni/commit/964eca30df81a7ff8f95d9998c2d2a01b6822d28))
* case-insensitive char class range expansion via apply_all_case_fold ([7ec41c8](https://github.com/sebastian-software/ferroni/commit/7ec41c8d308fb4250cf9271f7fd31463f41b113b))
* case-insensitive matching, lookbehind, cc_intersect fix (831 pass, 0 ignored) ([0a17c14](https://github.com/sebastian-software/ferroni/commit/0a17c14fa298de387065f587093785a6c815bf5e))
* compile {0} quantifier bodies containing CALLED groups ([cdc9676](https://github.com/sebastian-software/ferroni/commit/cdc9676905559caf005f9b8ebdaf8d7f6b9aeb19))
* detect too-big repeat range in nested fixed quantifiers (1169 passing, 184 ignored) ([45c1d32](https://github.com/sebastian-software/ferroni/commit/45c1d322d3f03a1c0f7245efdc61f77c54d8e6b2))
* enhance compiler with lookbehind validation, case-fold checks, absent stopper ([2dcd9bf](https://github.com/sebastian-software/ferroni/commit/2dcd9bf50350fab14b186be324a0021ff4171b0a))
* handle IfElse in node_char_len for lookbehind (1446 passing, 22 ignored) ([9feb82b](https://github.com/sebastian-software/ferroni/commit/9feb82b7bda35b62a04d45757cbbc11b9e5ab3a4))
* implement (?C) dont-capture-group option (1297 passing, 171 ignored) ([45ca90b](https://github.com/sebastian-software/ferroni/commit/45ca90b16e8e57a91e5b3e88574c355d2377a27f))
* implement (?I), (?W), (?D), (?S), (?P) option letters (1294 passing, 174 ignored) ([fa90c05](https://github.com/sebastian-software/ferroni/commit/fa90c05b8f4de49d6752ef93e0d6cf027c4b54b0))
* implement (?L) find-longest option (1306 passing, 162 ignored) ([c3e933f](https://github.com/sebastian-software/ferroni/commit/c3e933fea85b60e0d6239f0325cec172840489f9))
* implement (*FAIL) callout and (*NAME) error (1443 passing, 25 ignored) ([1f7e74e](https://github.com/sebastian-software/ferroni/commit/1f7e74e0d0030442f9b0b51e8a6b7bc0e62ab189))
* implement \g&lt;0&gt; whole-pattern self-call support ([ba16807](https://github.com/sebastian-software/ferroni/commit/ba1680768c7c1cef8d1048d2c2a2e661cb14c44e))
* implement \g&lt;name&gt;/\g&lt;num&gt; subroutine calls with CALL/RETURN opcodes ([98c7357](https://github.com/sebastian-software/ferroni/commit/98c73578037fa133817bcc2ba964f1d3a82b946c))
* implement \k&lt;name&gt; named backref tokenizer with level syntax ([d459659](https://github.com/sebastian-software/ferroni/commit/d459659388ad1561d4a490c9fd1c585e2ce116e7))
* implement \R general newline support (1179 passing, 174 ignored) ([2c94af0](https://github.com/sebastian-software/ferroni/commit/2c94af079e95a338c206cf18439187368aed128f))
* implement \X grapheme cluster via TextSegmentBoundary (1453 passing, 15 ignored) ([5ba09fe](https://github.com/sebastian-software/ferroni/commit/5ba09fed6e8e8aff998d7cc09bedf89a482bea67))
* implement 28 missing API functions for 93% API parity ([38af410](https://github.com/sebastian-software/ferroni/commit/38af41076dc74a3a910a018d21ad837ea87557a6))
* implement 3-pass call-node tuning (tune_call, tune_call2, tune_called_state) ([bfc8a80](https://github.com/sebastian-software/ferroni/commit/bfc8a80f99a4667691c6be09ce01adca8a7c69af))
* implement backref levels \k&lt;1+n&gt; for recursion (1462 passing, 6 ignored) ([5b642fd](https://github.com/sebastian-software/ferroni/commit/5b642fd3edad63fa42531bf1432c70a491ae03ab))
* implement backward search and add safety limit tests ([3b5dbb0](https://github.com/sebastian-software/ferroni/commit/3b5dbb06bee2d657f5465c5d40e3f36cba1d57ce))
* implement case-insensitive backrefs, multi-backrefs, and backref check ([8b4f93a](https://github.com/sebastian-software/ferroni/commit/8b4f93a121d0729dae751d8275dcae0a13cbe8cc))
* implement complete executor public API ([79a3942](https://github.com/sebastian-software/ferroni/commit/79a39426d6ea0c8f83f43febde29712bdae7822b))
* implement complete optimization subsystem (~35 functions, ~2260 LOC) ([5045b6b](https://github.com/sebastian-software/ferroni/commit/5045b6b2a9db846f230297f51181377c471527ee))
* implement conditional patterns (?(1)then|else) with backref checker ([9427277](https://github.com/sebastian-software/ferroni/commit/94272779734f3cfc296372f979b9c802dc7c14b0))
* implement full 6x6 ReduceTypeTable for nested quantifier reduction ([c72ed42](https://github.com/sebastian-software/ferroni/commit/c72ed424a38f6ea4101f215d7ebeb800be30ae7c))
* implement lookbehind reduction and string expansion in tune_tree ([935faeb](https://github.com/sebastian-software/ferroni/commit/935faeb312e374bb40000f69959e9a61966efbe2))
* implement MEM_END_REC, CAPTURE_ONLY_NAMED_GROUP, and grapheme cluster \X (1458 passing, 10 ignored) ([aadafc8](https://github.com/sebastian-software/ferroni/commit/aadafc8df30f2628f334339ff0b7b52af503206f))
* implement multi-char case fold expansion in char classes (1450 passing, 18 ignored) ([5c6ec68](https://github.com/sebastian-software/ferroni/commit/5c6ec68c7ebf178b7e897db5355d321cf3c9d271))
* implement multi-codepoint \x{} and \o{} syntax with range support (1205 passing, 148 ignored) ([eba0d41](https://github.com/sebastian-software/ferroni/commit/eba0d4155560eaa6955625089ddb207125edb8b3))
* implement never-ending recursion detection (1460 passing, 8 ignored) ([e6ab6b2](https://github.com/sebastian-software/ferroni/commit/e6ab6b27d4d28bb9f055f15f1f09aac213a4ec6d))
* implement safety limits (retry/time/stack) for match engine ([fd5cb4b](https://github.com/sebastian-software/ferroni/commit/fd5cb4b21f85735666fe45b3c1d5de7571faea2d))
* implement tune_next, is_exclusive, and automatic possessification ([c4c7391](https://github.com/sebastian-software/ferroni/commit/c4c7391195e1d82e7ee8b99ce70d2f2abdb8db77))
* implement UTF-8 raw byte validation (1313 passing, 155 ignored) ([8362302](https://github.com/sebastian-software/ferroni/commit/83623028d7d63d3cb44b757bfe6c67f04637f001))
* port 257 more tests from C test_utf8.c (648 passing, 80 ignored) ([5be130d](https://github.com/sebastian-software/ferroni/commit/5be130dfab3e1fd63f009b58cbe804f9f003b0a5))
* port 273 more tests from C test_utf8.c (963 passing, 141 ignored) ([03792e2](https://github.com/sebastian-software/ferroni/commit/03792e217b04a7fbe374a8a012e64c84328b0da8))
* port 328 new tests from C test_utf8.c, fix string-split for quantifiers ([72c9f79](https://github.com/sebastian-software/ferroni/commit/72c9f79d6cec4ac7508ebcfdd6c8016a43ed1bb9))
* port 371 more tests from C test_utf8.c lines 1411-1791 (1066 passing, 287 ignored) ([341f788](https://github.com/sebastian-software/ferroni/commit/341f788815c3ab43ba987d5bac92b1d09f1bd38b))
* port remaining C tests for 100% coverage, fix \K keep support ([c4aa2ec](https://github.com/sebastian-software/ferroni/commit/c4aa2ecc3b55527314b220f24c12387cb7880439))
* support (*FAIL) in conditional condition (1447 passing, 21 ignored) ([660ad20](https://github.com/sebastian-software/ferroni/commit/660ad2089ef2f3c8157c46c6cf0baffe43250093))
* support \g&lt;n&gt; subroutine calls in lookbehind (1464 passing, 4 ignored) ([21a30cd](https://github.com/sebastian-software/ferroni/commit/21a30cdc4aca9e5b4bae4aa202ea9740d98ac834))
* un-ignore lookbehind backref tests (1440 passing, 28 ignored) ([cc3e5b7](https://github.com/sebastian-software/ferroni/commit/cc3e5b7a1dbbb3e95c9231ed039c15b7c4f327da))
* Unicode case folding with multi-char fold support (ß↔ss, ſ↔s) ([39ef77b](https://github.com/sebastian-software/ferroni/commit/39ef77b1c8b4cb439d2f21d90ccd4aa4d6b6cad9))


### Bug Fixes

* 100% syntax and options test parity with 19 fixes ([8251944](https://github.com/sebastian-software/ferroni/commit/8251944f0a52b08fb9c8c6ceb10717e0c3c79a86))
* backward search, text segment boundary, and add test suites ([71cea23](https://github.com/sebastian-software/ferroni/commit/71cea232d651bd08a56e9cb750d613eb444f41de))
* BMH forward search fallthrough causing 360x no-match regression ([5f05d11](https://github.com/sebastian-software/ferroni/commit/5f05d1152536b194b1f6e707a47702b3c2721232))
* conditional then/else splitting with prs_branch (1445 passing, 23 ignored) ([cef41d2](https://github.com/sebastian-software/ferroni/commit/cef41d23ccbb76f7abd5f1a0ba32fd21812acc00))
* correct EmptyCheckEnd vs EmptyCheckEndMemst opcode selection (1452 passing, 16 ignored) ([412fee7](https://github.com/sebastian-software/ferroni/commit/412fee7f7b83b4dedef07eb9b32f5c060951445d))
* correct test porting typo for FB06 case fold test (1451 passing, 17 ignored) ([dcedd7e](https://github.com/sebastian-software/ferroni/commit/dcedd7e2ec68366b58e7e442ae36109bb77861a0))
* handle [[::]] empty POSIX bracket as nested char class (1314 passing, 154 ignored) ([57f1b62](https://github.com/sebastian-software/ferroni/commit/57f1b62160b9fee0d4376843010d7f7d84c8f90f))
* inline (?i) option scoping — parse rest of pattern as option body ([b7a9d21](https://github.com/sebastian-software/ferroni/commit/b7a9d2163bf14f9ecb1e3c090565a0d33d6ea90a))
* negative lookbehind compilation and variable-length alt splitting ([0cc9d01](https://github.com/sebastian-software/ferroni/commit/0cc9d01ec56a3413a878ac27c0743f0be07155ed))
* parser multi-byte safety, comment groups, and string optimization ([51a0a17](https://github.com/sebastian-software/ferroni/commit/51a0a17032dcf88fe686eaa1b51fd65bcf5f75e6))
* replace broken trigraph test, add group quantifier tests ([8eedb5c](https://github.com/sebastian-software/ferroni/commit/8eedb5ce77352b0c3b189408014d71c13bf7255e))


### Performance Improvements

* enable thin LTO and update benchmarks ([b7976bc](https://github.com/sebastian-software/ferroni/commit/b7976bc9626fb16b60fff6af91e0129e4cb5c5fa))
* replace hand-written byte scans with SIMD-accelerated memchr ([bf8042d](https://github.com/sebastian-software/ferroni/commit/bf8042d2b426ae3c11fa13ee4ebe9409bfee10c2))
* reuse VM stack across match_at calls and use u32 for Unicode ranges ([96025c1](https://github.com/sebastian-software/ferroni/commit/96025c1b17c67d15e9009cbb14a67b82a0b2dfe6))
