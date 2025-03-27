/**
 * @file WebStorm File Watcher Configuration for `add-tailwind-reference.js`
 *
 * This JSDoc comment provides instructions for setting up a WebStorm File Watcher
 * to automatically manage `@reference` lines in SCSS files based on the presence of `@apply`.
 *
 * @example
 * // 1. Open WebStorm Settings:
 * //    File > Settings... (or WebStorm > Preferences... on macOS)
 * //    Navigate to Tools > File Watchers.
 *
 * // 2. Add a New File Watcher:
 * //    Click the + (Add) button.
 * //    Select Custom.
 *
 * // 3. Configure the File Watcher:
 * //    Name: add-tailwind-reference (or any descriptive name).
 * //    Files to Watch:
 * //      File type: SCSS style sheet.
 * //      Scope: Project Files.
 * //      Track only root files: (Leave unchecked unless needed).
 * //    Tool to Run on Changes:
 * //      Program: C:\Program Files\nodejs\node (Adjust if your Node.js path is different).
 * //      Arguments: add-tailwind-reference.js $FilePath$
 * //        - `add-tailwind-reference.js`: The name of your script.
 * //        - `$FilePath$`: WebStorm macro for the changed file's path.
 * //      Output paths to refresh: (Leave blank or add specific paths).
 * //      Working directory: $ContentRoot$.
 * //      Environment variables: (Leave as is).
 * //    Advanced Options:
 * //      Auto-save edited files to trigger the watcher: (Check for immediate execution on save).
 * //      Trigger the watcher on external changes: (Check to trigger on external modifications).
 * //      Trigger the watcher regardless of syntax errors: (Check with caution).
 * //      Create output file from stdout: (Leave unchecked).
 * //    Show console: On error.
 * //    Output filters: (Leave blank or add regex filters).
 *
 * // 4. Click OK to save the configuration.
 *
 * @remarks
 * - Ensure the Node.js path is correct.
 * - Place `add-tailwind-reference.js` in the project root or a discoverable location.
 * - Verify file permissions for Node.js.
 * - Use `console.log()` in the script for debugging.
 *
 * @see {@link https://www.jetbrains.com/help/webstorm/file-watchers.html WebStorm File Watchers Documentation}
 * @see {@link https://nodejs.org/ Node.js Official Website}
 *
 * @param {string} $FilePath$ - The absolute path of the SCSS file that triggered the watcher. (WebStorm macro)
 * @param {string} $ContentRoot$ - The root directory of the project. (WebStorm macro)
 *
 * @example
 * // Example command line arguments:
 * // add-tailwind-reference.js /path/to/your/file.scss
 *
 * @example
 * // Example script usage:
 * // node add-tailwind-reference.js path/to/your/file.scss
 */
const fs = require('fs');
const path = require('path');


function processScssFile(filePath, cssFilePath) {
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`Error reading file ${filePath}: ${err}`);
      return;
    }

    const relativePath = path.relative(path.dirname(filePath), cssFilePath).replace(/\\/g, '/');
    const referenceLine = `@reference "${relativePath}";\n`;
    const applyRegex = /@apply\b/;

    if (applyRegex.test(data)) {
      // Check for the reference line *before* adding it
      if (!data.includes(referenceLine.trim())) { // Use includes for a more robust check.
        const updatedData = referenceLine + data;
        fs.writeFile(filePath, updatedData, 'utf8', (writeErr) => {
          if (writeErr) {
            console.error(`Error writing to file ${filePath}: ${writeErr}`);
          } else {
            console.log(`Updated ${filePath} with reference: ${referenceLine.trim()}`);
          }
        });
      } else {
        console.log(`${filePath} already contains the reference.`);
      }
    } else {
      // Remove reference if @apply is not found
      const trimmedData = data.replace(/^[\s\n]+/, ''); // Remove leading whitespace and newlines

      if (trimmedData.startsWith(referenceLine.trim())) {
        const updatedData = data.slice(referenceLine.length);
        fs.writeFile(filePath, updatedData, 'utf8', (writeErr) => {
          if (writeErr) {
            console.error(`Error writing to file ${filePath}: ${writeErr}`);
          } else {
            console.log(`Removed reference from ${filePath}.`);
          }
        });
      } else {
        console.log(`${filePath} does not contain the reference.`);
      }
    }
  });
}

processScssFile(process.argv[2], 'apps/angular-tailwind4/src/theme.css');
