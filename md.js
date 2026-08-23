import fs from "fs";
import { marked } from "marked";

marked.use({
  mangle: false,
  headerIds: false
});

const markdownString = fs.readFileSync("sample.md", "utf-8");

const htmlString = marked.parse(markdownString);

fs.writeFileSync("sample.html", htmlString, "utf-8");