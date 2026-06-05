const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'components');

const dynamicDashHeader = `
          <div className="dash-profile">
            <Bell size={18} className="text-gray cursor-pointer hover-effect" />
            {localStorage.getItem('token') ? (
              <Link to="/profile" className="profile-btn" style={{textDecoration: 'none'}}>
                <div className="avatar-img" style={{background: 'linear-gradient(135deg, #3b82f6, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>
                  U
                </div>
                <span>User</span>
                <ChevronDown size={14} className="text-gray"/>
              </Link>
            ) : (
              <Link to="/auth" style={{ background: '#0f172a', color: 'white', padding: '0.5rem 1.2rem', borderRadius: '8px', fontWeight: '600', textDecoration: 'none', fontSize: '0.85rem' }}>
                Sign In
              </Link>
            )}
          </div>
`;

const dynamicBaseHeader = `
          <div className="profile-nav-base">
            <Bell size={18} className="text-gray cursor-pointer hover-effect" />
            {localStorage.getItem('token') ? (
              <Link to="/profile" className="profile-btn-base" style={{textDecoration: 'none'}}>
                <div className="avatar-img-base" style={{background: 'linear-gradient(135deg, #3b82f6, #059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold'}}>
                  U
                </div>
                <span>User</span>
                <ChevronDown size={14} className="text-gray"/>
              </Link>
            ) : (
              <Link to="/auth" style={{ background: '#0f172a', color: 'white', padding: '0.5rem 1.2rem', borderRadius: '8px', fontWeight: '600', textDecoration: 'none', fontSize: '0.85rem' }}>
                Sign In
              </Link>
            )}
          </div>
`;

// regex to match the static dash-profile block
const dashRegex = /<div className="dash-profile">[\s\S]*?<div className="avatar-img"><\/div>\s*<span>Swayam<\/span>[\s\S]*?<\/div>\s*<\/div>/g;

// regex to match the static profile-nav-base block
const baseRegex = /<div className="profile-nav-base">[\s\S]*?<div className="avatar-img-base(?: admin-avatar)?"><\/div>\s*<span>(?:Swayam|Admin System)<\/span>[\s\S]*?<\/div>\s*<\/div>/g;

const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));
let changedCount = 0;

for (const file of files) {
  if (file === 'Dashboard.jsx' || file === 'Hero.jsx') continue; // already dynamic
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  let changed = false;

  if (dashRegex.test(content)) {
    content = content.replace(dashRegex, dynamicDashHeader.trim());
    changed = true;
  }
  
  if (baseRegex.test(content)) {
    content = content.replace(baseRegex, dynamicBaseHeader.trim());
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, content);
    console.log('Fixed headers in ' + file);
    changedCount++;
  }
}
console.log('Total files changed: ' + changedCount);
