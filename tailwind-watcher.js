const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');

function processScssFile(filePath, cssFilePath) {
  return;

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`Error reading file ${filePath}: ${err}`);
      return;
    }

    // Calculate the relative path from the SCSS file to the CSS file
    const relativePath = path.relative(path.dirname(filePath), cssFilePath).replace(/\\/g, '/'); // Normalize path separators

    const referenceLine = `@reference "${relativePath}";\n`;

    if (!data.startsWith(referenceLine)) {
      const updatedData = referenceLine + data;
      fs.writeFile(filePath, updatedData, 'utf8', (writeErr) => {
        if (writeErr) {
          console.error(`Error writing to file ${filePath}: ${writeErr}`);
        } else {
          console.log(`Updated ${filePath} with reference: ${relativePath}`);
        }
      });
    } else {
      console.log(`${filePath} already contains the reference.`);
    }
  });
}

function watchScssFiles(directory, cssFilePath) {

  console.log(path.join('.',directory, '**', '*.scss'))

  const watcher = chokidar.watch(path.join(directory, '**', '*.scss'), {
    // persistent: true,
    // usePolling: true,
    ignoreInitial: false
  });

  watcher
    .on('add', (filePath) => {
      console.log(`File ${filePath} has been added`);
      // processScssFile(filePath, cssFilePath);
    })
    .on('change', (filePath) => {
      console.log(`File ${filePath} has been changed`);
      // processScssFile(filePath, cssFilePath);
    })
    .on('unlink', (filePath) => {
      console.log(`File ${filePath} has been removed`);
    })
    .on('error', (error) => console.log(`Watcher error: ${error}`))
    .on('ready', (e) => { console.log('Initial scan complete. Ready for changes.', e);

      console.log(watcher.getWatched());


    });





  return watcher;
}

// Example usage:
const scssDirectory = './apps'; // Replace with your SCSS directory
const cssFilePath = './theme.css'; // Replace with the *absolute* or *relative from the working directory* path to your CSS file

watchScssFiles(scssDirectory, cssFilePath);
