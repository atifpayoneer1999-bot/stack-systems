const fs = require('fs');

let app = fs.readFileSync('src/App.jsx', 'utf8');
// Replace dark blue colors with dark purple variants
app = app.replace(/#0A0F2C/gi, '#120919'); // base dark purple-black
app = app.replace(/#070B1F/gi, '#1A0C27'); // lighter dark purple
app = app.replace(/#050813/gi, '#0A040E'); // very dark purple
app = app.replace(/rgba\(10,\s*15,\s*44/gi, 'rgba(18,9,25');

// Text color changes
// Handle c ? "#fff" : ...
app = app.replace(/color:\s*(c|darkMode)\s*\?\s*\"#fff\"/gi, 'color: $1 ? "#D1D5DB"');
app = app.replace(/color:\s*\"#fff\"/gi, 'color: "#D1D5DB"');

// Handle rgba(255,255,255,...) -> rgba(209,213,219,...) to make it light gray
// Let's just leave the rgba as is since it already becomes gray due to opacity.

fs.writeFileSync('src/App.jsx', app);

let css = fs.readFileSync('src/index.css', 'utf8');
css = css.replace(/#0A0F2C/gi, '#120919');
css = css.replace(/#070B1F/gi, '#1A0C27');
css = css.replace(/#050813/gi, '#0A040E');
fs.writeFileSync('src/index.css', css);
