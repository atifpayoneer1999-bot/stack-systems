const fs = require('fs');

const files = [
  'src/missing-pieces.jsx',
  'src/components.jsx',
  'src/style.css',
  'src/ServicePages.jsx'
];

for (const file of files) {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/#0A0F2C/gi, '#120919'); // base dark purple-black
    content = content.replace(/#070B1F/gi, '#1A0C27'); // lighter dark purple
    content = content.replace(/#050813/gi, '#0A040E'); // very dark purple
    content = content.replace(/rgba\(10,\s*15,\s*44/gi, 'rgba(18,9,25');

    // Text color changes
    content = content.replace(/color:\s*(c|darkMode)\s*\?\s*\"#fff\"/gi, 'color: $1 ? "#D1D5DB"');
    content = content.replace(/color:\s*\"#fff\"/gi, 'color: "#D1D5DB"');
    
    fs.writeFileSync(file, content);
    console.log(`Updated ${file}`);
  }
}
