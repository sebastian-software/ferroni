/* eslint-disable security/detect-non-literal-fs-filename -- Paths come from the generated local route manifest and build output. */
import { readdir, readFile } from "node:fs/promises";

function requireFragment(html, fragment, label) {
  if (!html.includes(fragment)) throw new Error(`${label} is missing ${fragment}`);
}

const output = new URL("../build/client/", import.meta.url);
const { version, navigation } = JSON.parse(
  await readFile(new URL("../app/data/site.json", import.meta.url), "utf8"),
);
/** A selector list split at its top-level commas, so `:is(a, b)` stays whole. */
function selectorList(prelude) {
  const selectors = [""];
  let depth = 0;
  for (const char of prelude) {
    if (char === "(") depth += 1;
    if (char === ")") depth -= 1;
    if (char === "," && depth === 0) selectors.push("");
    else selectors[selectors.length - 1] += char;
  }
  return selectors;
}

// Shared presentation lives in ferramenta-family. The site styles only its own
// homepage specimens, next to their components, under the fr- prefix.
const appFiles = await readdir(new URL("../app/", import.meta.url), { recursive: true });
for (const file of appFiles.filter((name) => name.endsWith(".css"))) {
  if (!file.startsWith("components/")) {
    throw new Error(
      `Keep ${file} beside its specimen in app/components/, or in ferramenta-family.`,
    );
  }
  const css = await readFile(new URL(`../app/${file}`, import.meta.url), "utf8");
  const preludes = css
    .replaceAll(/\/\*[\s\S]*?\*\//g, "")
    .split("{")
    .slice(0, -1)
    .map((chunk) =>
      chunk.slice(Math.max(chunk.lastIndexOf("}"), chunk.lastIndexOf(";")) + 1).trim(),
    )
    .filter((prelude) => !prelude.startsWith("@"));
  for (const selector of preludes.flatMap((prelude) => selectorList(prelude))) {
    if (!/\.fr-/.test(selector)) {
      throw new Error(`${file}: scope "${selector.trim()}" to an fr- class.`);
    }
  }
}

// Every page stands on Monografie (ADR-0012 in ferramenta): no class of the Ferra
// theme or the original kit survives. Only Ferra's identity assets keep the name.
const ferraIdentity = new Set(["ferra-mark", "ferra-instrument", "ferra-workshop-logo"]);
function ferraClasses(html) {
  return [...html.matchAll(/class="([^"]*)"/g)]
    .flatMap(([, value]) => value.split(/\s+/))
    .filter((name) => /^(?:ferra|fam)-/.test(name) && !ferraIdentity.has(name));
}

// No source imports the Ferra theme or the original kit, and no built
// stylesheet carries a selector of theirs.
const theme =
  /ferramenta-family\/(?:ferra(?:-ardo|-tokens|-fonts)?\.css|ferra"|landing\.css|chrome\.css)/;
for (const file of appFiles.filter((name) => /\.(?:tsx?|mdx?|css)$/.test(name))) {
  const source = await readFile(new URL(`../app/${file}`, import.meta.url), "utf8");
  if (theme.test(source))
    throw new Error(`app/${file} imports the Ferra theme or the original kit.`);
}
const builtAssets = await readdir(new URL("assets/", output));
for (const file of builtAssets.filter((name) => name.endsWith(".css"))) {
  const css = await readFile(new URL(`assets/${file}`, output), "utf8");
  if (/\.(?:ferra-(?!mark|instrument|workshop-logo)|fam-)[a-z]/.test(css)) {
    throw new Error(`build/client/assets/${file} carries the Ferra theme or the original kit.`);
  }
}

const routes = ["/", ...navigation.flatMap((section) => section.pages.map((page) => page.href))];
for (const route of routes) {
  const file = route === "/" ? "index.html" : `${route.slice(1)}/index.html`;
  const source = await readFile(new URL(file, output), "utf8");
  const html = source.replaceAll(/<!--.*?-->/g, "");
  for (const fragment of [
    'class="mono-header"',
    'class="mono-footer"',
    'rel="icon"',
    `<span class="mono-release" title="Current release">v${version}</span>`,
    "https://ferramenta.dev",
  ]) {
    requireFragment(html, fragment, route);
  }
  for (const [tag, pattern] of [
    ["h1", /<h1(?:\s|>)/g],
    ["main", /<main(?:\s|>)/g],
  ]) {
    if ((html.match(pattern) ?? []).length !== 1) {
      throw new Error(`${route} must have one ${tag}.`);
    }
  }
  if (html.includes('class="ardo-header') || html.includes('class="ardo-footer')) {
    throw new Error(`${route} must use the family chrome once.`);
  }
  if (route !== "/" && !html.includes('class="ardo-sidebar ')) {
    throw new Error(`${route} is missing its documentation navigation.`);
  }
  if (route !== "/" && !html.includes('class="mono mono-docs')) {
    throw new Error(`${route} must stand on the Monografie documentation page.`);
  }
  // Rust and pattern examples must reach Ferriki. Diagnostics and text diagrams stay literal.
  for (const [block] of html.matchAll(/<pre\b[^>]*>[\s\S]*?<\/pre>/gu)) {
    if (block.includes("data-output=") || block.includes('class="language-text"')) continue;
    if (!/<span [^>]*(?:color:|--shiki-light:)/u.test(block))
      throw new Error(
        `${route} contains an example without syntax highlighting: ${block.slice(0, 100)}`,
      );
  }
  const leftovers = ferraClasses(html);
  if (leftovers.length > 0) {
    throw new Error(`${route} still renders ${JSON.stringify([...new Set(leftovers)])}.`);
  }
}

const home = await readFile(new URL("index.html", output), "utf8");
// The opening is the 21:9 banner, its headline in light letters on the dark side,
// and the proven figures follow it, each linking to the chapter that shows it.
const banner = home.match(/<img [^>]*class="mono-banner-photo"[^>]*>/gu) ?? [];
if (banner.length !== 1 || !/<div class="mono-banner" [^>]*data-source="banner"/u.test(home)) {
  throw new Error("Open on the banner photograph, not the faded opening.");
}
requireFragment(banner[0], "1280w", "Small banner");
requireFragment(banner[0], "2880w", "Large banner");
const bannerCopy = /<div class="mono-banner-copy"[^>]*>([\s\S]*?)<\/div><\/div><\/div>/u.exec(home);
if (!bannerCopy?.[1].includes("<h1")) throw new Error("Set the headline on the banner.");
const figures =
  /<div class="mono-edition mono-hero-after"><ul class="mono-hero-figures">([\s\S]*?)<\/ul>/u.exec(
    home,
  );
const figureLinks = [...(figures?.[1] ?? "").matchAll(/<a href="#([^"]+)"/gu)].map(([, id]) => id);
if (figureLinks.length < 2 || figureLinks.length > 4) {
  throw new Error("Follow the banner with two to four proven figures.");
}
for (const id of figureLinks) {
  if (!home.includes(`id="${id}"`)) throw new Error(`Hero figure links to missing chapter #${id}.`);
}
if (!/<div class="mono-banner-pitch">[\s\S]*?cargo add ferroni[\s\S]*?<\/section>/u.test(home)) {
  throw new Error("Offer the install command inside the banner.");
}
// The page ends on the light ecosystem band, after the installation.
const [installAt, finaleAt] = ['id="install"', 'id="fr-origin"'].map((id) => home.indexOf(id));
if (installAt === -1 || finaleAt < installAt || home.includes('class="mono-close"')) {
  throw new Error("End the homepage on the ecosystem finale, after the installation.");
}
const finale = home.slice(finaleAt);
for (const fragment of [
  "https://github.com/kkos/oniguruma",
  "https://github.com/microsoft/vscode-oniguruma",
  "BSD-2-Clause",
  "https://ferriki.dev",
  "https://ferrigura.dev",
  "https://ferrolink.dev",
  "https://oss.sebastian-software.com",
  "https://sebastian-consulting.com",
]) {
  requireFragment(finale, fragment, "Ecosystem finale");
}

const photographs = [
  ...(home.match(/<img [^>]*class="mono-photograph"[^>]*>/gu) ?? []),
  ...(home.match(/<figure class="mono-interlude"><img [^>]*>/gu) ?? []),
];
if (photographs.length !== 5 || new Set(photographs).size !== 5) {
  throw new Error("Show four photographs and one interlude below the banner.");
}
for (const photo of photographs) {
  requireFragment(photo, "960w", "Small photograph");
  requireFragment(photo, "2160w", "Large photograph");
}
for (const part of ["mono-magazine", "mono-matrix", "mono-install", "fr-scan", "fr-pattern"]) {
  requireFragment(home, `class="${part}"`, "Interactive homepage");
}
for (const id of [
  "install",
  "fr-run",
  "fr-why",
  "fr-syntax",
  "fr-scanner",
  "fr-precompiled",
  "fr-speed",
  "fr-safety",
  "fr-fit",
  "project-status",
  "fr-start",
  "work",
]) {
  if (!home.includes(`id="${id}"`))
    throw new Error(`Preserve the published homepage anchor #${id}.`);
}
if (home.includes("mono-benchmark-table") || !/class="mono [^"]+ fr-home"/u.test(home)) {
  throw new Error("The homepage should wear the Foundry surface and link to detailed benchmarks.");
}

const benchmarkSource = await readFile(new URL("perf/regex-workloads/index.html", output), "utf8");
const benchmark = benchmarkSource.replaceAll(/<!--.*?-->/g, "");
const summary = JSON.parse(
  await readFile(new URL("../app/data/production-summary.json", import.meta.url), "utf8"),
);
for (const platform of summary.platforms) {
  for (const phase of ["steady", "compile", "first_use"]) {
    requireFragment(
      benchmark,
      `id="comparison-${platform.profile}-${phase}"`,
      "Static benchmark page",
    );
    for (const entry of platform.comparisons.filter(
      (pair) =>
        pair.lane === phase &&
        ["c", "onigmo", "pcre2", "pcre2_jit", "fancy_regex", "regex"].includes(pair.engine),
    )) {
      requireFragment(
        benchmark,
        `${entry.family_weighted_ratio.toFixed(2)}×`,
        `${platform.profile}/${phase}/${entry.engine}`,
      );
    }
  }
}
if (!builtAssets.some((file) => /^search-index-.*\.js$/.test(file))) {
  throw new Error("The site must ship its static search index.");
}
console.log(
  `Verified shared chrome, navigation, release data and benchmark evidence across ${routes.length} pages.`,
);
