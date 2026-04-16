const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const directoryPath = __dirname;
// Default scope is 'user', unless '--workspace' is provided as an argument
const scope = process.argv[2] === '--workspace' ? 'workspace' : 'user';

fs.readdir(directoryPath, (err, files) => {
    if (err) {
        return console.error('Unable to scan directory: ' + err);
    }
    
    // Find all packaged skill files
    const skillFiles = files.filter(file => file.endsWith('.skill'));
    
    if (skillFiles.length === 0) {
        console.log('No .skill files found in this directory.');
        return;
    }

    console.log(`Installing ${skillFiles.length} skills (scope: ${scope})...`);

    skillFiles.forEach(file => {
        const filePath = path.join(directoryPath, file);
        console.log(`\nInstalling ${file}...`);
        try {
            // Execute the gemini skills install command for each file
            execSync(`gemini skills install "${filePath}" --scope ${scope}`, { stdio: 'inherit' });
            console.log(`Successfully installed ${file}`);
        } catch (error) {
            console.error(`Failed to install ${file}:`, error.message);
        }
    });

    console.log('\nInstallation complete. Please run "/skills reload" in your interactive Gemini CLI session to apply the changes.');
});
