const chokidar = require("chokidar");
const path = require("path");

const watcher = chokidar.watch("C:/Users/raymond/Projects/angular-tailwind4/test.scss", { // Watch the current directory
  persistent: true,
  usePolling: true, // Helps on Windows
  interval: 100, // Increases polling frequency
});

watcher.on("all", (event, filePath) => {
  console.log(`Event: ${event}, File: ${filePath}`);
});

console.log("✅ Watching for ANY file changes in this directory...");
