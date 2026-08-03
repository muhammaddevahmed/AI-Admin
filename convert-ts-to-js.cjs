const fs = require("fs");
const path = require("path");
const ts = require("typescript");

const root = process.cwd();
const exts = [".ts", ".tsx"];
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (exts.includes(path.extname(entry.name))) {
      files.push(full);
    }
  }
}

walk(root);

for (const file of files) {
  const rel = path.relative(root, file);
  const source = fs.readFileSync(file, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: {
      jsx: ts.JsxEmit.Preserve,
      target: ts.ScriptTarget.ES2020,
      module: ts.ModuleKind.ESNext,
      allowSyntheticDefaultImports: true,
      esModuleInterop: true,
      strict: false,
    },
    fileName: file,
  }).outputText;
  const outFile = file.replace(/\.(ts|tsx)$/, ".js");
  fs.writeFileSync(outFile, output, "utf8");
  console.log("converted", rel, "->", path.relative(root, outFile));
}
