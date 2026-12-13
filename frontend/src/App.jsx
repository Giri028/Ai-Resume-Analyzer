import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CircleHelp,
  FileText,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  Sparkles,
  Target,
  Upload,
  Users,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const trend = [
  { day: 'Mon', score: 42 },
  { day: 'Tue', score: 53 },
  { day: 'Wed', score: 49 },
  { day: 'Thu', score: 68 },
  { day: 'Fri', score: 62 },
  { day: 'Sat', score: 78 },
  { day: 'Sun', score: 84 },
];

const jobs = [
  { title: 'Frontend Developer', company: 'Northstar Labs', match: 92, color: 'violet', skills: 'React · TypeScript · UI design' },
  { title: 'Product Engineer', company: 'Studio Meridian', match: 84, color: 'blue', skills: 'JavaScript · APIs · Testing' },
  { title: 'UI Engineer', company: 'Forma Collective', match: 76, color: 'amber', skills: 'CSS · Accessibility · React' },
];

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My resume', icon: FileText, badge: '1' },
  { label: 'Job matches', icon: Target, badge: '8' },
  { label: 'Applications', icon: BriefcaseBusiness },
];

function Sidebar({ active, onNavigate, open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Sparkles size={19} strokeWidth={2.2} /></div>
          <span>clarity<span className="brand-period">.</span></span>
          <button className="icon-button sidebar-close" aria-label="Close navigation" onClick={onClose}><X size={19} /></button>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="workspace-switcher">
          <div className="avatar avatar-lavender">JD</div>
          <div className="workspace-copy"><strong>Jordan Davis</strong><span>Candidate account</span></div>
          <ChevronDown size={16} className="switcher-chevron" />
        </div>
        <div className="nav-section-label">MENU</div>
        <nav className="navigation" aria-label="Main navigation">
          {navigation.map(({ label, icon: Icon, badge }) => (
            <button
              className={`nav-link ${active === label ? 'nav-link-active' : ''}`}
              key={label}
              onClick={() => { onNavigate(label); onClose(); }}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {badge && <span className="nav-badge">{badge}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-tip">
          <div className="tip-icon"><Sparkles size={16} /></div>
          <strong>A little progress, daily.</strong>
          <p>Small resume improvements can make a big difference.</p>
          <button onClick={() => onNavigate('My resume')}>Improve my resume <ArrowRight size={14} /></button>
        </div>
        <div className="sidebar-bottom">
          <button className="nav-link" onClick={() => onNavigate('Help center')}><CircleHelp size={18} /><span>Help center</span></button>
          <button className="nav-link" onClick={() => onNavigate('Settings')}><Settings size={18} /><span>Settings</span></button>
        </div>
      </aside>
    </>
  );
}

function StatCard({ icon: Icon, label, value, change, tone, direction = 'up' }) {
  const TrendIcon = direction === 'up' ? ArrowUpRight : ArrowDownRight;
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={18} /></div>
      <p className="stat-label">{label}</p>
      <div className="stat-bottom">
        <strong className="stat-value">{value}</strong>
        <span className={`stat-change ${direction === 'down' ? 'change-down' : ''}`}><TrendIcon size={14} />{change}</span>
      </div>
      <span className="stat-caption">vs. last month</span>
    </article>
  );
}

function MatchRing({ value }) {
  return (
    <div className="match-ring" style={{ '--ring-value': `${value * 3.6}deg` }}>
      <div className="match-ring-inner"><strong>{value}%</strong><span>match</span></div>
    </div>
  );
}

function App() {
  const [active, setActive] = useState('Overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [uploadedFile, setUploadedFile] = useState('');
  const [notice, setNotice] = useState('');

  function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!/\.(pdf|docx)$/i.test(file.name)) {
      setNotice('Please choose a PDF or DOCX file.');
      return;
    }
    setUploadedFile(file.name);
    setNotice('File selected. Resume upload will be available in a later project phase.');
  }

  return (
    <div className="app-shell">
      <Sidebar
        active={active}
        onNavigate={setActive}
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />
      <main className="main-content">
        <header className="topbar">
          <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}><Menu size={21} /></button>
          <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>{active}</strong></div>
          <div className="topbar-actions">
            <button className="search-box" aria-label="Search"><Search size={16} /><span>Search anything...</span><kbd>⌘ K</kbd></button>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={18} /><span className="notification-dot" /></button>
            <div className="avatar avatar-small">JD</div>
          </div>
        </header>

        <div className="dashboard">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR CAREER, WITH CLARITY</div>
              <h1>Good morning, Jordan <span className="wave">✦</span></h1>
              <p className="welcome-subtitle">A little momentum goes a long way. Here’s your career snapshot.</p>
            </div>
            <button className="primary-button" onClick={() => document.getElementById('resume-upload')?.click()}>
              <Upload size={16} /> Update resume
            </button>
          </section>

          <section className="stats-grid" aria-label="Career overview">
            <StatCard icon={Target} label="Profile strength" value="78%" change="12.4%" tone="stat-violet" />
            <StatCard icon={BriefcaseBusiness} label="Job matches" value="24" change="8.2%" tone="stat-blue" />
            <StatCard icon={FileText} label="Applications" value="06" change="2 this week" tone="stat-peach" />
            <StatCard icon={Users} label="Profile views" value="142" change="4.6%" tone="stat-green" direction="down" />
          </section>

          <section className="content-grid">
            <article className="panel trend-panel">
              <div className="panel-heading">
                <div><h2>Your progress</h2><p>Profile strength over the last 7 days</p></div>
                <button className="period-button">This week <ChevronDown size={14} /></button>
              </div>
              <div className="chart-summary"><strong>78%</strong><span className="summary-change"><ArrowUpRight size={14} /> 12.4%</span><span className="summary-caption">vs. last week</span></div>
              <div className="chart-wrap">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trend} margin={{ top: 8, right: 4, bottom: 0, left: -24 }}>
                    <defs><linearGradient id="progressFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7569dc" stopOpacity={0.18} /><stop offset="95%" stopColor="#7569dc" stopOpacity={0} /></linearGradient></defs>
                    <CartesianGrid vertical={false} stroke="#eef0f5" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#98a2b3', fontSize: 11 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#98a2b3', fontSize: 11 }} tickFormatter={(value) => `${value}%`} domain={[0, 100]} />
                    <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #ececf4', fontSize: 12 }} formatter={(value) => [`${value}%`, 'Profile strength']} />
                    <Area type="monotone" dataKey="score" stroke="#7569dc" strokeWidth={2.5} fill="url(#progressFill)" activeDot={{ r: 5, fill: '#7569dc', stroke: '#fff', strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="panel profile-panel">
              <div className="panel-heading">
                <div><h2>Profile strength</h2><p>You’re off to a great start</p></div>
                <button className="more-button" aria-label="More profile options">···</button>
              </div>
              <div className="ring-area"><MatchRing value={78} /><div className="ring-caption"><span className="ring-caption-dot" />Looking good <span>· 2 items to go</span></div></div>
              <div className="profile-checklist">
                <div><span className="check-circle"><Check size={12} /></span><span>Contact information</span><span className="complete-label">Complete</span></div>
                <div><span className="check-circle"><Check size={12} /></span><span>Work experience</span><span className="complete-label">Complete</span></div>
                <div><span className="pending-circle" /><span>Skills &amp; expertise</span><button className="add-link" onClick={() => setActive('My resume')}>Add</button></div>
              </div>
            </article>
          </section>

          <section className="lower-grid">
            <article className="panel matches-panel">
              <div className="panel-heading">
                <div><h2>Recommended for you <span className="heading-count">08</span></h2><p>Roles that align with your experience and skills</p></div>
                <button className="text-button" onClick={() => setActive('Job matches')}>View all <ArrowRight size={15} /></button>
              </div>
              <div className="job-list">
                {jobs.map((job) => (
                  <div className="job-row" key={job.title}>
                    <div className={`company-mark company-${job.color}`}>{job.company.charAt(0)}</div>
                    <div className="job-info"><strong>{job.title}</strong><span>{job.company} <i /> {job.skills}</span></div>
                    <div className="job-match"><strong>{job.match}%</strong><span>match</span></div>
                    <button className="job-arrow" aria-label={`View ${job.title}`} onClick={() => setActive('Job matches')}><ArrowRight size={17} /></button>
                  </div>
                ))}
              </div>
              <div className="matches-footnote"><Sparkles size={14} /> Matches are suggestions to support your decision—not automated hiring decisions.</div>
            </article>

            <article className="upload-card">
              <div className="upload-decoration upload-decoration-one" />
              <div className="upload-decoration upload-decoration-two" />
              <div className="upload-card-top"><div className="upload-card-icon"><FileText size={19} /></div><span className="new-pill">QUICK ACTION</span></div>
              <h2>Make your next move count.</h2>
              <p>Keep your resume up to date to get more relevant, explainable job matches.</p>
              <label className="upload-button" htmlFor="resume-upload"><Upload size={15} />{uploadedFile ? 'Choose another file' : 'Upload your resume'}</label>
              <input id="resume-upload" className="file-input" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={handleUpload} />
              <span className="upload-caption">{uploadedFile || 'PDF or DOCX · up to 10 MB'}</span>
              {notice && <span className="upload-notice" role="status">{notice}</span>}
            </article>
          </section>
          <footer className="dashboard-footer"><span>Thoughtful matches. Your decision.</span><span>Clarity career workspace <span className="footer-dot">·</span> Demo dashboard</span></footer>
        </div>
      </main>
    </div>
  );
}

export default App;
