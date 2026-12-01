const { readFileSync } = require("node:fs");
const { join } = require("node:path");

module.exports = (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "public, max-age=60");
  const projects = JSON.parse(
    readFileSync(join(__dirname, "..", "projects.json"), "utf8")
  );
  res.status(200).json(projects);
};
