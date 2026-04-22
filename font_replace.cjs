const fs = require('fs');
const glob = require('fs'); // actually I can just hardcode the 5 files in src
const path = require('path');

const filesToCheck = [
  'src/App.jsx',
  'src/ServicePages.jsx',
  'src/components.jsx',
  'src/missing-pieces.jsx',
  'src/animations.jsx',
  'src/index.css',
  'src/style.css'
];

for (const file of Object.values(filesToCheck)) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');

    // Replace Google Fonts Link
    content = content.replace(
      /family=Syne:wght@[0-9;]+&family=DM\+Sans:wght@[0-9;]+&display=swap/g,
      'family=Outfit:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap'
    );

    // Replace CSS font-families
    content = content.replace(/'Syne',\s*sans-serif/g, "'Outfit', sans-serif");
    content = content.replace(/'DM Sans',\s*'Inter',\s*sans-serif/g, "'Plus Jakarta Sans', sans-serif");
    content = content.replace(/font-family:\s*['"]?Syne['"]?,\s*sans-serif/g, "font-family: 'Outfit', sans-serif");
    content = content.replace(/font-family:\s*['"]?DM Sans['"]?,\s*['"]Inter['"],\s*sans-serif/g, "font-family: 'Plus Jakarta Sans', sans-serif");

    fs.writeFileSync(file, content);
  }
}
console.log('Fonts updated globally.');
