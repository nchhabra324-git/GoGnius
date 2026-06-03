const fs = require('fs');
const path = require('path');
const dir = 'src/components';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Replace Admin panel specifically first
  content = content.replace(/<div className="dash-logo">Go<span className="text-green">Gnius<\/span> <span className="admin-badge">ADMIN<\/span><\/div>/g, '<Link to="/" className="dash-logo" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span> <span className="admin-badge">ADMIN</span></Link>');

  // Replace generic dash-logo one-liner
  content = content.replace(/<div className="dash-logo">Go<span className="text-green">Gnius<\/span><\/div>/g, '<Link to="/" className="dash-logo" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span></Link>');

  // Replace logo-base one-liner
  content = content.replace(/<div className="logo-base">Go<span className="text-green">Gnius<\/span><\/div>/g, '<Link to="/" className="logo-base" style={{textDecoration: "none"}}>Go<span className="text-green">Gnius</span></Link>');

  // Replace multi-line generic dash-logo or logo-base
  content = content.replace(/<div className="(logo-base|dash-logo)">\s*Go<span className="text-green">Gnius<\/span>\s*<\/div>/gm, '<Link to="/" className="$1" style={{textDecoration: "none"}}>\n          Go<span className="text-green">Gnius</span>\n        </Link>');

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Updated ' + file);
  }
});
