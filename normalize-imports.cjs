const fs = require("fs");
const path = require("path");

const root = process.cwd();
const ext = ".js";
const jsFiles = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (full.endsWith(".js")) {
      jsFiles.push(full);
    }
  }
}
walk(root);

const changed = [];
for (const file of jsFiles) {
  let content = fs.readFileSync(file, "utf8");
  const original = content;
  content = content.replace(
    /(import\s+[\s\S]*?from\s*['"])(\.\.?(?:[^'"\\]*))(?!\.js|\.css|\.json|\.svg|\.png|\.jpg|\.jpeg|\.gif|\.webp|\.module\.css|\.scss)(['"])/g,
    (match, prefix, pth, suffix) => {
      if (pth.startsWith(".")) {
        const dir = path.dirname(file);
        const candidate = path.resolve(dir, pth + ".js");
        if (fs.existsSync(candidate)) return `${prefix}${pth}.js${suffix}`;
        const candidateIndex = path.resolve(dir, pth, "index.js");
        if (fs.existsSync(candidateIndex)) return `${prefix}${pth}/index.js${suffix}`;
        const candidateTs = path.resolve(dir, pth + ".ts");
        if (fs.existsSync(candidateTs)) return `${prefix}${pth}.js${suffix}`;
        const candidateTsx = path.resolve(dir, pth + ".tsx");
        if (fs.existsSync(candidateTsx)) return `${prefix}${pth}.js${suffix}`;
      }
      return match;
    },
  );
  content = content.replace(
    /(import\s+['"])(\.\.?(?:[^'"\\]*))(?!\.js|\.css|\.json|\.svg|\.png|\.jpg|\.jpeg|\.gif|\.webp|\.module\.css|\.scss)(['"])/g,
    (match, prefix, pth, suffix) => {
      if (pth.startsWith(".")) {
        const dir = path.dirname(file);
        const candidate = path.resolve(dir, pth + ".js");
        if (fs.existsSync(candidate)) return `${prefix}${pth}.js${suffix}`;
        const candidateIndex = path.resolve(dir, pth, "index.js");
        if (fs.existsSync(candidateIndex)) return `${prefix}${pth}/index.js${suffix}`;
        const candidateTs = path.resolve(dir, pth + ".ts");
        if (fs.existsSync(candidateTs)) return `${prefix}${pth}.js${suffix}`;
        const candidateTsx = path.resolve(dir, pth + ".tsx");
        if (fs.existsSync(candidateTsx)) return `${prefix}${pth}.js${suffix}`;
      }
      return match;
    },
  );
  if (content !== original) {
    fs.writeFileSync(file, content, "utf8");
    changed.push(path.relative(root, file));
  }
}
console.log("updated files:", changed.length);
for (const f of changed) console.log("  ", f);
