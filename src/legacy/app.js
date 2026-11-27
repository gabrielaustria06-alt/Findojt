import { store, api, loadState, resetCache } from '../lib/adapter.js';
/* FindOJT - Dynamic Job Postings & Company Owner Dashboard */
(function () {
  'use strict';

  var CATS = [
    { id: 'it', label: 'IT &amp; Tech', icon: 'monitor' },
    { id: 'hotel', label: 'Hotel &amp; Tourism', icon: 'concierge' },
    { id: 'admin', label: 'Admin &amp; Business', icon: 'building' }
  ];
  
  var DEFAULT_JOBS = [
    { id: 'j2', cat: 'it', title: 'IT Support Trainee', co: 'Olongapo Beach Resort', coEmail: 'company.resort@findojt.ph', ini: 'OB', color: '#1c7ea8', loc: 'Barreto, Olongapo City', hrs: 300, mode: 'Onsite', about: 'Assist the front-of-house team with computers, printers, Wi-Fi and POS troubleshooting.', coAbout: "A beachfront resort in Barreto offering rooms, dining and events, with a small in-house IT team that supports daily operations.", tasks: ["Troubleshoot guest-area and office computers and printers", "Check Wi-Fi coverage and report dead spots", "Help staff with POS and booking system issues", "Keep a simple log of tickets resolved"], reqs: ["BSIT, 2nd to 4th year", "Basic hardware and networking knowledge", "Patient and customer-friendly", "Can work shifts, including some weekends"], perks: ["Hands-on helpdesk experience", "Meal during duty hours", "Certificate of completion"], docs: ["Resume", "Student Profile", "Certificate of Registration"] },
    { id: 'j3', cat: 'it', title: 'Cybersecurity Analyst Intern', co: 'SM, Olongapo Central', coEmail: 'company.sm@findojt.ph', ini: 'SM', color: '#1d4fa3', loc: 'Magsaysay, Olongapo City', hrs: 400, mode: 'Onsite', about: 'Support the security team with log review, patch tracking and basic vulnerability checks.', coAbout: "A major retail mall in central Olongapo with a store-wide IT and security team protecting its systems and customer data.", tasks: ["Review system and access logs for unusual activity", "Track which devices still need security patches", "Run basic vulnerability scans with supervision", "Help document incidents and fixes"], reqs: ["BSIT / BSCS, 3rd or 4th year", "Basic networking and operating system knowledge", "Interest in cybersecurity", "Willing to sign a confidentiality agreement"], perks: ["Exposure to real security operations", "Mentoring by IT staff", "Certificate of completion"], docs: ["Resume", "Student Profile", "Cover Letter"] },
    { id: 'j4', cat: 'hotel', title: 'Front Desk Trainee', co: 'Harbor Point Hotel', coEmail: 'company.hotel@findojt.ph', ini: 'HP', color: '#7b4a12', loc: 'Rizal Avenue, Olongapo City', hrs: 300, mode: 'Onsite', about: 'Handle guest check-in, reservations and inquiries under supervision.', coAbout: "A hotel along Rizal Avenue serving business and leisure travelers, with a front office team handling guests around the clock.", tasks: ["Assist with guest check-in and check-out", "Encode reservations and answer phone and email inquiries", "Prepare room keys and guest folios", "Coordinate with housekeeping on room status"], reqs: ["Hospitality, Tourism or related course", "Good spoken English and Filipino", "Neat, presentable and polite", "Can work rotating shifts"], perks: ["Front office training under supervisors", "Uniform provided", "Certificate of completion"], docs: ["Resume", "Student Profile"] },
    { id: 'j5', cat: 'hotel', title: 'Tour Operations Assistant', co: 'Zambales Bay Tours', coEmail: 'company.tours@findojt.ph', ini: 'ZB', color: '#13795b', loc: 'SBMA, Olongapo City', hrs: 240, mode: 'Onsite', about: 'Prepare itineraries, confirm bookings and assist guides on day tours.', coAbout: "A tour company running day tours around Subic Bay and nearby Zambales destinations for local and foreign guests.", tasks: ["Draft itineraries for day tours", "Confirm bookings with hotels, vendors and transport", "Prepare tour documents and guest lists", "Assist guides on tour days when needed"], reqs: ["Tourism, Hospitality or Business course", "Organized and good with details", "Comfortable using Google Sheets and email", "Willing to work some weekends"], perks: ["Real tour operations experience", "Chance to join familiarization tours", "Certificate of completion"], docs: ["Resume", "Student Profile", "Endorsement Letter"] },
    { id: 'j6', cat: 'hotel', title: 'Food &amp; Beverage Trainee', co: 'Gordon Heights Grill', coEmail: 'company.grill@findojt.ph', ini: 'GG', color: '#a3361d', loc: 'Gordon Heights, Olongapo City', hrs: 300, mode: 'Onsite', about: 'Rotate through service, bar and kitchen stations to learn restaurant operations.', coAbout: "A casual grill and restaurant in Gordon Heights serving families and groups, known for its grilled dishes and bar.", tasks: ["Rotate through service, bar and kitchen stations", "Take and serve orders under supervision", "Help with opening, closing and stock checks", "Learn basic food safety and hygiene practices"], reqs: ["Hospitality, Tourism or Culinary course", "Willing to stand for long hours", "Team player with a positive attitude", "Can work evenings and weekends"], perks: ["Meals during duty", "Uniform provided", "Certificate of completion"], docs: ["Resume", "Student Profile"] },
    { id: 'j7', cat: 'admin', title: 'Office Administration Trainee', co: 'Olongapo City Hall', coEmail: 'company.hall@findojt.ph', ini: 'OC', color: '#2e4a8f', loc: 'Magsaysay Drive, Olongapo City', hrs: 400, mode: 'Onsite', about: 'File records, encode data and support day-to-day office work.', coAbout: "The local government office that handles city records, permits and services for Olongapo residents.", tasks: ["File and organize records and documents", "Encode data into spreadsheets and office systems", "Assist clients at the information desk", "Help prepare routine reports and letters"], reqs: ["Business Administration, Office Administration or related course", "Basic Microsoft Office skills", "Neat, honest and respectful with the public", "Able to render 400 hours"], perks: ["Government office experience", "Mentoring by permanent staff", "Certificate of completion"], docs: ["Resume", "Student Profile", "Certificate of Registration", "Cover Letter"] },
    { id: 'j8', cat: 'admin', title: 'Accounting Intern', co: 'Bajac Trading Corp.', coEmail: 'company.trading@findojt.ph', ini: 'BT', color: '#5b3a8c', loc: 'East Bajac-Bajac, Olongapo City', hrs: 300, mode: 'Onsite', about: 'Assist with bookkeeping, invoices and monthly reconciliations.', coAbout: "A trading company in East Bajac-Bajac that buys and distributes goods and keeps its own in-house accounting team.", tasks: ["Encode invoices and receipts", "Assist with monthly bank and ledger reconciliations", "Organize and file accounting documents", "Help prepare simple summary reports"], reqs: ["Accountancy, Accounting Technology or Business course", "Basic Excel skills", "Careful with numbers and deadlines", "Willing to keep company information confidential"], perks: ["Hands-on bookkeeping experience", "Guidance from the accounting staff", "Certificate of completion"], docs: ["Resume", "Student Profile", "Certificate of Registration"] },
    { id: 'j9', cat: 'admin', title: 'HR Assistant Intern', co: 'Subic Staffing Hub', coEmail: 'company.hub@findojt.ph', ini: 'SS', color: '#0e7490', loc: 'SBMA, Olongapo City', hrs: 300, mode: 'Hybrid', about: 'Screen applications, schedule interviews and keep employee records up to date.', coAbout: "A staffing agency in SBMA that matches workers with employers across the Subic Bay Freeport.", tasks: ["Screen incoming applications and resumes", "Schedule interviews and send reminders", "Update employee records and files", "Help with onboarding documents"], reqs: ["HR, Psychology, Business or related course", "Good communication skills", "Careful with confidential records", "Can report onsite or hybrid as scheduled"], perks: ["Exposure to recruitment and HR operations", "Flexible hybrid setup", "Certificate of completion"], docs: ["Resume", "Student Profile", "Cover Letter", "Endorsement Letter", "Certificate of Registration"] }
  ];

  var DEFAULT_POSTED = { j2: '2026-10-28T09:00:00+08:00', j3: '2026-10-30T10:30:00+08:00', j4: '2026-11-02T08:15:00+08:00', j5: '2026-11-03T13:40:00+08:00', j6: '2026-11-04T11:00:00+08:00', j7: '2026-11-05T09:20:00+08:00', j8: '2026-11-06T14:10:00+08:00', j9: '2026-11-07T10:00:00+08:00' };
  DEFAULT_JOBS.forEach(function (j) { j.posted = DEFAULT_POSTED[j.id] || '2026-11-01T09:00:00+08:00'; });

  var NAV = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'applications', label: 'Application', icon: 'apps' },
    { id: 'notifications', label: 'Notification', icon: 'bell' },
    { id: 'profile', label: 'Profile', icon: 'user' }
  ];
  var ADMIN_NAV = [
    { id: 'admin-dash', label: 'Dashboard', icon: 'apps' },
    { id: 'admin-apps', label: 'Applicants', icon: 'user' },
    { id: 'notifications', label: 'Notification', icon: 'bell' },
    { id: 'admin-profile', label: 'Company', icon: 'building' }
  ];
  var TITLES = { home: 'OJT<br>Opportunities', applications: 'Your Applications', notifications: 'Your<br>Notifications', profile: 'My<br>Profile', 'admin-dash': 'Company<br>Dashboard', 'admin-apps': 'Company<br>Applicants', 'admin-profile': 'Company<br>Profile' };

  var SUBS = {
    home: 'Browse openings, read the full details, then apply.',
    applications: 'Track every application and see where it stands.',
    notifications: 'Updates from companies about your applications.',
    profile: 'Keep your student details up to date.',
    'admin-dash': 'Post openings and see who applied.',
    'admin-apps': 'Review applicants and their submitted requirements.',
    'admin-profile': 'This is how students see your company. Only you can edit it.'
  };

  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
    pin: '<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2" fill="currentColor"/><path d="M8 20h8M12 16v4"/>',
    bell: '<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z" fill="currentColor"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="1" fill="currentColor"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" stroke="#cfe3f7"/>',
    home: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="currentColor"/>',
    apps: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    user: '<circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6" fill="currentColor"/>',
    concierge: '<path d="M4 17a8 8 0 0 1 16 0z" fill="currentColor"/><path d="M3 20.5h18" stroke-width="3"/><circle cx="12" cy="6" r="1.4" fill="currentColor"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z" fill="currentColor" stroke="none"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    xmark: '<path d="M7 7l10 10M17 7L7 17"/>'
  };
  function ic(name, size) {
    size = size || 20;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }
  var LOGO = '<svg class="logo" viewBox="0 0 64 64" role="img" aria-label="FindOJT logo"><rect x="3" y="3" width="58" height="58" rx="16" fill="#2d5ca6"/><path d="M20 16h24v8H29v6h12v8H29v10h-9z" fill="#fff"/></svg>';

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function plain(s) { return new DOMParser().parseFromString(String(s == null ? '' : s), 'text/html').body.textContent || ''; }
  function initials(n) {
    return String(n || '').split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join('') || 'S';
  }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' }); } catch (e) { return ''; } }

  function fmtDateTime(iso) { try { return new Date(iso).toLocaleString('en-PH', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) { return ''; } }
  function postedLabel(j) { return j.posted ? 'Posted ' + fmtDate(j.posted) : ''; }


  var HRS_MIN = 50, HRS_MAX = 800;
  function normJob(j) {
    var lo = parseInt(j.hrsMin, 10), hi = parseInt(j.hrsMax, 10);
    if (!lo || !hi) {
      var h = parseInt(j.hrs, 10) || 300;
      lo = Math.max(HRS_MIN, h - 100); hi = Math.min(HRS_MAX, h + 100);
    }
    if (lo > hi) { var t = lo; lo = hi; hi = t; }
    j.hrsMin = lo; j.hrsMax = hi;
    j.title = esc(plain(j.title));
    if (j.mode === 'Remote') j.mode = 'Online';
    return j;
  }
  function fmtHrs(j) { return j.hrsMin === j.hrsMax ? String(j.hrsMin) : j.hrsMin + '\u2013' + j.hrsMax; }
  
  function getDeletedJobIds() {
    return store.get('ojt_deleted_job_ids', []);
  }

  function getAllJobs() {
    var customJobs = store.get('ojt_custom_jobs', []);
    var overrides = store.get('ojt_job_overrides', {});
    var deletedIds = getDeletedJobIds();
    return (api.enabled ? [] : DEFAULT_JOBS).concat(customJobs).map(function (j) {
      var o = overrides[j.id], c = {}, k;
      for (k in j) if (Object.prototype.hasOwnProperty.call(j, k)) c[k] = j[k];
      if (o) for (k in o) c[k] = o[k];
      return normJob(c);
    }).filter(function(j) {
      return deletedIds.indexOf(j.id) === -1;
    });
  }

  // Saves edited fields. Custom openings are updated in place; seeded openings
  // store their edits in ojt_job_overrides so they survive a reload.
  function setJobFields(id, fields) {
    var cj = store.get('ojt_custom_jobs', []), found = false, k;
    cj.forEach(function (j) { if (j.id === id) { for (k in fields) j[k] = fields[k]; found = true; } });
    if (found) { store.set('ojt_custom_jobs', cj); return; }
    var ov = store.get('ojt_job_overrides', {});
    ov[id] = ov[id] || {};
    for (k in fields) ov[id][k] = fields[k];
    store.set('ojt_job_overrides', ov);
  }

  var BANNER_RULES = [
    [/it support|help ?desk|tech support|technician/, ['computer', 'technician']],
    [/cyber|security analyst|network/, ['cybersecurity', 'computer']],
    [/web|developer|programmer|software|coding|app dev/, ['programming', 'laptop']],
    [/data|analyst/, ['data', 'analytics']],
    [/front desk|reception|concierge|guest/, ['hotel', 'reception']],
    [/tour|travel|itinerar/, ['travel', 'tourism']],
    [/food|beverage|kitchen|chef|cook|bar ?tend|waiter|server|restaurant|culinary/, ['restaurant', 'kitchen']],
    [/housekeep|room attendant/, ['hotel', 'housekeeping']],
    [/account|bookkeep|finance|audit|payroll/, ['accounting', 'calculator']],
    [/\bhr\b|human resource|recruit|talent/, ['interview', 'office']],
    [/market|sales|advertis|social media/, ['marketing', 'team']],
    [/office|admin|clerk|secretar|records/, ['office', 'desk']],
    [/nurse|medical|health|clinic/, ['hospital', 'nurse']],
    [/teach|tutor|education/, ['classroom', 'teacher']],
    [/engineer|electric|mechanic|civil|construction/, ['engineering', 'construction']],
    [/design|graphic|artist/, ['design', 'studio']]
  ];
  var BANNER_CAT = { it: ['technology', 'computer'], hotel: ['hotel', 'hospitality'], admin: ['office', 'business'] };
  var BANNER_SKIP = /^(intern|interns|trainee|trainees|assistant|junior|senior|jr|sr|ojt|and|the|of|for|in|a|an|at|to)$/;

  function strHash(str) {
    var h = 0;
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
    return Math.abs(h) % 900 + 1;
  }
  function bannerKeywords(j) {
    var t = plain(j.title).toLowerCase();
    for (var i = 0; i < BANNER_RULES.length; i++) if (BANNER_RULES[i][0].test(t)) return BANNER_RULES[i][1];
    var words = t.replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(function (w) { return w && !BANNER_SKIP.test(w); }).slice(0, 2);
    return words.concat((BANNER_CAT[j.cat] || BANNER_CAT.admin).slice(0, 1));
  }
  // Company badge (logo, or initials) taken from the company's profile
  function badgeHtml(j, extra) {
    var p = getCompanyProfile(j.coEmail);
    var inner = p.logo ? '<img src="' + p.logo + '" alt="">' : esc(p.ini || j.ini);
    return '<div class="badge' + (extra ? ' ' + extra : '') + (p.logo ? ' has-logo' : '') + '" style="background:' + (j.color || '#1b5fb3') + '" aria-hidden="true">' + inner + '</div>';
  }

  function bannerHtml(j) {
    var cp = getCompanyProfile(j.coEmail);
    if (cp.cover) {
      return '<div class="job-banner has-cover" data-cat="' + esc(j.cat) + '" aria-hidden="true" style="background-image:url(' + cp.cover + ')"></div>';
    }
    var icon = (CATS.filter(function (c) { return c.id === j.cat; })[0] || {}).icon || 'monitor';
    var src = 'https://loremflickr.com/800/400/' + bannerKeywords(j).map(encodeURIComponent).join(',') + '?lock=' + strHash(String(j.id));
    return '<div class="job-banner" data-cat="' + esc(j.cat) + '" aria-hidden="true">' + ic(icon, 44) +
      '<img src="' + src + '" alt="" loading="lazy" onload="this.classList.add(\'shown\')" onerror="this.remove()"></div>';
  }

  function jobById(id) {
    var jobs = getAllJobs();
    for (var i = 0; i < jobs.length; i++) if (jobs[i].id === id) return jobs[i];
    return null;
  }

  function sha(s) {
    try {
      return crypto.subtle.digest('SHA-256', new TextEncoder().encode('findojt:' + s)).then(function (b) {
        return Array.prototype.map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join('');
      });
    } catch (e) {
      return Promise.resolve('x' + btoa(unescape(encodeURIComponent(s))));
    }
  }

  var state = { user: null, authTab: 'login', q: '', cat: 'all', regRole: 'student', matchOn: false, adminMode: false };
  var DEMO = !api.enabled && import.meta.env.VITE_ENABLE_DEMO !== 'false';
  function users() { return store.get('ojt_users', {}); }
  function isCompanyAdmin() { return state.user && state.user.isCompanyAdmin; }

  // Companies registered in the app must be verified by FindOJT before they can post.
  // Seeded companies have no verification field and count as verified.
  function isVerifiedCo(email) {
    var u = users()[email];
    return !u || !u.verification || u.verification === 'verified';
  }

  // ---------- Matching: student course + skills vs. each opening ----------
  var STOP_WORDS = ['the', 'and', 'for', 'with', 'bachelor', 'bs', 'major', 'other', 'course', 'department'];
  var COURSE_CAT = [
    [/\b(it|ict|bsit|computer|information|cs|bscs|programming|software|network)/, 'it'],
    [/(hotel|tourism|hospitality|culinary|food|restaurant|hrm)/, 'hotel'],
    [/(account|business|office|admin|secretar|human resource|\bhr\b|management|finance)/, 'admin']
  ];
  function courseCat(course) {
    var c = String(course || '').toLowerCase();
    for (var i = 0; i < COURSE_CAT.length; i++) if (COURSE_CAT[i][0].test(c)) return COURSE_CAT[i][1];
    return '';
  }
  function studentTokens() {
    var u = state.user || {};
    var txt = ((u.course || '') + ' ' + (u.skills || '')).toLowerCase();
    var out = [];
    txt.split(/[^a-z0-9+#]+/).forEach(function (t) {
      if (t.length >= 3 && STOP_WORDS.indexOf(t) === -1 && out.indexOf(t) === -1) out.push(t);
    });
    return out;
  }
  function hasProfileMatch() {
    return studentTokens().length > 0 || !!courseCat(state.user && state.user.course);
  }
  function matchScore(j) {
    var s = 0;
    var txt = (plain(j.title) + ' ' + (j.about || '') + ' ' + (j.coAbout || '') + ' ' + (j.reqs || []).join(' ')).toLowerCase();
    studentTokens().forEach(function (t) { if (txt.indexOf(t) !== -1) s++; });
    if (courseCat(state.user && state.user.course) === j.cat) s += 3;
    return s;
  }
  function matchChip(j) {
    var s = matchScore(j);
    if (!s) return '';
    var lv = s >= 5 ? ['high', 'Strong match'] : s >= 2 ? ['mid', 'Good match'] : ['low', 'Some match'];
    return '<span class="chip match ' + lv[0] + '">' + lv[1] + '</span>';
  }

  function getManagedJobs() {
    if (!isCompanyAdmin()) return [];
    return getAllJobs().filter(function(j) { return j.coEmail === state.user.email; });
  }
  
  function apps() { 
    if (isCompanyAdmin()) {
      var managedJobIds = getManagedJobs().map(function(j) { return j.id; });
      var allUsers = users();
      var combined = [];
      Object.keys(allUsers).forEach(function(email) {
        var userApps = store.get('ojt_apps_' + email, []);
        userApps.forEach(function(a) {
          if (managedJobIds.indexOf(a.jobId) !== -1) {
            a.userEmail = email;
            a.userName = allUsers[email].name;
            combined.push(a);
          }
        });
      });
      return combined;
    }
    return store.get('ojt_apps_' + state.user.email, []); 
  }

  /* ---------- Company Profile (Facebook-style page) ---------- */
  var SOCIALS = [
    { key: 'website', label: 'Website', ph: 'yourcompany.com' },
    { key: 'facebook', label: 'Facebook', ph: 'facebook.com/yourpage' },
    { key: 'instagram', label: 'Instagram', ph: 'instagram.com/yourhandle' },
    { key: 'linkedin', label: 'LinkedIn', ph: 'linkedin.com/company/yourcompany' },
    { key: 'x', label: 'X (Twitter)', ph: 'x.com/yourhandle' },
    { key: 'tiktok', label: 'TikTok', ph: 'tiktok.com/@yourhandle' },
    { key: 'youtube', label: 'YouTube', ph: 'youtube.com/@yourchannel' }
  ];
  var CP_EDITABLE = ['tagline', 'industry', 'loc', 'about', 'email', 'phone', 'founded', 'size'];

  function cpAll() { return store.get('ojt_company_profiles', {}); }
  function canEditCompany(coEmail) { return !!(isCompanyAdmin() && state.user.email === coEmail); }
  function cleanUrl(v) {
    v = String(v || '').trim();
    if (!v) return '';
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
    return /^https?:\/\/[^\s\/]+\.[^\s]+$/i.test(v) ? v : '';
  }
  function cleanImg(v) {
    return /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+\/=]+$/.test(String(v || '')) ? v : '';
  }
  function getCompanyProfile(coEmail) {
    var owner = users()[coEmail] || {};
    var j = getAllJobs().filter(function (x) { return x.coEmail === coEmail; })[0] || {};
    var saved = cpAll()[coEmail] || {};
    var realCompanyName = owner.companyName || j.co || 'Company';
    var p = {
      name: realCompanyName,
      tagline: '', industry: '', loc: '', about: '', email: '', phone: '', founded: '', size: '',
      logo: '', cover: '', social: {},
      ini: initials(realCompanyName),
      color: '#6b7a8f'
    };
    CP_EDITABLE.forEach(function (k) { if (saved[k]) p[k] = saved[k]; });
    p.logo = cleanImg(saved.logo);
    p.cover = cleanImg(saved.cover);
    p.social = saved.social || {};
    return p;
  }
  function readPostImage(file, cb) {
    if (!file) return cb(undefined);
    if (file.size > 1024 * 1024) return cb(null);
    var r = new FileReader();
    r.onload = function (ev) { cb(cleanImg(ev.target.result) || null); };
    r.onerror = function () { cb(null); };
    r.readAsDataURL(file);
  }
  function saveCompanyProfile(coEmail, data) {
    if (!canEditCompany(coEmail)) return false;
    var all = cpAll();
    all[coEmail] = data;
    store.set('ojt_company_profiles', all);
    return true;
  }
  function readCompanyImage(file, cb) {
    if (!file) return cb(undefined);
    if (!/^image\//.test(file.type)) return cb(null);
    var r = new FileReader();
    r.onerror = function () { cb(null); };
    r.onload = function (ev) {
      var im = new Image();
      im.onerror = function () { cb(null); };
      im.onload = function () {
        var max = 1200, k = Math.min(1, max / Math.max(im.width, im.height));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(im.width * k));
        c.height = Math.max(1, Math.round(im.height * k));
        var ctx = c.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(im, 0, 0, c.width, c.height);
        cb(cleanImg(c.toDataURL('image/jpeg', 0.86)) || null);
      };
      im.src = ev.target.result;
    };
    r.readAsDataURL(file);
  }

  function cpPostsAll() { return store.get('ojt_company_posts', {}); }
  function getCompanyPosts(coEmail) { return cpPostsAll()[coEmail] || []; }
  function addCompanyPost(coEmail, text, image) {
    if (!canEditCompany(coEmail)) return false;
    var all = cpPostsAll();
    all[coEmail] = [{ id: 'p' + Date.now(), text: text, image: image || '', date: new Date().toISOString() }].concat(all[coEmail] || []);
    store.set('ojt_company_posts', all);
    return true;
  }
  function updateCompanyPost(coEmail, id, newText) {
    if (!canEditCompany(coEmail)) return false;
    var all = cpPostsAll();
    var list = all[coEmail] || [];
    list.forEach(function (po) {
      if (po.id === id) {
        po.text = newText;
      }
    });
    all[coEmail] = list;
    store.set('ojt_company_posts', all);
    return true;
  }
  function deleteCompanyPost(coEmail, id) {
    if (!canEditCompany(coEmail)) return false;
    var all = cpPostsAll();
    all[coEmail] = (all[coEmail] || []).filter(function (po) { return po.id !== id; });
    store.set('ojt_company_posts', all);
    return true;
  }

  function cpPostsHtml(coEmail, mode) {
    var owner = mode === 'admin' && canEditCompany(coEmail);
    var list = getCompanyPosts(coEmail);
    var body = list.length ? list.map(function (po) {
      return '<article class="cp-post" data-post-id="' + esc(po.id) + '"><div class="cp-post-head"><span class="sub">' + esc(fmtDate(po.date)) + '</span>' +
        (owner ? '<div style="display:flex; gap:6px;"><button class="cp-btn-sm" type="button" data-edit-post="' + esc(po.id) + '">Edit</button><button class="cp-del" type="button" data-del-post="' + esc(po.id) + '">Delete</button></div>' : '') + '</div>' +
        '<div class="cp-post-content">' + (po.text ? '<p class="cp-post-text">' + esc(po.text) + '</p>' : '') + '</div>' +
        (po.image ? '<img class="cp-post-img" src="' + po.image + '" alt="">' : '') + '</article>';
    }).join('') : '<div class="cp-empty">No posts yet.</div>';
    return '<section class="cp-sec"><h3>Posts</h3><div class="cp-posts">' + body + '</div></section>';
  }

  function cpCardHtml(coEmail, mode) {
    var p = getCompanyProfile(coEmail);
    var owner = canEditCompany(coEmail);
    var coverStyle = p.cover ? ' style="background-image:url(' + p.cover + ')"' : '';
    var avatar = p.logo ? '<img src="' + p.logo + '" alt="">' : esc(p.ini);
    var website = p.social.website;
    var openings = getAllJobs().filter(function (j) { return j.coEmail === coEmail && !j.closed; });

    var socialBtns = SOCIALS.filter(function (s) { return p.social[s.key]; }).map(function (s) {
      var handle = p.social[s.key].replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
      return '<a class="cp-social" href="' + esc(p.social[s.key]) + '" target="_blank" rel="noopener noreferrer"><span class="cp-soc-ic" aria-hidden="true">' + esc(s.label.charAt(0)) + '</span>' +
        '<span class="cp-soc-tx"><strong>' + esc(s.label) + '</strong><small>' + esc(handle) + '</small></span></a>';
    }).join('');

    var facts = [['Industry', p.industry], ['Location', p.loc], ['Founded', p.founded], ['Company size', p.size], ['Contact email', p.email], ['Contact number', p.phone]]
      .filter(function (f) { return f[1]; })
      .map(function (f) { return '<div class="fact"><span>' + f[0] + '</span><strong>' + esc(f[1]) + '</strong></div>'; }).join('');

    var chips = (p.industry ? '<span class="cp-chip">' + esc(p.industry) + '</span>' : '') +
      (p.loc ? '<span class="cp-chip">' + esc(p.loc) + '</span>' : '') +
      (openings.length ? '<span class="cp-chip cp-chip-hot">Hiring · ' + openings.length + ' open OJT' + (openings.length === 1 ? '' : 's') + '</span>' : '');

    var actions = (website ? '<a class="btn-main" href="' + esc(website) + '" target="_blank" rel="noopener noreferrer">Visit website</a>' : '') +
      (owner ? (mode === 'admin' ? '<button class="btn-ghost" type="button" data-edit-profile="1">Edit profile</button><button class="btn-ghost" type="button" data-view-public="1">View as students</button>' : '<a class="btn-ghost" href="#admin-profile">Edit profile</a>') : '');

    var jobsHtml = '';
    if (mode === 'public') {
      jobsHtml = '<section class="cp-sec"><h3>Open OJT listings</h3>' + (openings.length ? openings.map(function (j) {
        return '<button class="opening" type="button" data-open-job="' + esc(j.id) + '"><h4>' + esc(plain(j.title)) + '</h4><p class="sub">' + esc(fmtHrs(j)) + ' hrs &middot; ' + esc(j.mode) + ' &middot; ' + esc(j.loc) + (j.posted ? ' &middot; ' + esc(postedLabel(j)) : '') + '</p><span class="go">See details</span></button>';
      }).join('') : '<div class="cp-empty">No open listings right now.</div>') + '</section>';
    }

    var aside = '<aside class="cp-aside">' +
      '<div class="cp-box"><h3>Company info</h3>' +
        (p.tagline ? '<p class="cp-tag">' + esc(p.tagline) + '</p>' : '') +
        (facts ? '<div class="cp-facts">' + facts + '</div>' : '<p class="cp-muted">No details added yet.</p>') +
      '</div>' +
      '<div class="cp-box"><h3>Social media</h3>' + (socialBtns ? '<div class="cp-socials">' + socialBtns + '</div>' : '<p class="cp-muted">No social media links yet.</p>') + '</div>' +
    '</aside>';

    var main = '<div class="cp-main">' +
      '<section class="cp-sec"><h3>About</h3><p class="cp-about">' + (p.about ? esc(p.about) : '<span class="cp-muted">No description yet.</span>') + '</p></section>' +
      cpPostsHtml(coEmail, mode) +
      jobsHtml +
    '</div>';

    return '<div class="cp-card">' +
      '<div class="cp-cover' + (p.cover ? '' : ' empty') + '"' + coverStyle + '></div>' +
      '<div class="cp-bar"><div class="cp-avatar" style="background:' + esc(p.color) + '">' + avatar + '</div>' +
        '<div class="cp-names"><h2>' + esc(p.name) + '</h2>' + (chips ? '<div class="cp-chips">' + chips + '</div>' : '') + '</div>' +
        (actions ? '<div class="cp-actions">' + actions + '</div>' : '') + '</div>' +
      '<div class="cp-grid">' + aside + main + '</div>' +
    '</div>';
  }

  function renderPreview(main, coEmail) {
    var wrap = main.querySelector('.cp-preview-wrap');
    wrap.innerHTML = cpCardHtml(coEmail, 'admin');

    // Bind Post Delete
    wrap.querySelectorAll('[data-del-post]').forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.armed !== '1') {
          b.dataset.armed = '1'; b.textContent = 'Tap to confirm';
          setTimeout(function () { if (document.contains(b)) { b.dataset.armed = ''; b.textContent = 'Delete'; } }, 3500);
          return;
        }
        deleteCompanyPost(coEmail, b.dataset.delPost);
        renderPreview(main, coEmail);
        toast('Post deleted');
      };
    });

    // Bind Post Edit
    wrap.querySelectorAll('[data-edit-post]').forEach(function (b) {
      b.onclick = function () {
        var postId = b.dataset.editPost;
        var postArticle = b.closest('.cp-post');
        var contentDiv = postArticle.querySelector('.cp-post-content');
        var currentText = (getCompanyPosts(coEmail).filter(function(p){ return p.id === postId; })[0] || {}).text || '';

        contentDiv.innerHTML = '<div class="field"><textarea class="edit-post-input" style="min-height:70px;">' + esc(currentText) + '</textarea></div>' +
          '<div style="display:flex; gap:6px; margin-top:6px;">' +
          '<button class="btn-main" type="button" style="height:30px; padding:0 12px; font-size:12px;" data-save-post="' + postId + '">Save</button>' +
          '<button class="btn-ghost" type="button" style="height:30px; padding:0 12px; font-size:12px;" data-cancel-post="' + postId + '">Cancel</button>' +
          '</div>';

        var saveBtn = contentDiv.querySelector('[data-save-post]');
        var cancelBtn = contentDiv.querySelector('[data-cancel-post]');

        saveBtn.onclick = function () {
          var newTxt = contentDiv.querySelector('.edit-post-input').value.trim();
          updateCompanyPost(coEmail, postId, newTxt);
          renderPreview(main, coEmail);
          toast('Post updated');
        };

        cancelBtn.onclick = function () {
          renderPreview(main, coEmail);
        };
      };
    });

    var ed = wrap.querySelector('[data-edit-profile]');
    if (ed) ed.onclick = function () { openEditProfile(coEmail, function () { renderShell(); }); };
    var vp = wrap.querySelector('[data-view-public]');
    if (vp) vp.onclick = function () { openCompanyProfile(coEmail, vp); };
  }

  function renderAdminProfile(main) {
    var coEmail = state.user.email;
    main.innerHTML = '<div class="panel-wrap">' +
      '<div class="cp-preview-wrap"></div>' +
      '<form class="panel" id="cp-post-form" novalidate>' +
        '<h3>Post to your profile</h3>' +
        '<p class="sub">Share updates, hiring news, or photos. Students see your posts on your company page.</p>' +
        '<div class="field"><label for="cp-post-text">What is new?</label><textarea id="cp-post-text" maxlength="1000" placeholder="e.g. We are now accepting OJT applicants for the Summer batch!"></textarea></div>' +
        '<div class="field"><label for="cp-post-img">Photo (optional, under 1 MB)</label><input id="cp-post-img" type="file" accept="image/*"></div>' +
        '<div id="cp-post-msg"></div>' +
        '<div class="dialog-actions" style="justify-content:flex-end"><button class="btn-main" type="submit">Post</button></div>' +
      '</form></div>';

    renderPreview(main, coEmail);

    $('#cp-post-form').onsubmit = function (e) {
      e.preventDefault();
      var pm = $('#cp-post-msg');
      function pfail(t) { pm.innerHTML = '<div class="error" role="alert">' + esc(t) + '</div>'; }
      var text = $('#cp-post-text').value.trim();
      readPostImage($('#cp-post-img').files[0], function (img) {
        if (img === null) return pfail('Photo must be an image under 1 MB.');
        if (!text && !img) return pfail('Write something or add a photo first.');
        if (!addCompanyPost(coEmail, text, img || '')) return pfail('Only the company owner can post here.');
        $('#cp-post-text').value = '';
        $('#cp-post-img').value = '';
        pm.innerHTML = '<div class="ok" role="status">Posted to your profile.</div>';
        renderPreview(main, coEmail);
        toast('Posted to your company profile');
      });
    };
  }

  function openEditProfile(coEmail, onSaved) {
    if (!canEditCompany(coEmail)) { toast('Only the company owner can edit this profile'); return; }
    var p = getCompanyProfile(coEmail);
    var prev = cpAll()[coEmail] || {};
    var pending = { logo: undefined, cover: undefined };

    var wrap = document.createElement('div');
    wrap.className = 'overlay';
    document.body.appendChild(wrap);
    function close() { dismiss(wrap); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    wrap.onclick = function (e) { if (e.target === wrap) close(); };

    var sv = p.social || {};
    var inp = function (id, label, val, ph, extra) {
      return '<div class="field"><label for="' + id + '">' + label + '</label><input id="' + id + '" value="' + esc(val) + '" placeholder="' + esc(ph || '') + '"' + (extra || '') + '></div>';
    };
    var fields = inp('ed-tagline', 'Tagline', p.tagline, 'e.g. Your trusted IT partner in Subic', ' maxlength="90"') +
      '<div class="form-grid">' + inp('ed-industry', 'Industry', p.industry, 'e.g. IT & Tech') + inp('ed-loc', 'Address / Location', p.loc, 'e.g. SBMA, Olongapo City') + '</div>' +
      '<div class="field"><label for="ed-about">About the company</label><textarea id="ed-about" maxlength="800" placeholder="What does your company do? What will interns learn here?">' + esc(p.about) + '</textarea></div>' +
      '<div class="form-grid">' + inp('ed-email', 'Contact email', p.email, '') + inp('ed-phone', 'Contact number', p.phone, 'e.g. 0917 000 0000') + '</div>' +
      '<div class="form-grid">' + inp('ed-founded', 'Founded', p.founded, 'e.g. 2015') + inp('ed-size', 'Company size', p.size, 'e.g. 11-50 employees') + '</div>' +
      '<h3 style="margin:18px 0 6px">Social media &amp; links</h3>' +
      '<p class="sub" style="margin-bottom:6px">Paste the full link or just the address, like facebook.com/yourpage. Leave blank to hide it.</p>' +
      SOCIALS.map(function (s) { return inp('ed-s-' + s.key, s.label + ' link', sv[s.key] || '', s.ph); }).join('');

    wrap.innerHTML = '<div class="dialog detail cp-dialog" role="dialog" aria-modal="true" aria-labelledby="ed-title">' +
      '<div class="cp-edit-top"><h2 id="ed-title">Edit company profile</h2></div>' +
      '<div class="cp-cover-edit"><div class="cp-cover' + (p.cover ? '' : ' empty') + '" id="ed-cover-prev"' + (p.cover ? ' style="background-image:url(' + p.cover + ')"' : '') + '></div>' +
        '<div class="cp-media-btns">' +
          '<button class="cp-photo-btn" type="button" id="ed-cover-pick">Change cover</button><input id="ed-cover-file" type="file" accept="image/*" hidden>' +
          '<button class="cp-photo-btn" id="ed-cover-rm" type="button">Remove</button>' +
        '</div></div>' +
      '<div class="cp-edit-avatar"><div class="cp-avatar cp-avatar-lg" id="ed-logo-prev" style="background:' + esc(p.color) + '">' + (p.logo ? '<img src="' + p.logo + '" alt="">' : esc(p.ini)) + '</div>' +
        '<div class="cp-media-btns cp-media-inline">' +
          '<button class="cp-photo-btn" type="button" id="ed-logo-pick">Change photo</button><input id="ed-logo-file" type="file" accept="image/*" hidden>' +
          '<button class="cp-photo-btn" id="ed-logo-rm" type="button">Remove</button>' +
        '</div></div>' +
      '<form class="cp-edit-body" id="ed-form" novalidate>' +
        '<div class="field"><label for="ed-name">Company Name</label><input id="ed-name" value="' + esc(p.name) + '"></div>' +
        fields +
        '<div id="ed-msg"></div>' +
        '<div class="cp-foot-row"><button class="btn-ghost" id="ed-cancel" type="button">Cancel</button><button class="btn-main" type="submit">Save profile</button></div>' +
      '</form></div>';

    function edFail(t) { wrap.querySelector('#ed-msg').innerHTML = '<div class="error" role="alert">' + esc(t) + '</div>'; toast(t); }
    function setCoverPreview(src) {
      var el = wrap.querySelector('#ed-cover-prev');
      el.className = 'cp-cover' + (src ? '' : ' empty');
      el.style.backgroundImage = src ? 'url(' + src + ')' : '';
    }
    function setLogoPreview(src) {
      wrap.querySelector('#ed-logo-prev').innerHTML = src ? '<img src="' + src + '" alt="">' : esc(p.ini);
    }

    var cf = wrap.querySelector('#ed-cover-file');
    cf.onchange = function () {
      readCompanyImage(cf.files[0], function (img) {
        cf.value = '';
        if (img === null) return edFail('Please choose a valid image file for the cover.');
        if (img === undefined) return;
        pending.cover = img;
        setCoverPreview(img);
      });
    };
    var lf = wrap.querySelector('#ed-logo-file');
    lf.onchange = function () {
      readCompanyImage(lf.files[0], function (img) {
        lf.value = '';
        if (img === null) return edFail('Please choose a valid image file for the profile photo.');
        if (img === undefined) return;
        pending.logo = img;
        setLogoPreview(img);
      });
    };
    wrap.querySelector('#ed-cover-pick').onclick = function () { cf.click(); };
    wrap.querySelector('#ed-logo-pick').onclick = function () { lf.click(); };
    wrap.querySelector('#ed-cover-rm').onclick = function () { pending.cover = ''; setCoverPreview(''); };
    wrap.querySelector('#ed-logo-rm').onclick = function () { pending.logo = ''; setLogoPreview(''); };
    wrap.querySelector('#ed-cancel').onclick = close;

    wrap.querySelector('#ed-form').onsubmit = function (e) {
      e.preventDefault();
      var data = {};
      var newName = wrap.querySelector('#ed-name').value.trim();
      if (!newName) return edFail('Company Name cannot be empty.');

      CP_EDITABLE.forEach(function (k) { data[k] = wrap.querySelector('#ed-' + k).value.trim(); });
      if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) return edFail('Enter a valid contact email.');

      data.social = {};
      var bad = '';
      SOCIALS.forEach(function (s) {
        var raw = wrap.querySelector('#ed-s-' + s.key).value.trim();
        if (!raw) return;
        var u = cleanUrl(raw);
        if (u) data.social[s.key] = u; else bad = bad || s.label;
      });
      if (bad) return edFail('Check the ' + bad + ' link and try again.');

      data.logo = pending.logo !== undefined ? pending.logo : (prev.logo || '');
      data.cover = pending.cover !== undefined ? pending.cover : (prev.cover || '');

      // Update company name in User Store
      var allUsers = users();
      if (allUsers[coEmail]) {
        allUsers[coEmail].companyName = newName;
        allUsers[coEmail].name = newName + ' Admin';
        store.set('ojt_users', allUsers);
        state.user = allUsers[coEmail];
      }

      // Update existing custom jobs for this company
      var customJobs = store.get('ojt_custom_jobs', []);
      customJobs.forEach(function(j) {
        if (j.coEmail === coEmail) {
          j.co = newName;
          j.ini = initials(newName);
        }
      });
      store.set('ojt_custom_jobs', customJobs);

      if (!saveCompanyProfile(coEmail, data)) return edFail('Only the company owner can edit this profile.');
      close();
      toast('Company profile saved');
      if (onSaved) onSaved();
    };
  }

  function openCompanyProfile(coEmail, opener) {
    var wrap = document.createElement('div');
    wrap.className = 'overlay';
    document.body.appendChild(wrap);
    function close() { dismiss(wrap); document.removeEventListener('keydown', onKey); if (opener && document.contains(opener)) opener.focus(); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    wrap.onclick = function (e) { if (e.target === wrap) close(); };

    wrap.innerHTML = '<div class="dialog detail cp-dialog" role="dialog" aria-modal="true" aria-label="Company profile">' + cpCardHtml(coEmail, 'public') +
      '<div class="cp-foot"><button class="btn-main" id="cp-close" type="button">Close</button></div></div>';

    $('#cp-close', wrap).onclick = close;
    wrap.querySelectorAll('a[href="#admin-profile"]').forEach(function (a) { a.onclick = close; });
    wrap.querySelectorAll('[data-open-job]').forEach(function (b) {
      b.onclick = function () { openJob(b.dataset.openJob, b); };
    });
  }

  function notifs() { return store.get('ojt_notifs_' + state.user.email, []); }
  function addNotif(email, text, tag) {
    var list = store.get('ojt_notifs_' + email, []);
    list.unshift({ id: 'n' + Date.now() + Math.floor(Math.random() * 1000), text: text, time: new Date().toISOString(), read: false, tag: tag || '' });
    store.set('ojt_notifs_' + email, list);
  }
  // One unread chat notification per conversation, so a burst of messages does not flood the list
  function notifyChat(email, text, tag) {
    var list = store.get('ojt_notifs_' + email, []);
    if (list.some(function (n) { return n.tag === tag && !n.read; })) return;
    addNotif(email, text, tag);
  }
  function markChatRead(tag) {
    var me = state.user.email;
    var list = store.get('ojt_notifs_' + me, []), changed = false;
    list.forEach(function (n) { if (n.tag === tag && !n.read) { n.read = true; changed = true; } });
    if (changed) store.set('ojt_notifs_' + me, list);
  }
  function unreadCount() {
    return notifs().filter(function (n) { return !n.read; }).length;
  }
  function currentView() {
    var h = location.hash.slice(1);
    if (isCompanyAdmin()) {
      return ['admin-dash', 'admin-apps', 'admin-profile', 'notifications'].indexOf(h) !== -1 ? h : 'admin-dash';
    }
    return NAV.some(function (n) { return n.id === h; }) ? h : 'home';
  }
  // Plays the closing animation, then removes the popup
  function dismiss(el) {
    if (!el || !el.isConnected) return;
    el.querySelectorAll('[id]').forEach(function (n) { n.removeAttribute('id'); });
    el.classList.add('closing');
    el.inert = true;
    setTimeout(function () { el.remove(); }, 240);
  }
  function celebrate(title, sub) {
    var c = document.createElement('div');
    c.className = 'cheer';
    c.setAttribute('aria-hidden', 'true');
    var bits = '', colors = ['#2d5ca6', '#e9b267', '#2f8f57', '#e0466a', '#7fa6d9'];
    for (var i = 0; i < 28; i++) {
      var a = Math.PI * 2 * i / 28, d = 110 + Math.random() * 110;
      bits += '<i style="background:' + colors[i % 5] + ';--dx:' + Math.round(Math.cos(a) * d) + 'px;--dy:' + Math.round(Math.sin(a) * d + 50) + 'px;--rot:' + Math.round(Math.random() * 540) + 'deg"></i>';
    }
    c.innerHTML = '<div class="cheer-card"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26"/><path d="M20 33l8 8 17-18"/></svg><strong>' + esc(title) + '</strong><span>' + esc(sub) + '</span>' + bits + '</div>';
    document.body.appendChild(c);
    setTimeout(function () { c.classList.add('closing'); setTimeout(function () { c.remove(); }, 320); }, 1900);
  }
  function toast(msg) {
    var slot = $('#toast-slot');
    var warn = /^(choose|upload|use|messaging)|must|could not|cannot|enter /i.test(msg);
    slot.innerHTML = '<div class="toast' + (warn ? ' warn' : '') + '" role="status"><span class="t-ic" aria-hidden="true">' + (warn ? '!' : '&#10003;') + '</span><span>' + esc(msg) + '</span></div>';
    clearTimeout(toast.t);
    clearTimeout(toast.t2);
    toast.t = setTimeout(function () {
      if (slot.firstChild) slot.firstChild.classList.add('out');
      toast.t2 = setTimeout(function () { slot.innerHTML = ''; }, 300);
    }, 2800);
  }

  // Admin sign-in is hidden: open with #admin in the URL, or press Ctrl+Shift+A on the login page
  function isAdminMode() {
    return location.hash === '#admin' || !!state.adminMode;
  }
  document.addEventListener('keydown', function (e) {
    if (state.user || !(e.ctrlKey && e.shiftKey && e.key && e.key.toLowerCase() === 'a')) return;
    e.preventDefault();
    state.adminMode = !state.adminMode;
    renderAuth(state.adminMode ? 'Admin sign-in opened.' : '', state.adminMode ? 'ok' : '');
  });

  function renderAuth(msg, kind) {
    var adminMode = isAdminMode();
    var isLogin = state.authTab === 'login' || adminMode;
    document.body.dataset.view = 'auth';
    var prev = $('#auth-form') ? $('.auth') : null;
    var tabKey = adminMode ? 'admin' : (isLogin ? 'login' : 'register');
    var roleKey = state.regRole === 'company' ? 'company' : 'student';
    var sameTab = !!prev && prev.dataset.tab === tabKey;
    var kept = {}, keptFile = null;
    if (prev) prev.querySelectorAll('input[id], select[id]').forEach(function (el) {
      if (el.type === 'file') { if (sameTab && el.files.length) keptFile = el; }
      else if (el.id === 'auth-pass') { if (sameTab && !isLogin) kept[el.id] = el.value; }
      else kept[el.id] = el.type === 'checkbox' ? el.checked : el.value;
    });
    var fx = '';
    if (!adminMode) fx += ' split';
    if (prev) {
      fx += ' still';
      if (!sameTab && !adminMode && prev.dataset.tab !== 'admin') fx += ' sw-tab';
      if (sameTab && !isLogin && prev.dataset.role !== roleKey) fx += ' sw-role';
      if (msg && kind !== 'ok') fx += ' shake';
    }
    var side = adminMode ? '' : '<aside class="auth-side"><span class="eyebrow"><i></i>Olongapo City OJT</span>' +
      '<h2>Your OJT journey <em>starts here.</em></h2><p>One place to find openings, apply, and keep track of your training.</p>' +
      [['search', 'Find openings', 'IT, hotel and tourism, admin and business'], ['apps', 'Apply and track', 'See the status of every application'], ['clock', 'Log your hours', 'Record OJT time once you are accepted']].map(function (f, i) {
        return '<div class="feat" style="--i:' + i + '"><b>' + ic(f[0], 22) + '</b><span><strong>' + f[1] + '</strong><small>' + f[2] + '</small></span></div>';
      }).join('') + '</aside>';
    var html = '<div class="inner auth' + fx + '" data-tab="' + tabKey + '" data-role="' + roleKey + '" style="--from:' + (fx.indexOf('sw-tab') !== -1 ? (isLogin ? '100%' : '0%') : (roleKey === 'company' ? '0%' : 'calc(100% + 4px)')) + '">' + side + '<div class="auth-card">' +
      '<div class="auth-head">' + LOGO + '<h1>' + (adminMode ? 'Admin Panel' : 'FindOJT') + '</h1>' +
      '<p>' + (adminMode ? 'Authorized FindOJT staff only.' : 'Find your on-the-job training in Olongapo.') + '</p></div>';
    if (!adminMode) {
      html += '<div class="tabs" role="tablist">' +
        '<button class="tab" role="tab" id="tab-login" aria-selected="' + isLogin + '" type="button">Log in</button>' +
        '<button class="tab" role="tab" id="tab-register" aria-selected="' + !isLogin + '" type="button">Register</button></div>';
    }
    html += '<form class="auth-body" id="auth-form" novalidate>';
    if (!isLogin) {
      html += '<div class="cats role-pick" role="group" aria-label="Account type">' +
        '<button class="cat" type="button" data-role="student" aria-pressed="' + (state.regRole !== 'company') + '">Student</button>' +
        '<button class="cat" type="button" data-role="company" aria-pressed="' + (state.regRole === 'company') + '">Company</button></div>';
      html += '<div class="field"><label for="reg-name">' + (state.regRole === 'company' ? 'Company name' : 'Full name') + '</label><input id="reg-name" autocomplete="name" placeholder="' + (state.regRole === 'company' ? 'e.g. Subic ICT Corp' : 'e.g. Juan Dela Cruz') + '"></div>';
    }
    html += '<div class="field"><label for="auth-email">Email</label><input id="auth-email" type="email" autocomplete="email" placeholder="you@school.edu.ph or company email"></div>';
    if (!isLogin && state.regRole !== 'company') {
      html += '<div class="form-grid"><div class="field"><label for="reg-school">School / Company Sector</label><input id="reg-school" placeholder="e.g. Gordon College"></div>' +
        '<div class="field"><label for="reg-course">Course / Department</label><input id="reg-course" placeholder="e.g. BS IT"></div></div>';
    }
    if (!isLogin && state.regRole === 'company') {
      html += '<div class="form-grid"><div class="field"><label for="reg-regtype">Registration type</label><select id="reg-regtype"><option value="">Select...</option><option>DTI Business Name</option><option>SEC Registration</option><option>CDA Registration</option></select></div>' +
        '<div class="field"><label for="reg-regno">Registration number</label><input id="reg-regno" placeholder="e.g. 1234567"></div></div>' +
        '<div class="field"><label for="reg-proof">Proof of registration</label><input id="reg-proof" type="file" accept="image/*"><small style="color:var(--muted);font-size:12px">Photo or screenshot of your DTI, SEC, or CDA certificate. JPG or PNG, under 4 MB.</small></div>' +
        '<p class="fine">FindOJT will verify your company before you can post OJT openings.</p>';
    }
    if (!isLogin) html += '<div class="form-grid"><div class="field"><label for="reg-secq">Security question</label><select id="reg-secq"><option value="">Choose one...</option>' + SEC_QUESTIONS.map(function (q) { return '<option>' + esc(q) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="reg-seca">Your answer</label><input id="reg-seca" autocomplete="off" placeholder="For password reset"></div></div>';
    html += '<div class="field pwfield"><label for="auth-pass">Password</label><input id="auth-pass" type="password" autocomplete="' + (isLogin ? 'current-password' : 'new-password') + '" placeholder="' + (isLogin ? 'Your password' : 'At least 6 characters') + '"><button class="pw-toggle" id="pw-toggle" type="button" aria-label="Show password">Show</button></div>';
    if (isLogin) html += '<button class="linkbtn" id="forgot-link" type="button" style="color:#0b4fa8">Forgot password?</button>';
    if (!isLogin) html += '<label class="consent"><input type="checkbox" id="reg-consent"><span>I agree to the <button class="link-inline" id="privacy-link" type="button">Privacy Notice</button>. My details are used only for OJT matching, company review, and hour tracking.</span></label>';
    if (msg) html += '<div class="' + (kind === 'ok' ? 'ok' : 'error') + '" role="alert">' + esc(msg) + '</div>';
    html += '<button class="btn-main" type="submit">' + (isLogin ? 'Log in' : 'Create account') + '</button>';
    if (!DEMO) { /* no demo accounts in production */ } else if (adminMode) {
      html += '<button class="linkbtn" id="verifier-demo-btn" type="button" style="color:#0b4fa8">Use admin demo account</button>';
    } else if (isLogin) {
      html += '<button class="linkbtn" id="demo-btn" type="button">OJT Applicant Demo Account</button>' +
              '<button class="linkbtn" id="admin-demo-btn" type="button" style="color:#0b4fa8">Company Owner Admin Account </button>';
    }
    html += (api.enabled ? '' : '<p class="fine">Accounts and applications are saved in this browser only.</p>') + '</form></div></div>';
    $('#app').innerHTML = html;
    Object.keys(kept).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (el.type === 'checkbox') el.checked = kept[id]; else el.value = kept[id];
    });
    if (keptFile && $('#reg-proof')) $('#reg-proof').replaceWith(keptFile);

    if (!adminMode) {
      $('#tab-login').onclick = function () { state.authTab = 'login'; renderAuth(); };
      $('#tab-register').onclick = function () { state.authTab = 'register'; renderAuth(); };
    }
    $('#auth-form').onsubmit = onAuthSubmit;
    document.querySelectorAll('button[data-role]').forEach(function (b) { b.onclick = function () { state.regRole = b.dataset.role; renderAuth(); }; });
    var tg = $('#pw-toggle');
    tg.onclick = function () {
      var i = $('#auth-pass');
      var show = i.type === 'password';
      i.type = show ? 'text' : 'password';
      tg.textContent = show ? 'Hide' : 'Show';
    };
    var demo = $('#demo-btn');
    if (demo) demo.onclick = function () { loginDemo(); };
    var adminDemo = $('#admin-demo-btn');
    if (adminDemo) adminDemo.onclick = function () { loginCompanyAdminDemo(); };
    var vDemo = $('#verifier-demo-btn');
    if (vDemo) vDemo.onclick = function () { loginVerifierDemo(); };
    var pl = $('#privacy-link');
    if (pl) pl.onclick = showPrivacy;
    var fl = $('#forgot-link');
    if (fl) fl.onclick = function () { state.forgot = { step: 1, email: ($('#auth-email').value || '').trim() }; renderForgot(); };
  }

    function remoteAuth(email, pass) {
    var login = state.authTab === 'login' || isAdminMode();
    var body = { email: email, password: pass };
    var ready = Promise.resolve();
    if (!login) {
      var isCo = state.regRole === 'company';
      body.role = isCo ? 'company' : 'student';
      body.name = $('#reg-name').value.trim();
      body.securityQuestion = $('#reg-secq').value;
      body.securityAnswer = $('#reg-seca').value.trim().toLowerCase();
      body.consent = $('#reg-consent').checked;
      if (!body.name) return renderAuth(isCo ? 'Enter your company name.' : 'Enter your full name.');
      if (pass.length < 8) return renderAuth('Use a password with at least 8 characters.');
      if (!body.securityQuestion || body.securityAnswer.length < 2) return renderAuth('Choose a security question and answer it.');
      if (!body.consent) return renderAuth('Please agree to the Privacy Notice to continue.');
      if (isCo) {
        body.regType = $('#reg-regtype').value;
        body.regNo = $('#reg-regno').value.trim();
        var pf = $('#reg-proof').files[0];
        if (!body.regType || !body.regNo || !pf) return renderAuth('Add your registration type, number and proof photo.');
        ready = compressImage(pf).then(function (d) { body.proof = d; }).catch(function () { throw new Error('Could not read the proof image. Use a JPG or PNG photo.'); });
      } else {
        body.school = $('#reg-school').value.trim();
        body.course = $('#reg-course').value.trim();
      }
    }
    var btn = $('.btn-main[type="submit"]');
    if (btn) { btn.disabled = true; btn.textContent = 'Please wait\u2026'; }
    ready.then(function () { return api.post(login ? '/auth/login' : '/auth/register', body); })
      .then(function (r) { if (r && r.token) api.setToken(r.token); return loadState(true); })
      .then(function () {
        var me = users()[email];
        if (!me) throw new Error('The server did not return your account.');
        if (isAdminMode() && !me.isSiteAdmin) { api.post('/auth/logout').catch(function () {}); resetCache(); throw new Error('This sign-in is for FindOJT staff only.'); }
        startSession(email);
      })
      .catch(function (e) { renderAuth(e.message || 'Something went wrong. Try again.'); });
  }

  function onAuthSubmit(e) {
    e.preventDefault();
    var email = $('#auth-email').value.trim().toLowerCase();
    var pass = $('#auth-pass').value;
    if (!/^\S+@\S+\.\S+$/.test(email)) return renderAuth('Enter a valid email address.');
    if (api.enabled) return remoteAuth(email, pass);
    
    var all = users();
    var matchedJob = DEFAULT_JOBS.filter(function(j) { return j.coEmail === email; })[0];

    if ((DEMO && matchedJob) || (all[email] && all[email].isCompanyAdmin)) {
      sha(pass).then(function (h) {
        if (!all[email]) {
          all[email] = { name: (matchedJob ? matchedJob.co : 'Company') + ' Admin', email: email, hash: h, isCompanyAdmin: true, companyName: matchedJob ? matchedJob.co : 'Company' };
          store.set('ojt_users', all);
        }
        if (h !== all[email].hash) return renderAuth('Wrong password for company owner.');
        startSession(email);
      });
      return;
    }

    var loginMode = state.authTab === 'login' || isAdminMode();
    if (loginMode) {
      var u = all[email];
      if (!u) return renderAuth('No account found for that email. Register first.');
      if (isAdminMode() && !u.isSiteAdmin) return renderAuth('This sign-in is for FindOJT staff only.');
      sha(pass).then(function (h) {
        if (h !== u.hash) return renderAuth('Wrong password. Try again.');
        startSession(email);
      });
    } else {
      var isCo = state.regRole === 'company';
      var name = $('#reg-name').value.trim();
      var school = isCo ? '' : $('#reg-school').value.trim();
      var course = isCo ? '' : $('#reg-course').value.trim();
      var regType = isCo ? $('#reg-regtype').value : '';
      var regNo = isCo ? $('#reg-regno').value.trim() : '';
      if (!name) return renderAuth(isCo ? 'Enter your company name.' : 'Enter your full name.');
      if (pass.length < 6) return renderAuth('Use a password with at least 6 characters.');
      if (all[email]) return renderAuth('That email is already registered. Log in instead.');
      if (isCo && !regType) return renderAuth('Choose your registration type.');
      if (!$('#reg-consent').checked) return renderAuth('Please agree to the Privacy Notice to continue.');
      var secQ = $('#reg-secq').value;
      var secA = $('#reg-seca').value.trim();
      if (!secQ) return renderAuth('Choose a security question for password recovery.');
      if (secA.length < 2) return renderAuth('Enter an answer for your security question.');
      var proofFile = isCo ? $('#reg-proof').files[0] : null;
      if (isCo && !proofFile) return renderAuth('Upload a photo of your registration proof (DTI, SEC, or CDA).');
      if (proofFile && (!/^image\//.test(proofFile.type) || proofFile.size > 4 * 1024 * 1024)) return renderAuth('Proof must be a JPG or PNG image under 4 MB.');
      if (isCo && !/^[A-Za-z0-9-]{5,}$/.test(regNo)) return renderAuth('Enter a valid registration number (at least 5 letters or digits).');
      Promise.all([sha(pass), isCo ? compressImage(proofFile) : Promise.resolve(''), sha(secA.toLowerCase())]).then(function (r) {
        var h = r[0], proof = r[1], sa = r[2];
        if (isCo) {
          all[email] = { name: name + ' Admin', email: email, hash: h, isCompanyAdmin: true, companyName: name,
            regType: regType, regNo: regNo, proof: proof, verification: 'pending', submittedAt: new Date().toISOString(), secq: secQ, seca: sa, consentAt: new Date().toISOString() };
          store.set('ojt_users', all);
          audit(email, 'Registered company account', name);
          addNotif(email, 'Thanks for registering ' + name + '. Your company is pending verification. You can post openings once FindOJT approves your account.');
        } else {
          all[email] = { name: name, email: email, hash: h, school: school, course: course, hours: '', avatar: '', isCompanyAdmin: false, secq: secQ, seca: sa, consentAt: new Date().toISOString() };
          store.set('ojt_users', all);
          state.user = all[email];
          audit(email, 'Registered student account', name);
          addNotif(email, 'Welcome to FindOJT, ' + name.split(' ')[0] + '. Browse openings and tap Apply to get started.');
        }
        startSession(email);
      }).catch(function () { renderAuth('Could not read the proof image. Please use a JPG or PNG photo.'); });
    }
  }

  function loginDemo() {
    if (!DEMO) return;
    var email = 'demo@findojt.ph';
    var all = users();
    sha('demo1234').then(function (h) {
      if (!all[email]) {
        all[email] = { name: 'Demo Student', email: email, hash: h, school: 'Sample College', course: 'BS Information Technology', hours: '300', avatar: '', isCompanyAdmin: false };
        store.set('ojt_users', all);
        addNotif(email, 'Welcome to FindOJT demo account.');
      }
      startSession(email);
    });
  }

  function loginCompanyAdminDemo() {
    if (!DEMO) return;
    var email = 'company.it@findojt.ph';
    var all = users();
    sha('company123').then(function (h) {
      if (!all[email]) {
        all[email] = { name: 'Subic Bay ICT Admin', email: email, hash: h, isCompanyAdmin: true, companyName: 'Subic Bay ICT Solution' };
      } else {
        all[email].isCompanyAdmin = true;
        if (!all[email].companyName) all[email].companyName = 'Subic Bay ICT Solution';
      }
      store.set('ojt_users', all);
      startSession(email);
    });
  }

  function loginVerifierDemo() {
    if (!DEMO) return;
    var email = 'verifier@findojt.ph';
    var all = users();
    sha('verify123').then(function (h) {
      if (!all[email]) all[email] = { email: email, hash: h, isCompanyAdmin: false };
      all[email].name = 'FindOJT Admin';
      all[email].isSiteAdmin = true;
      store.set('ojt_users', all);
      startSession(email);
    });
  }

  // Reads a photo, shrinks it to 1200px and stores it as a compact JPEG data URL
  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onerror = function () { reject(new Error('read')); };
      r.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          var k = Math.min(1, 1200 / Math.max(img.width, img.height));
          var c = document.createElement('canvas');
          c.width = Math.round(img.width * k);
          c.height = Math.round(img.height * k);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', 0.8));
        };
        img.onerror = function () { reject(new Error('image')); };
        img.src = ev.target.result;
      };
      r.readAsDataURL(file);
    });
  }


  /* ---------- Activity log (admin can see) ---------- */
  function audit(actor, action, target) {
    var list = store.get('ojt_audit', []);
    list.unshift({ id: 'a' + Date.now() + Math.floor(Math.random() * 1000), time: new Date().toISOString(), actor: actor || 'system', action: action, target: target || '' });
    store.set('ojt_audit', list.slice(0, 300));
  }
  function auditRowsHtml() {
    var list = store.get('ojt_audit', []).slice(0, 60);
    if (!list.length) return '<tr><td colspan="4" class="ap-empty">No activity yet.</td></tr>';
    return list.map(function (e) {
      return '<tr><td>' + esc(fmtDateTime(e.time)) + '</td><td>' + esc(e.actor) + '</td><td>' + esc(e.action) + '</td><td>' + esc(e.target) + '</td></tr>';
    }).join('');
  }

  /* ---------- Privacy notice (RA 10173) ---------- */
  function showPrivacy() {
    var wrap = document.createElement('div');
    wrap.className = 'overlay';
    wrap.innerHTML = '<div class="dialog" role="dialog" aria-modal="true" aria-labelledby="pn-title">' +
      '<div class="dlg-head"><div><h2 id="pn-title">Privacy Notice</h2><p>Republic Act No. 10173, Data Privacy Act of 2012</p></div></div>' +
      '<div class="dlg-scroll pn-body">' +
        '<p><strong>What we collect:</strong> name, email, school, course, contact details, address, skills, OJT hours, registration documents, and files you upload when you apply.</p>' +
        '<p><strong>Why:</strong> to match students with OJT openings, let companies review applicants, track OJT hours, and verify companies.</p>' +
        '<p><strong>Who sees it:</strong> only the company you apply to and FindOJT administrators. Companies see only their own applicants.</p>' +
        '<p><strong>How long:</strong> data is kept while your account is active. You may ask FindOJT to correct or delete it.</p>' +
        '<p><strong>Your rights:</strong> you may access, correct, or request deletion of your personal data, and withdraw consent by contacting FindOJT.</p>' +
        '<p class="fine">This prototype keeps data in this browser only. A real system must store data on secured servers.</p>' +
      '</div>' +
      '<div class="dlg-foot"><div class="dialog-actions"><button class="btn-main" id="pn-close" type="button">Close</button></div></div></div>';
    function close() { dismiss(wrap); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    wrap.onclick = function (e) { if (e.target === wrap) close(); };
    document.body.appendChild(wrap);
    wrap.querySelector('#pn-close').onclick = close;
  }

  /* ---------- Forgot password (security question) ---------- */
  var SEC_QUESTIONS = ["What is your mother's maiden name?", "What is the name of your first pet?", "In what city were you born?", "What is your favorite food?"];

  function renderForgot(msg, kind) {
    var f = state.forgot || { step: 1 };
    document.body.dataset.view = 'auth';
    var body = f.step === 1
      ? '<div class="field"><label for="fg-email">Email</label><input id="fg-email" type="email" autocomplete="email" value="' + esc(f.email || '') + '" placeholder="The email you registered with"></div>'
      : '<p class="fine" style="text-align:left;margin:0 0 12px"><strong>Question:</strong> ' + esc(f.q) + '</p>' +
        '<div class="field"><label for="fg-ans">Your answer</label><input id="fg-ans" autocomplete="off"></div>' +
        '<div class="field"><label for="fg-pass">New password</label><input id="fg-pass" type="password" autocomplete="new-password" placeholder="At least 6 characters"></div>' +
        '<div class="field"><label for="fg-pass2">Confirm new password</label><input id="fg-pass2" type="password" autocomplete="new-password"></div>';
    $('#app').innerHTML = '<div class="inner auth"><div class="auth-card">' +
      '<div class="auth-head">' + LOGO + '<h1>Reset password</h1><p>' + (f.step === 1 ? 'Enter your email to continue.' : 'Answer your security question to set a new password.') + '</p></div>' +
      '<form class="auth-body" id="fg-form" novalidate>' + body +
      '<div id="fg-msg" class="' + (msg ? (kind === 'ok' ? 'ok' : 'error') : '') + '" role="alert">' + esc(msg || '') + '</div>' +
      '<button class="btn-main" type="submit">' + (f.step === 1 ? 'Continue' : 'Reset password') + '</button>' +
      '<button class="linkbtn" id="fg-back" type="button">Back to log in</button></form></div></div>';
    $('#fg-back').onclick = function () { state.forgot = null; renderAuth(); };
    function showFgMsg(t) { var el = $('#fg-msg'); if (el) { el.className = 'error'; el.textContent = t; } }
    $('#fg-form').onsubmit = function (e) {
      e.preventDefault();
      if (f.step === 1) {
        var em = $('#fg-email').value.trim().toLowerCase();
        if (api.enabled) { api.post('/auth/recover', { email: em }).then(function (r) { state.forgot = { step: 2, email: em, q: r.question }; renderForgot(); }).catch(function (e) { showFgMsg(e.message); }); return; }
        var u = users()[em];
        if (!u) return showFgMsg('No account found for that email.');
        if (!u.secq || !u.seca) return showFgMsg('This account was made before recovery questions existed. Please register a new account or ask FindOJT for help.');
        state.forgot = { step: 2, email: em, q: u.secq };
        return renderForgot();
      }
      var ans = $('#fg-ans').value.trim().toLowerCase();
      var p1 = $('#fg-pass').value, p2 = $('#fg-pass2').value;
      if (!ans) return showFgMsg('Enter your answer.');
      if (p1.length < (api.enabled ? 8 : 6)) return showFgMsg('Use a password with at least ' + (api.enabled ? 8 : 6) + ' characters.');
      if (p1 !== p2) return showFgMsg('The passwords do not match.');
      if (api.enabled) { api.post('/auth/reset', { email: f.email, answer: ans, password: p1 }).then(function () { state.forgot = null; renderAuth('Password updated. You can log in now.', 'ok'); }).catch(function (e) { showFgMsg(e.message); }); return; }
      var all = users(), me = all[f.email];
      if (!me) { state.forgot = null; return renderAuth('Account not found.'); }
      sha(ans).then(function (ha) {
        if (ha !== me.seca) return showFgMsg('Wrong answer. Please try again.');
        return sha(p1).then(function (hp) {
          me.hash = hp;
          store.set('ojt_users', all);
          audit(f.email, 'Reset password', '');
          state.forgot = null;
          renderAuth('Password updated. You can log in now.', 'ok');
        });
      });
    };
  }

  /* ---------- OJT hours (daily time record) ---------- */
  function ymd(d) {
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function toMin(t) { var p = t.split(':'); return (+p[0]) * 60 + (+p[1]); }
  function fmtClock(t) {
    var p = t.split(':'), h = +p[0];
    return (((h + 11) % 12) + 1) + ':' + p[1] + ' ' + (h >= 12 ? 'PM' : 'AM');
  }
  function fmtDay(d) {
    try { return new Date(d + 'T00:00:00').toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' }); } catch (e) { return d; }
  }
  function dtrKey(jobId, email) { return 'ojt_dtr|' + jobId + '|' + email; }
  function dtrTotals(list) {
    var v = 0, l = 0;
    list.forEach(function (e) { l += e.hours; if (e.verified) v += e.hours; });
    return { verified: Math.round(v * 100) / 100, logged: Math.round(l * 100) / 100 };
  }
  function dtrBtn(jobId, email, label) {
    return '<button class="dtr-open" type="button" data-dtr="' + esc(jobId) + '" data-student="' + esc(email) + '">' + esc(label) + '</button>';
  }

  function openDtr(jobId, studentEmail) {
    var j = jobById(jobId);
    if (!j) return;
    var iAmCompany = isCompanyAdmin();
    var app = store.get('ojt_apps_' + studentEmail, []).filter(function (a) { return a.jobId === jobId; })[0];
    if (!app || app.status !== 'Accepted') { toast('OJT hours open once the application is accepted'); return; }
    var stu = users()[studentEmail] || { name: 'Student' };
    var req = app.hours ? +app.hours : 0;
    var key = dtrKey(jobId, studentEmail);

    var wrap = document.createElement('div');
    wrap.className = 'overlay';
    document.body.appendChild(wrap);
    function close() { dismiss(wrap); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    wrap.onclick = function (e) { if (e.target === wrap) close(); };

    function addEntry() {
      var date = $('#dtr-date', wrap).value, tin = $('#dtr-in', wrap).value, tout = $('#dtr-out', wrap).value;
      if (!date) return toast('Choose the date');
      if (date > ymd(new Date())) return toast('The date cannot be in the future');
      if (!tin || !tout) return toast('Enter time in and time out');
      var hrs = (toMin(tout) - toMin(tin)) / 60;
      if (hrs <= 0) return toast('Time out must be after time in');
      if (hrs > 12) return toast('Maximum is 12 hours per entry');
      var list = store.get(key, []);
      list.push({ id: 'd' + Date.now(), date: date, tin: tin, tout: tout, hours: Math.round(hrs * 100) / 100, verified: false });
      store.set(key, list);
      audit(studentEmail, 'Logged OJT time', (Math.round(hrs * 100) / 100) + ' h on ' + date + ' · ' + plain(j.title));
      toast('Entry added. Waiting for company verification.');
      draw();
    }
    function verifyEntry(id) {
      var list = store.get(key, []);
      var e = list.filter(function (x) { return x.id === id; })[0];
      if (!e) return;
      e.verified = true;
      store.set(key, list);
      audit(state.user.email, 'Verified OJT hours', (stu.name) + ' · ' + e.hours + ' h on ' + e.date);
      addNotif(studentEmail, 'Your company verified ' + e.hours + ' hour(s) on ' + fmtDay(e.date) + '.');
      var t = dtrTotals(list);
      if (req && t.verified >= req) {
        var tag = 'ojt-done|' + key;
        if (!store.get('ojt_notifs_' + studentEmail, []).some(function (n) { return n.tag === tag; })) {
          addNotif(studentEmail, 'Congratulations! You completed the ' + req + ' required OJT hours for ' + plain(j.title) + '.', tag);
        }
      }
      draw();
    }
    function removeEntry(id) {
      store.set(key, store.get(key, []).filter(function (x) { return x.id !== id; }));
      draw();
    }

    function draw() {
      var list = store.get(key, []);
      var t = dtrTotals(list);
      var pct = req ? Math.min(100, Math.round(t.verified * 100 / req)) : 0;
      var done = req && t.verified >= req;
      var summary = '<div class="dtr-sum"><div class="dtr-big"><strong>' + t.verified + '</strong><span> of ' + (req || '-') + ' hours verified</span></div>' +
        '<div class="dtr-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
        '<p class="sub">' + t.logged + ' hours logged &middot; ' + (done ? '<span class="dtr-ok">Completed</span>' : (req ? (Math.round((req - t.verified) * 100) / 100) + ' hours to go' : 'No required hours set')) + '</p></div>';
      var form = iAmCompany ? '' :
        '<form class="dtr-form" id="dtr-form" novalidate><h3>Log your time</h3><div class="dtr-grid">' +
          '<div class="field"><label for="dtr-date">Date</label><input id="dtr-date" type="date" value="' + ymd(new Date()) + '" max="' + ymd(new Date()) + '"></div>' +
          '<div class="field"><label for="dtr-in">Time in</label><input id="dtr-in" type="time"></div>' +
          '<div class="field"><label for="dtr-out">Time out</label><input id="dtr-out" type="time"></div></div>' +
          '<div class="dtr-actions"><span class="sub">Lunch break is not deducted. Maximum 12 hours per entry.</span><button class="btn-main" type="submit">Add entry</button></div></form>';
      var rows = list.length ? '<div class="dtr-list">' + list.slice().reverse().map(function (e) {
        var act = '';
        if (iAmCompany && !e.verified) act = '<button class="btn-main" type="button" data-dtr-verify="' + esc(e.id) + '">Verify</button>';
        if (!iAmCompany && !e.verified) act = '<button class="btn-ghost" type="button" data-dtr-del="' + esc(e.id) + '">Remove</button>';
        return '<div class="dtr-row"><div><strong>' + esc(fmtDay(e.date)) + '</strong><small>' + esc(fmtClock(e.tin)) + ' to ' + esc(fmtClock(e.tout)) + '</small></div>' +
          '<div class="dtr-hrs">' + e.hours + ' h</div>' +
          '<div class="dtr-act"><span class="dtr-chip ' + (e.verified ? 'ok' : '') + '">' + (e.verified ? 'Verified' : 'Waiting') + '</span> ' + act + '</div></div>';
      }).join('') + '</div>' : '<div class="dtr-empty">No time entries yet.</div>';

      wrap.innerHTML = '<div class="dialog detail dtr-dialog" role="dialog" aria-modal="true" aria-labelledby="dtr-title">' +
        '<div class="dlg-head"><div><h2 id="dtr-title">OJT hours</h2><p>' + esc(stu.name) + ' &middot; ' + esc(plain(j.title)) + '</p></div></div>' +
        '<div class="dlg-scroll">' + summary + form + '<h3 class="dtr-h3">Time entries</h3>' + rows + '</div>' +
        '<div class="dlg-foot"><div class="dialog-actions"><button class="btn-main" id="dtr-close" type="button">Close</button></div></div></div>';
      wrap.querySelector('#dtr-close').onclick = close;
      if (!iAmCompany) wrap.querySelector('#dtr-form').onsubmit = function (e) { e.preventDefault(); addEntry(); };
      wrap.querySelectorAll('[data-dtr-verify]').forEach(function (b) { b.onclick = function () { verifyEntry(b.dataset.dtrVerify); }; });
      wrap.querySelectorAll('[data-dtr-del]').forEach(function (b) { b.onclick = function () { removeEntry(b.dataset.dtrDel); }; });
    }
    draw();
  }

  function startSession(email) {
    audit(email, 'Signed in', '');
    state.user = users()[email];
    state.intro = true;
    store.set('ojt_session', email);
    location.hash = isCompanyAdmin() ? 'admin-dash' : 'home';
    renderShell();
  }
  function logout() {
    if (state.user) audit(state.user.email, 'Signed out', '');
    if (api.enabled) { api.post('/auth/logout').catch(function () {}); resetCache(); }
    store.set('ojt_session', '');
    state.user = null;
    state.authTab = 'login';
    history.replaceState(null, '', location.pathname + (location.hash === '#admin' ? '#admin' : ''));
    renderAuth('You have been logged out.', 'ok');
  }

  function popHtml(id) {
    var title, count, body;
    if (id === 'admin-apps') {
      var al = apps();
      title = 'Applicants'; count = al.length + ' total';
      body = al.length ? al.map(function (a) {
        var j = jobById(a.jobId); if (!j) return '';
        var st = statusInfo(a.status);
        return '<div class="pop-item"><div class="badge" style="background:#2d5ca6" aria-hidden="true">' + esc(initials(a.userName)) + '</div>' +
          '<div class="pop-body"><strong>' + esc(a.userName) + '</strong><span class="pop-sub">' + esc(plain(j.title)) + (a.hours ? ' &middot; ' + esc(a.hours) + ' hrs' : '') + ' &middot; Applied ' + esc(fmtDateTime(a.date)) + '</span>' +
          '<span class="status ' + st.cls + '">' + esc(st.label) + '</span>' +
          '<span class="pop-btns"><button class="btn-ghost" type="button" data-pop-status="Accepted" data-email="' + esc(a.userEmail) + '" data-jobid="' + esc(a.jobId) + '">Accept</button>' +
          '<button class="btn-ghost" type="button" data-pop-status="Declined" data-email="' + esc(a.userEmail) + '" data-jobid="' + esc(a.jobId) + '" style="color:var(--danger)">Decline</button></span></div></div>';
      }).join('') : '<div class="pop-empty">No applicants yet.</div>';
    } else if (id === 'applications') {
      var list = store.get('ojt_apps_' + state.user.email, []).filter(function (a) { return jobById(a.jobId); });
      title = 'Applications'; count = list.length + ' total';
      body = list.length ? list.map(function (a) {
        var j = jobById(a.jobId), st = statusInfo(a.status), armed = state.armed === a.jobId;
        return '<div class="pop-item"><div class="badge" style="background:' + (j.color || '#1b5fb3') + '" aria-hidden="true">' + esc(j.ini) + '</div>' +
          '<div class="pop-body"><strong>' + esc(plain(j.title)) + '</strong><span class="pop-sub">' + esc(j.co) + ' &middot; ' + esc(fmtDate(a.date)) + '</span>' +
          '<span class="status ' + st.cls + '">' + esc(st.label) + '</span></div>' +
          '<button class="withdraw" type="button" data-pop-withdraw="' + esc(a.jobId) + '"' + (armed ? ' data-armed="1"' : '') + '>' + (armed ? 'Confirm' : 'Withdraw') + '</button></div>';
      }).join('') : '<div class="pop-empty">No applications yet. Pick a role on Home and apply.</div>';
    } else {
      var nl = notifs(), fresh = state.newIds || [];
      title = 'Notifications'; count = fresh.length ? fresh.length + ' new' : '';
      body = nl.length ? nl.map(function (nt) {
        return '<div class="pop-item pop-notif' + (fresh.indexOf(nt.id) !== -1 ? ' new' : '') + '"><span class="dot" aria-hidden="true"></span>' +
          '<div class="pop-body"><span>' + esc(nt.text) + '</span><span class="pop-sub">' + esc(fmtDate(nt.time)) + '</span></div></div>';
      }).join('') : '<div class="pop-empty">Nothing new. Updates about your applications show up here.</div>';
    }
    return '<div class="pop" role="dialog" aria-label="' + title + '"><div class="pop-head"><h3>' + title + '</h3><span>' + count + '</span></div><div class="pop-list">' + body + '</div></div>';
  }
  function refreshNav() {
    var l = $('.pop-list'), top = l ? l.scrollTop : 0;
    renderNav();
    l = $('.pop-list');
    if (l) l.scrollTop = top;
  }

  function navHtml(view, desk) {
    if (isCompanyAdmin()) {
      return ADMIN_NAV.map(function (it) {
        if (it.id === 'admin-apps') {
          var open = state.pop === it.id;
          var pend = apps().filter(function (a) { return !a.status || a.status === 'Reviewing' || a.status === 'Submitted'; }).length;
          var pb = pend ? '<span class="count" aria-label="' + pend + ' pending">' + pend + '</span>' : '';
          return '<div class="pop-wrap"><button class="nav-item" type="button" data-pop="' + it.id + '" aria-haspopup="true" aria-expanded="' + open + '"><span>' + it.label + '</span>' + pb + '</button>' + (open ? popHtml(it.id) : '') + '</div>';
        }
        if (it.id === 'notifications') {
          var an = unreadCount();
          return '<a class="nav-item" href="#notifications"' + (view === 'notifications' ? ' aria-current="page"' : '') + '>' + ic(it.icon, desk ? 18 : 22) + '<span>' + it.label + '</span>' + (an ? '<span class="count" aria-label="' + an + ' unread">' + an + '</span>' : '') + '</a>';
        }
        return '<a class="nav-item" href="#' + it.id + '"' + (it.id === view ? ' aria-current="page"' : '') + '>' + ic(it.icon, desk ? 18 : 22) + '<span>' + it.label + '</span></a>';
      }).join('');
    }
    var n = unreadCount();
    return NAV.map(function (it) {
      if (it.id === 'applications' || it.id === 'notifications') {
        var open = state.pop === it.id;
        var nb = it.id === 'notifications' && n ? '<span class="count" aria-label="' + n + ' unread">' + n + '</span>' : '';
        return '<div class="pop-wrap"><button class="nav-item" type="button" data-pop="' + it.id + '" aria-haspopup="true" aria-expanded="' + open + '"><span>' + it.label + '</span>' + nb + '</button>' + (open ? popHtml(it.id) : '') + '</div>';
      }
      var badge = it.id === 'notifications' && n ? '<span class="count" aria-label="' + n + ' unread">' + n + '</span>' : '';
      return '<a class="nav-item" href="#' + it.id + '"' + (it.id === view ? ' aria-current="page"' : '') + '>' + ic(it.icon, desk ? 18 : 22) + '<span>' + it.label + '</span>' + badge + '</a>';
    }).join('');
  }
  window.logoutAdmin = logout;

  function renderNav() {
    var v = currentView();
    var d = $('#desk-nav'), b = $('#bottom-nav-inner');
    if (d) d.innerHTML = navHtml(v, true);
    if (b) b.innerHTML = navHtml(v, false);
  }

  // Company avatar: the uploaded logo if there is one, otherwise initials
  function companyAvatarHtml(coEmail) {
    var cp = getCompanyProfile(coEmail);
    return cp.logo ? '<img src="' + cp.logo + '" alt="">' : esc(cp.ini);
  }

  function accountHtml() {
    var u = state.user, admin = isCompanyAdmin();
    var cpa = admin ? getCompanyProfile(u.email) : null;
    var name = admin ? cpa.name : u.name;
    var sub = admin ? 'Company account' : (u.course || u.school || 'Student');
    var av = admin ? companyAvatarHtml(u.email) : (u.avatar ? '<img src="' + esc(u.avatar) + '" alt="">' : esc(initials(name)));
    var inner = '<span class="avatar-sm" aria-hidden="true">' + av + '</span><span class="acct-text"><strong>' + esc(name) + '</strong><small>' + esc(sub) + '</small></span>';
    var chip = admin ? '<div class="acct-chip">' + inner + '</div>' : '<a class="acct-chip" href="#profile" aria-label="My profile">' + inner + '</a>';
    return '<div class="acct">' + chip + '<button class="logout-btn" id="top-logout" type="button">Log out</button></div>';
  }

  function renderShell() {
    if (!state.user) return renderAuth();
    if (state.user.isSiteAdmin) return renderAdminPanel();
    var v = currentView();
    state.pop = null;
    document.body.dataset.view = v;
    var html = '<div class="announce">FindOJT &middot; Find your on-the-job training in Olongapo</div>' +
      '<header class="top"><div class="inner"><div class="top-row">' + accountHtml() +
      '<a class="brand" href="#' + (isCompanyAdmin() ? 'admin-dash' : 'home') + '">' + LOGO + '<span>FindOJT</span></a>' +
      '<nav class="desk-nav" id="desk-nav" aria-label="Main"></nav></div></div></header>' +
      '<section class="hero"><div class="inner">' + (v === 'home' ? '<span class="eyebrow"><i></i>Hi, ' + esc(String(state.user.name || '').split(' ')[0]) + '! Find your next training spot</span>' : '') + '<h1 class="page-title">' + TITLES[v].replace('<br>', ' ') + '</h1><p class="hero-sub">' + SUBS[v] + '</p>';
    if (v === 'home' && !isCompanyAdmin()) {
      html += '<label class="search" for="q">' + ic('search', 20) + '<input id="q" type="search" placeholder="Search job, company or place..." value="' + esc(state.q) + '" autocomplete="off"></label>';
    }
    html += '</div></section><main class="inner" id="main"></main>';
    $('#app').innerHTML = html;
    var lo = $('#top-logout');
    if (lo) lo.onclick = logout;
    $('#app').classList.toggle('intro', !!state.intro);
    state.intro = false;
    renderNav();
    var main = $('#main');
    
    if (isCompanyAdmin()) {
      if (v === 'admin-dash') renderAdminDashboard(main);
      else if (v === 'admin-profile') renderAdminProfile(main);
      else if (v === 'notifications') renderNotifications(main);
      else renderAdminApplications(main);
    } else {
      if (v === 'home') renderHome(main);
      else if (v === 'applications') renderApplications(main);
      else if (v === 'notifications') renderNotifications(main);
      else renderProfile(main);
    }
    window.scrollTo(0, 0);
  }

  /* ---------- Admin panel: proof viewer ---------- */
  function openProof(src, label) {
    var m = document.createElement('div');
    m.className = 'ap-modal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-label', 'Proof of registration');
    m.innerHTML = '<span class="ap-modal-cap">' + esc(label) + ' - proof of registration</span><img src="' + src + '" alt="Proof of registration">';
    function close() { dismiss(m); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    m.onclick = close;
    document.addEventListener('keydown', onKey);
    document.body.appendChild(m);
  }

  /* ---------- Admin panel: company verification (hidden, staff only) ---------- */
  function renderAdminPanel() {
    document.body.dataset.view = 'panel';
    var u = state.user;
    var all = users();
    var rows = Object.keys(all).map(function (e) { return all[e]; }).filter(function (x) { return x.isCompanyAdmin && x.verification; });
    var order = { pending: 0, rejected: 1, verified: 2 };
    rows.sort(function (a, b) {
      return (order[a.verification] - order[b.verification]) || String(a.submittedAt || '').localeCompare(String(b.submittedAt || ''));
    });
    var counts = { pending: 0, verified: 0, rejected: 0 };
    rows.forEach(function (x) { counts[x.verification]++; });
    var f = state.apFilter || 'pending';
    var shown = f === 'all' ? rows : rows.filter(function (x) { return x.verification === f; });
    var STATUS = { pending: ['Pending', 'pending'], verified: ['Verified', 'ok'], rejected: ['Rejected', 'rej'] };

    var actions = function (x) {
      if (x.verification === 'pending') {
        return '<button class="approve" type="button" data-verify="verified">Approve</button><button class="danger" type="button" data-verify="rejected">Reject</button>';
      }
      if (x.verification === 'verified') return '<button class="danger" type="button" data-verify="rejected">Revoke</button>';
      return '<button class="approve" type="button" data-verify="verified">Approve</button>';
    };
    var rowHtml = function (x) {
      var st = STATUS[x.verification];
      return '<tr data-email="' + esc(x.email) + '"><td><strong>' + esc(x.companyName || x.name) + '</strong><small>' + esc(x.email) + '</small></td>' +
        '<td>' + esc(x.regType || '-') + '<small>No. ' + esc(x.regNo || '-') + '</small></td>' +
        '<td>' + (x.proof ? '<button type="button" class="ap-proof" data-proof="1" aria-label="View proof for ' + esc(x.companyName || x.name) + '"><img src="' + x.proof + '" alt=""></button>' : '<span class="ap-none">Not uploaded</span>') + '</td>' +
        '<td>' + (x.submittedAt ? esc(fmtDateTime(x.submittedAt)) : '-') + '</td>' +
        '<td><span class="vstatus ' + st[1] + '">' + st[0] + '</span></td>' +
        '<td class="r"><div class="ap-acts">' + actions(x) + '</div></td></tr>';
    };
    var tabs = [['pending', 'Pending'], ['verified', 'Verified'], ['rejected', 'Rejected'], ['all', 'All']].map(function (t) {
      var n = t[0] === 'all' ? rows.length : counts[t[0]];
      return '<button type="button" class="ap-tab" data-filter="' + t[0] + '" aria-pressed="' + (f === t[0]) + '">' + t[1] + '<span>' + n + '</span></button>';
    }).join('');

    $('#app').innerHTML =
      '<header class="ap-bar"><div class="ap-brand">' + LOGO + '<span>FindOJT</span><em>Admin Panel</em></div>' +
        '<div class="ap-user"><span>' + esc(u.name) + '</span><button class="logout-btn" id="top-logout" type="button">Log out</button></div></header>' +
      '<main class="ap-shell">' +
        '<h1 class="ap-title">Company verification</h1>' +
        '<p class="ap-sub">Approve or reject company registrations. Approved companies can post OJT openings.</p>' +
        '<div class="ap-stats">' +
          '<div class="ap-stat"><span>Pending</span><strong>' + counts.pending + '</strong></div>' +
          '<div class="ap-stat"><span>Verified</span><strong>' + counts.verified + '</strong></div>' +
          '<div class="ap-stat"><span>Rejected</span><strong>' + counts.rejected + '</strong></div>' +
        '</div>' +
        '<div class="ap-filter" role="group" aria-label="Filter companies">' + tabs + '</div>' +
        '<div class="ap-table-wrap"><table class="ap-table"><thead><tr>' +
          '<th>Company</th><th>Registration</th><th>Proof</th><th>Submitted</th><th>Status</th><th class="r">Actions</th>' +
        '</tr></thead><tbody id="ap-body">' +
          (shown.length ? shown.map(rowHtml).join('') : '<tr><td colspan="6" class="ap-empty">No companies in this list.</td></tr>') +
        '</tbody></table></div>' +
      '<h2 class="ap-title" style="font-size:22px;margin-top:32px">Activity log</h2><p class="ap-sub">Latest actions in the system.</p>' +
      '<div class="ap-table-wrap"><table class="ap-table"><thead><tr><th>When</th><th>Who</th><th>Action</th><th>Details</th></tr></thead><tbody>' + auditRowsHtml() + '</tbody></table></div>' +
      '</main>';

    $('#top-logout').onclick = logout;
    $('#app').querySelectorAll('[data-filter]').forEach(function (b) {
      b.onclick = function () { state.apFilter = b.dataset.filter; renderAdminPanel(); };
    });
    $('#ap-body').onclick = function (e) {
      var pb = e.target.closest('[data-proof]');
      if (pb) {
        var pe = pb.closest('[data-email]').dataset.email;
        var pu = users()[pe];
        if (pu && pu.proof) openProof(pu.proof, pu.companyName || pu.name);
        return;
      }
      var b = e.target.closest('[data-verify]');
      if (!b) return;
      var em = b.closest('[data-email]').dataset.email;
      var next = b.dataset.verify;
      var all2 = users();
      if (!all2[em]) return;
      all2[em].verification = next;
      audit(state.user.email, 'Set company to ' + next, em);
      store.set('ojt_users', all2);
      addNotif(em, next === 'verified'
        ? 'Your company account has been verified. You can now post OJT openings.'
        : 'Your company registration was not approved. Please contact FindOJT for details.');
      toast(next === 'verified' ? 'Company approved' : 'Company marked as rejected');
      renderAdminPanel();
    };
  }

  function renderPendingNotice(main) {
    var u = users()[state.user.email] || state.user;
    var rejected = u.verification === 'rejected';
    main.innerHTML = '<div class="panel vnotice"><h3>' + (rejected ? 'Registration not approved' : 'Waiting for verification') + '</h3>' +
      '<p class="sub">' + (rejected
        ? 'FindOJT could not verify your company registration. Please contact FindOJT for details.'
        : 'Thanks for registering. FindOJT is reviewing your registration. You can post OJT openings once your company is approved.') + '</p>' +
      '<p class="sub">Registration: ' + esc(u.regType || '-') + ' &middot; No. ' + esc(u.regNo || '-') + '</p></div>';
  }

  /* ---------- Company Admin Dashboard ---------- */
  function renderAdminDashboard(main) {
    if (!isVerifiedCo(state.user.email)) return renderPendingNotice(main);
    var managedJobs = getManagedJobs();
    var allApps = apps();
    var acceptedCount = allApps.filter(function(a) { return a.status === 'Accepted'; }).length;
    var coName = state.user.companyName || state.user.name || 'Company Owner';
    var coInit = esc(initials(coName));

    // Edit mode: the same form is pre-filled with the opening being edited
    var editing = null;
    if (state.editJobId) {
      editing = managedJobs.filter(function (j) { return j.id === state.editJobId; })[0] || null;
      if (!editing) state.editJobId = null;
    }
    function ev(k, d) { return editing && editing[k] !== undefined && editing[k] !== null && editing[k] !== '' ? editing[k] : d; }
    function sel(val, cur) { return String(val) === String(cur) ? ' selected' : ''; }
    var FALLBACK_ABOUT = 'No detailed description provided.';
    var edAbout = ev('about', '') === FALLBACK_ABOUT ? '' : ev('about', '');
    var edDocs = editing ? (editing.docs || []) : ['Resume', 'Student Profile'];
    var reqCount = Math.min(Math.max(edDocs.length, 1), 5);
    var hMinVal = editing ? editing.hrsMin : 200;
    var hMaxVal = editing ? editing.hrsMax : 400;

    var canPost = !!editing || managedJobs.length === 0;

    main.innerHTML = '<div class="dash">' +
      '<div class="dash-stats">' +
        '<div class="stat"><span>Active listings</span><strong>' + managedJobs.length + '</strong></div>' +
        '<div class="stat"><span>Applicants</span><strong>' + allApps.length + '</strong></div>' +
        '<div class="stat"><span>Accepted interns</span><strong>' + acceptedCount + '</strong></div>' +
      '</div>' +
      '<div class="dash-grid">' +
      '<form class="panel dash-form" id="post-job-form" novalidate>' +
        '<section class="fsec"><div class="fsec-head">' +
          (editing
            ? '<h3>Edit OJT opening</h3><p>Changes update this listing for students right away.</p>'
            : '<h3>Post new OJT opening</h3><p>Students see this on the Opportunities page.</p>') +
        '</div>' +
          '<div class="field"><label for="job-title">Job title / OJT position</label><input id="job-title" placeholder="e.g. Junior Web Developer" required value="' + esc(editing ? plain(editing.title) : '') + '"></div>' +
          '<div class="form-grid g3">' +
            '<div class="field"><label for="job-cat">Category</label><select id="job-cat">' +
              '<option value="it"' + sel('it', ev('cat', 'it')) + '>IT & Tech</option>' +
              '<option value="hotel"' + sel('hotel', ev('cat', 'it')) + '>Hotel & Tourism</option>' +
              '<option value="admin"' + sel('admin', ev('cat', 'it')) + '>Admin & Business</option>' +
            '</select></div>' +
            '<div class="field"><label for="job-mode">Work setup</label><select id="job-mode">' +
              '<option value="Onsite"' + sel('Onsite', ev('mode', 'Onsite')) + '>Onsite</option>' +
              '<option value="Online"' + sel('Online', ev('mode', 'Onsite')) + '>Online</option>' +
              '<option value="Hybrid"' + sel('Hybrid', ev('mode', 'Onsite')) + '>Hybrid</option>' +
            '</select></div>' +
            '<div class="field"><label for="job-loc">Location</label><input id="job-loc" placeholder="e.g. SBMA, Olongapo City" value="' + esc(ev('loc', '')) + '"></div>' +
          '</div>' +
        '</section>' +
        '<section class="fsec"><div class="fsec-head"><h3>Hours</h3><p>Students pick how many hours to render within this range (' + HRS_MIN + '\u2013' + HRS_MAX + ' allowed).</p></div>' +
          '<div class="form-grid">' +
            '<div class="field"><label for="job-hmin">Minimum hours</label><input id="job-hmin" type="number" inputmode="numeric" min="' + HRS_MIN + '" max="' + HRS_MAX + '" placeholder="e.g. 200" value="' + hMinVal + '"></div>' +
            '<div class="field"><label for="job-hmax">Maximum hours</label><input id="job-hmax" type="number" inputmode="numeric" min="' + HRS_MIN + '" max="' + HRS_MAX + '" placeholder="e.g. 400" value="' + hMaxVal + '"></div>' +
          '</div>' +
        '</section>' +
        '<section class="fsec"><div class="fsec-head"><h3>Description</h3></div>' +
          '<div class="form-grid">' +
            '<div class="field"><label for="job-coabout">About the company</label><textarea id="job-coabout" placeholder="What does your company do?">' + esc(ev('coAbout', '')) + '</textarea></div>' +
            '<div class="field"><label for="job-about">Role description</label><textarea id="job-about" placeholder="Describe the OJT role and what the intern will do...">' + esc(edAbout) + '</textarea></div>' +
          '</div>' +
        '</section>' +
        '<section class="fsec"><div class="fsec-head"><h3>Requirements</h3><p>Documents students must submit when they apply.</p></div>' +
          '<div class="form-grid"><div class="field"><label for="job-reqcount">How many requirements</label><select id="job-reqcount">' +
            [1, 2, 3, 4, 5].map(function (n) { return '<option value="' + n + '"' + sel(n, reqCount) + '>' + n + ' requirement' + (n > 1 ? 's' : '') + '</option>'; }).join('') +
          '</select></div></div>' +
          '<div id="req-names" class="req-grid"></div><datalist id="req-suggest"><option value="Resume"><option value="Student Profile"><option value="Cover Letter"><option value="Certificate of Registration"><option value="Endorsement Letter"><option value="Certificate of Good Moral"></datalist>' +
        '</section>' +
        '<div class="dash-foot"><p>' + (editing ? 'Changes apply to this listing only.' : 'You can view and review applicants after publishing.') + '</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
            (editing ? '<button class="btn-ghost" type="button" id="job-cancel">Cancel</button>' : '') +
            '<button class="btn-main" type="submit">' + (editing ? 'Save changes' : 'Publish OJT opening') + '</button>' +
          '</div>' +
        '</div>' +
      '</form>' +
      '<aside class="dash-side">' +
        '<div class="panel"><div class="co-card"><span class="avatar-sm" aria-hidden="true">' + companyAvatarHtml(state.user.email) + '</span><div><strong>' + esc(coName) + '</strong><small>Company account</small></div></div>' +
          '<a class="btn-ghost" href="#admin-profile">Edit company profile</a></div>' +
        '<div class="panel"><div class="side-head"><h3>Your posted openings</h3></div>' +
          (managedJobs.length ? '<div class="opening-list">' + managedJobs.map(function (j) {
            var n = allApps.filter(function (a) { return a.jobId === j.id; }).length;
            var isClosed = !!j.closed;
            var isEditing = state.editJobId === j.id;
            return '<article class="op-card' + (isEditing ? ' is-editing' : '') + '">' +
              '<div class="op-top"><h4>' + esc(plain(j.title)) + '</h4>' +
                '<span class="op-status' + (isClosed ? ' closed' : '') + '">' + (isClosed ? 'Closed' : 'Open') + '</span></div>' +
              '<p class="op-meta">' + esc(fmtHrs(j)) + ' hrs &middot; ' + esc(j.mode) + ' &middot; ' + esc(j.loc) + '</p>' +
              (j.posted ? '<p class="op-meta">' + esc(postedLabel(j)) + '</p>' : '') +
              '<div class="op-foot">' +
                '<button class="op-apps" type="button" data-opening="' + j.id + '">' + (n ? n + ' applicant' + (n === 1 ? '' : 's') + ' &rarr;' : 'No applicants yet') + '</button>' +
                '<div class="op-acts">' +
                  '<button type="button" data-edit-job="' + j.id + '">Edit</button>' +
                  '<button type="button" data-toggle-close="' + j.id + '">' + (isClosed ? 'Reopen' : 'Close') + '</button>' +
                  '<button type="button" class="del" data-delete-job="' + j.id + '">Delete</button>' +
                '</div>' +
              '</div></article>';
          }).join('') + '</div>' : '<p class="sub">No openings posted yet.</p>') +
          '<a class="btn-main" href="#admin-apps">View applicants list</a>' +
        '</div>' +
      '</aside>' +
      '</div>' +
    '</div>';

    function bindDashActions() {
      main.querySelectorAll('[data-opening]').forEach(function (b) {
        b.onclick = function () { openApplicants(b.dataset.opening, main, b); };
      });

      // Edit: load the opening into the form above and scroll to it
      main.querySelectorAll('[data-edit-job]').forEach(function (b) {
        b.onclick = function () {
          state.editJobId = b.dataset.editJob;
          renderAdminDashboard(main);
          var f = main.querySelector('#post-job-form');
          if (f && f.scrollIntoView) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
      });
      var cancelBtn = main.querySelector('#job-cancel');
      if (cancelBtn) cancelBtn.onclick = function () { state.editJobId = null; renderAdminDashboard(main); };

      // Toggle Close/Reopen Listing
      main.querySelectorAll('[data-toggle-close]').forEach(function (b) {
        b.onclick = function () {
          var id = b.dataset.toggleClose;
          var cur = jobById(id);
          setJobFields(id, { closed: !(cur && cur.closed) });
          toast('Listing status updated');
          renderAdminDashboard(main);
        };
      });

      // Delete OJT Listing
      main.querySelectorAll('[data-delete-job]').forEach(function (b) {
        b.onclick = function () {
          if (b.dataset.armed !== '1') {
            b.dataset.armed = '1';
            b.textContent = 'Confirm Delete?';
            setTimeout(function () { if (document.contains(b)) { b.dataset.armed = ''; b.textContent = 'Delete'; } }, 3500);
            return;
          }
          var id = b.dataset.deleteJob;
          var deletedIds = getDeletedJobIds();
          deletedIds.push(id);
          store.set('ojt_deleted_job_ids', deletedIds);

          // Remove from custom jobs if present
          var customJobs = store.get('ojt_custom_jobs', []).filter(function (j) { return j.id !== id; });
          store.set('ojt_custom_jobs', customJobs);

          if (state.editJobId === id) state.editJobId = null;
          toast('Listing deleted');
          renderAdminDashboard(main);
        };
      });

    }
    bindDashActions();

    if (!canPost) {
      var j0 = managedJobs[0];
      var n0 = allApps.filter(function (a) { return a.jobId === j0.id; }).length;
      var closed0 = !!j0.closed;
      var cpx = getCompanyProfile(state.user.email);
      var catObj = (CATS.filter(function (c) { return c.id === j0.cat; })[0] || {});
      var catName = catObj.label ? plain(catObj.label) : '';
      var docsList = (j0.docs || []).map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('');
      var focusHtml = '<div class="fv">' +
        '<article class="fv-card">' +
          '<div class="fv-cover' + (cpx.cover ? ' has-img' : '') + '"' + (cpx.cover ? ' style="background-image:url(' + cpx.cover + ')"' : '') + '>' +
            '<span class="fv-init" aria-hidden="true">' + (cpx.logo ? '<img src="' + cpx.logo + '" alt="">' : esc(cpx.ini)) + '</span>' +
            '<span class="fv-status' + (closed0 ? ' closed' : '') + '">' + (closed0 ? 'Closed' : 'Open') + '</span>' +
          '</div>' +
          '<div class="fv-body">' +
            '<p class="fv-kicker">Your OJT opening</p>' +
            '<h2 class="fv-title">' + esc(plain(j0.title)) + '</h2>' +
            '<p class="fv-co">' + esc(cpx.name) + (catName ? ' &middot; ' + esc(catName) : '') + '</p>' +
            '<div class="fv-facts">' +
              '<div class="fv-fact"><span>Hours</span><strong>' + esc(fmtHrs(j0)) + ' hrs</strong></div>' +
              '<div class="fv-fact"><span>Work setup</span><strong>' + esc(j0.mode) + '</strong></div>' +
              '<div class="fv-fact"><span>Location</span><strong>' + esc(j0.loc) + '</strong></div>' +
              '<div class="fv-fact"><span>Posted</span><strong>' + esc(j0.posted ? fmtDate(j0.posted) : '-') + '</strong></div>' +
            '</div>' +
            '<section class="fv-sec"><h3>About the role</h3><p>' + esc(j0.about) + '</p></section>' +
            '<section class="fv-sec"><h3>About the company</h3><p>' + esc(j0.coAbout || 'Not provided') + '</p></section>' +
            '<section class="fv-sec"><h3>Requirements</h3><ul class="fv-reqs">' + docsList + '</ul></section>' +
          '</div>' +
          '<footer class="fv-foot">' +
            '<button class="fv-primary" type="button" data-opening="' + j0.id + '">View applicants' +
              '<span class="fv-count">' + n0 + '</span></button>' +
            '<div class="fv-acts">' +
              '<button type="button" data-edit-job="' + j0.id + '">Edit</button>' +
              '<button type="button" data-toggle-close="' + j0.id + '">' + (closed0 ? 'Reopen' : 'Close listing') + '</button>' +
              '<button type="button" class="fv-danger" data-delete-job="' + j0.id + '">Delete</button>' +
            '</div>' +
          '</footer>' +
        '</article>' +
        '<aside class="fv-side">' +
          '<div class="fv-panel"><div class="co-card"><span class="avatar-sm" aria-hidden="true">' + (cpx.logo ? '<img src="' + cpx.logo + '" alt="">' : esc(cpx.ini)) + '</span><div><strong>' + esc(cpx.name) + '</strong><small>Company account</small></div></div>' +
          '<a class="btn-ghost" href="#admin-profile">Edit company profile</a></div>' +
        '</aside>' +
      '</div>';
      var gridEl = main.querySelector('.dash-grid');
      if (gridEl) gridEl.outerHTML = focusHtml;
      bindDashActions();
      return;
    }

    var reqDefaults = edDocs;
    function drawReqInputs() {
      var box = $('#req-names');
      var old = Array.prototype.map.call(box.querySelectorAll('input'), function (i) { return i.value; });
      var n = parseInt($('#job-reqcount').value, 10) || 1;
      var html = '';
      for (var i = 0; i < n; i++) {
        var v = old[i] !== undefined ? old[i] : (reqDefaults[i] || '');
        html += '<div class="field"><label for="req-name-' + i + '">Requirement ' + (i + 1) + ' name</label><input id="req-name-' + i + '" list="req-suggest" maxlength="40" placeholder="e.g. Resume, Student Profile, or your own" value="' + esc(v) + '"></div>';
      }
      box.innerHTML = html;
    }
    $('#job-reqcount').onchange = drawReqInputs;
    drawReqInputs();

    $('#post-job-form').onsubmit = function(e) {
      e.preventDefault();
      if (!editing && managedJobs.length) { toast('You can only post one OJT opening'); return; }
      var title = $('#job-title').value.trim();
      var cat = $('#job-cat').value;
      var hMin = parseInt($('#job-hmin').value, 10), hMax = parseInt($('#job-hmax').value, 10);
      var mode = $('#job-mode').value;
      var loc = $('#job-loc').value.trim() || (mode === 'Online' ? 'Online' : 'Olongapo City');
      var about = $('#job-about').value.trim() || FALLBACK_ABOUT;
      var coAbout = $('#job-coabout').value.trim();
      var docs = Array.prototype.map.call(document.querySelectorAll('#req-names input'), function (i) { return i.value.trim(); });
      if (docs.some(function (d) { return !d; })) { toast('Please name every requirement'); return; }

      if (!title) { toast('Please enter a Job Title'); return; }
      if (isNaN(hMin) || isNaN(hMax)) { toast('Enter the minimum and maximum hours'); return; }
      if (hMin < HRS_MIN || hMax > HRS_MAX) { toast('Hours must be between ' + HRS_MIN + ' and ' + HRS_MAX); return; }
      if (hMin > hMax) { toast('Minimum hours cannot be more than maximum'); return; }

      if (editing) {
        setJobFields(editing.id, {
          title: title, cat: cat, loc: loc, mode: mode,
          hrsMin: hMin, hrsMax: hMax,
          about: about, coAbout: coAbout, docs: docs
        });
        state.editJobId = null;
        toast('OJT opening updated');
        renderAdminDashboard(main);
        return;
      }

      var customJobs = store.get('ojt_custom_jobs', []);
      var newJob = {
        id: 'cj_' + Date.now(),
        posted: new Date().toISOString(),
        cat: cat,
        title: title,
        co: coName,
        coEmail: state.user.email,
        ini: initials(coName),
        color: '#1b5fb3',
        loc: loc,
        hrsMin: hMin,
        hrsMax: hMax,
        mode: mode,
        about: about,
        coAbout: coAbout,
        docs: docs,
        closed: false
      };

      customJobs.unshift(newJob);
      store.set('ojt_custom_jobs', customJobs);
      toast('New OJT Opening published!');
      renderAdminDashboard(main);
    };
  }

  // Remembers which applicant rows are expanded, so they stay open after a status change
  var openApps = {};
  function trackOpenRows(root) {
    root.querySelectorAll('details.ap-row').forEach(function (d) {
      d.addEventListener('toggle', function () { openApps[d.dataset.key] = d.open; });
    });
  }

  // One applicant as a compact row; click to expand the details
  function applicantRow(a, showJob) {
    var u = users()[a.userEmail] || {};
    var st = statusInfo(a.status);
    var key = a.jobId + '|' + a.userEmail;
    var j = jobById(a.jobId);
    var av = u.avatar ? '<img src="' + u.avatar + '" alt="">' : esc(initials(a.userName));
    var fileCount = a.reqFiles && a.reqFiles.length ? a.reqFiles.length : (a.resumeName ? 1 : 0);
    var line = (showJob && j ? plain(j.title) + ' \u00b7 ' : '') + (u.course || u.school || 'No course listed');
    var accepted = a.status === 'Accepted', declined = a.status === 'Declined';
    var attrs = ' data-email="' + esc(a.userEmail) + '" data-jobid="' + esc(a.jobId) + '"';
    return '<details class="ap-row" data-key="' + esc(key) + '"' + (openApps[key] ? ' open' : '') + '>' +
      '<summary><span class="ap-mini" aria-hidden="true">' + av + '</span>' +
        '<span class="ap-sum"><strong>' + esc(a.userName) + '</strong><small>' + esc(line) + '</small></span>' +
        '<span class="ap-files">' + fileCount + ' file' + (fileCount === 1 ? '' : 's') + '</span>' +
        '<span class="status ' + st.cls + '">' + esc(st.label) + '</span>' +
        '<span class="chev" aria-hidden="true">&#9662;</span></summary>' +
      '<div class="ap-body">' +
        '<div class="ap-facts">' +
          '<div><span>School</span><strong>' + esc(u.school || 'Not provided') + '</strong></div>' +
          '<div><span>Course</span><strong>' + esc(u.course || 'Not provided') + '</strong></div>' +
          '<div><span>Hours applying for</span><strong>' + esc(a.hours ? a.hours + ' hours' : 'Not provided') + '</strong></div>' +
          '<div><span>Applied on</span><strong>' + esc(fmtDateTime(a.date)) + '</strong></div>' +
        '</div>' +
        '<div class="ap-req"><h5>Requirements submitted</h5>' + docsLines(a) +
          '<p><strong>Message:</strong> ' + (a.note ? esc(a.note) : 'No message') + '</p></div>' +
        '<div class="ap-decide">' +
          (accepted ? chatBtn(a.jobId, a.userEmail, 'Message applicant') + dtrBtn(a.jobId, a.userEmail, 'OJT hours') : '') +
          '<button class="btn-ghost ap-acc" type="button" data-status="Accepted"' + attrs + (accepted ? ' disabled' : '') + '>' + (accepted ? 'Accepted' : 'Accept') + '</button>' +
          '<button class="btn-ghost ap-dec" type="button" data-status="Declined"' + attrs + (declined ? ' disabled' : '') + '>' + (declined ? 'Declined' : 'Decline') + '</button>' +
        '</div>' +
      '</div></details>';
  }

  // Company view: declined applicants are removed from the list (the student still sees their status)
  function applicantGroups(list, showJob) {
    return list.filter(function (a) { return a.status !== 'Declined'; })
      .map(function (a) { return applicantRow(a, showJob); }).join('');
  }

  function openApplicants(jobId, main, opener) {
    var j = jobById(jobId);
    if (!j) return;
    var wrap = document.createElement('div');
    wrap.className = 'overlay';
    document.body.appendChild(wrap);
    function close() {
      dismiss(wrap); document.removeEventListener('keydown', onKey);
      if (currentView() === 'admin-dash') renderAdminDashboard(main);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    wrap.onclick = function (e) { if (e.target === wrap) close(); };

    function draw() {
      var list = apps().filter(function (a) { return a.jobId === jobId; });
      var all = users();
      var body = list.length
        ? '<div class="ap-list">' + applicantGroups(list, false) + '</div>'
        : '<div class="empty"><strong>No applicants yet</strong>Students who apply to this opening will show up here.</div>';

      wrap.innerHTML = '<div class="dialog detail" role="dialog" aria-modal="true" aria-labelledby="dlg-title">' +
        '<div class="dlg-head"><div><h2 id="dlg-title">' + esc(plain(j.title)) + '</h2><p>' + list.filter(function (a) { return a.status !== 'Declined'; }).length + ' applicant' + (list.filter(function (a) { return a.status !== 'Declined'; }).length === 1 ? '' : 's') + '</p></div></div>' +
        '<div class="dlg-scroll">' + body + '</div>' +
        '<div class="dlg-foot"><div class="dialog-actions"><button class="btn-main" id="dlg-close" type="button">Close</button></div></div></div>';
      $('#dlg-close', wrap).onclick = close;
      trackOpenRows(wrap);
      wrap.querySelectorAll('[data-status]').forEach(function (b) {
        b.onclick = function () {
          var email = b.dataset.email, newStatus = b.dataset.status;
          var userApps = store.get('ojt_apps_' + email, []);
          userApps.forEach(function (app) { if (app.jobId === jobId) app.status = newStatus; });
          store.set('ojt_apps_' + email, userApps);
          addNotif(email, 'Your application for ' + plain(j.title) + ' at ' + j.co + ' has been updated to: ' + newStatus);
          audit(state.user.email, 'Changed applicant status to ' + newStatus, email + ' · ' + plain(j.title));
          draw();
          toast('Application status updated to ' + newStatus);
        };
      });
    }
    draw();
  }

  function renderAdminApplications(main) {
    var list = apps();
    if (!list.length) {
      main.innerHTML = '<div class="panel-wrap"><div class="empty"><strong>No applicants yet</strong>Students applying to your company will appear here.</div></div>';
      return;
    }
    main.innerHTML = '<div class="panel-wrap"><h3 style="margin-bottom:12px; font-family:var(--font-display);">Applicants Review</h3><div class="ap-list">' +
      applicantGroups(list, true) + '</div></div>';
    trackOpenRows(main);

    main.querySelectorAll('[data-status]').forEach(function (b) {
      b.onclick = function () {
        var newStatus = b.dataset.status;
        var email = b.dataset.email;
        var jobId = b.dataset.jobid;
        var userApps = store.get('ojt_apps_' + email, []);
        userApps.forEach(function (app) {
          if (app.jobId === jobId) {
            app.status = newStatus;
          }
        });
        store.set('ojt_apps_' + email, userApps);
        var j = jobById(jobId);
        addNotif(email, 'Your application for ' + plain(j.title) + ' at ' + j.co + ' has been updated to: ' + newStatus);
        audit(state.user.email, 'Changed applicant status to ' + newStatus, email + ' · ' + plain(j.title));
        renderAdminApplications(main);
        toast('Application status updated to ' + newStatus);
      };
    });
  }

  function savedKey() { return 'ojt_saved_' + state.user.email; }
  function savedIds() { return store.get(savedKey(), []); }

  function renderHome(main) {
    var open = getAllJobs().filter(function (j) { return isVerifiedCo(j.coEmail); });
    var companies = {};
    open.forEach(function (j) { if (!j.closed) companies[j.coEmail] = true; });
    var saved = savedIds();
    var chips = [{ id: 'all', label: 'All', icon: 'apps', n: open.length }].concat(CATS.map(function (c) {
      return { id: c.id, label: c.label, icon: c.icon, n: open.filter(function (j) { return j.cat === c.id; }).length };
    }), [{ id: 'saved', label: 'Saved', icon: 'heart', n: open.filter(function (j) { return saved.indexOf(j.id) !== -1; }).length }]);
    var cats = chips.map(function (c) {
      return '<button class="cat" type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + ic(c.icon, 28) + '<span>' + c.label + '</span><span class="n"' + (c.id === 'saved' ? ' id="saved-count"' : '') + '>' + c.n + '</span></button>';
    }).join('');
    var stats = [[open.filter(function (j) { return !j.closed; }).length, 'Open positions'], [Object.keys(companies).length, 'Companies'], [store.get('ojt_apps_' + state.user.email, []).length, 'My applications']];
    main.innerHTML = '<div class="home-stats">' + stats.map(function (x) { return '<div class="hs"><strong>' + x[0] + '</strong><span>' + x[1] + '</span></div>'; }).join('') + '</div>' +
      '<div class="cats" role="group" aria-label="Categories">' + cats + '</div>' +
      '<div class="match-bar"><button class="cat" type="button" id="match-toggle" aria-pressed="' + state.matchOn + '">' + ic('user', 16) + '<span>Best match for me</span></button><small id="match-hint"></small></div>' +
      '<div class="section-note" id="count-note"></div><div class="jobs" id="jobs"></div>' +
      '<p class="section-note">Tap a category to filter, or tap See more on a listing to read the full details before applying.</p>';
    renderJobs(true);
    var mt = $('#match-toggle');
    mt.onclick = function () {
      state.matchOn = !state.matchOn;
      mt.setAttribute('aria-pressed', String(state.matchOn));
      renderJobs(true);
    };
    var q = $('#q');
    var qt; if (q) q.oninput = function () { state.q = q.value; clearTimeout(qt); qt = setTimeout(function () { renderJobs(); }, 150); };
    main.querySelectorAll('.cat[data-cat]').forEach(function (b) {
      b.onclick = function () {
        state.cat = state.cat === b.dataset.cat ? 'all' : b.dataset.cat;
        main.querySelectorAll('.cat[data-cat]').forEach(function (x) { x.setAttribute('aria-pressed', String(state.cat === x.dataset.cat)); });
        renderJobs(true);
      };
    });
  }

  function renderJobs(animate) {
    var q = state.q.trim().toLowerCase();
    var applied = {}, declined = {}, accepted = {};
    store.get('ojt_apps_' + state.user.email, []).forEach(function (a) {
      if (a.status === 'Declined') declined[a.jobId] = true; else applied[a.jobId] = true;
      if (a.status === 'Accepted') accepted[a.jobId] = true;
    });
    var allJobsList = getAllJobs();
    var saved = savedIds();

    var list = allJobsList.filter(function (j) {
      if (!isVerifiedCo(j.coEmail)) return false;
      if (state.cat === 'saved') { if (saved.indexOf(j.id) === -1) return false; }
      else if (state.cat !== 'all' && j.cat !== state.cat) return false;
      if (!q) return true;
      return (plain(j.title) + ' ' + j.co + ' ' + j.loc).toLowerCase().indexOf(q) !== -1;
    });

    var mh = $('#match-hint');
    if (mh) mh.textContent = state.matchOn
      ? (hasProfileMatch() ? 'Sorted by how well each opening fits your course and skills' : 'Add your course and skills in Profile to get matches')
      : '';
    if (state.matchOn && hasProfileMatch()) {
      list = list.map(function (j, i) { return { j: j, s: matchScore(j), i: i }; })
        .sort(function (a, b) { return (b.s - a.s) || (a.i - b.i); })
        .map(function (x) { return x.j; });
    }
    var catLabel = state.cat === 'all' ? 'all categories' : state.cat === 'saved' ? 'your saved list' : plain(CATS.filter(function (c) { return c.id === state.cat; })[0].label);
    $('#count-note').innerHTML = '<span>' + list.length + ' opening' + (list.length === 1 ? '' : 's') + ' in ' + esc(catLabel) + '</span>';
    var box = $('#jobs');
    if (!list.length) {
      box.innerHTML = state.cat === 'saved' && !q
        ? '<div class="empty"><strong>No saved openings yet</strong>Tap the heart on a listing to keep it here.</div>'
        : '<div class="empty"><strong>No openings found</strong>Try another keyword or choose a different category.</div>';
      return;
    }
    box.className = 'jobs' + (animate ? ' enter' : '');
    box.innerHTML = list.map(function (j, idx) {
      var icon = (CATS.filter(function (c) { return c.id === j.cat; })[0] || {}).icon || 'monitor';
      var isClosed = !!j.closed;
      var btn = isClosed 
        ? '<button class="apply" disabled style="background:var(--bg-soft); color:var(--muted); border-color:var(--line);">Closed</button>' 
        : (applied[j.id]
          ? '<div class="apply-stack"><button class="apply' + (state.justApplied === j.id ? ' just' : '') + '" disabled>' + ic('check', 14) + (accepted[j.id] ? ' Accepted' : ' Applied') + '</button>' +
            (accepted[j.id] ? '<button class="chat-open" type="button" data-chat="' + esc(j.id) + '" data-student="' + esc(state.user.email) + '">Message company</button>' + dtrBtn(j.id, state.user.email, 'OJT hours') : '') + '</div>'
          : '<button class="see-more" type="button" data-job="' + j.id + '" aria-label="See more about ' + esc(plain(j.title)) + ' at ' + esc(j.co) + '">' + (declined[j.id] ? 'Apply again' : 'See more') + '</button>');
      var fav = saved.indexOf(j.id) !== -1;
      return '<article class="job" style="--i:' + idx + '"><button class="save" type="button" data-save="' + esc(j.id) + '" aria-pressed="' + fav + '" aria-label="Save ' + esc(plain(j.title)) + '">' + ic('heart', 20) + '</button>' + bannerHtml(j).replace(/<\/div>$/, '<b></b></div>') + '<div class="job-main"><h2 class="job-title">' + ic(icon, 18) + '<span>' + esc(j.co) + '</span></h2>' +
        '<p class="job-co">' + j.title + '</p><p class="job-loc">' + ic('pin', 16) + esc(j.loc) + '</p>' +
        '<p class="job-meta"><span class="chip">' + esc(fmtHrs(j)) + ' hrs</span><span class="chip">' + esc(j.mode) + '</span>' + (isClosed ? '<span class="chip closed">CLOSED</span>' : '') + (j.posted ? '<span class="chip">' + esc(postedLabel(j)) + '</span>' : '') + (j.docs && j.docs.length ? '<span class="chip">' + j.docs.length + ' requirement' + (j.docs.length === 1 ? '' : 's') + '</span>' : '') + (state.matchOn ? matchChip(j) : '') + '</p>' +
        '</div>' +
        badgeHtml(j) + btn + '</article>';
    }).join('');
    box.querySelectorAll('[data-job]').forEach(function (b) { b.onclick = function () { openJob(b.dataset.job, b); }; });
    box.querySelectorAll('[data-save]').forEach(function (b) {
      b.onclick = function () {
        var ids = savedIds(), id = b.dataset.save, at = ids.indexOf(id);
        if (at === -1) ids.push(id); else ids.splice(at, 1);
        store.set(savedKey(), ids);
        b.setAttribute('aria-pressed', String(at === -1));
        b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
        var n = $('#saved-count');
        if (n) n.textContent = getAllJobs().filter(function (j) { return isVerifiedCo(j.coEmail) && ids.indexOf(j.id) !== -1; }).length;
        toast(at === -1 ? 'Saved to your list' : 'Removed from saved');
        if (state.cat === 'saved') renderJobs(true);
      };
    });
    state.justApplied = null;
  }

  function listSection(title, arr) {
    if (!arr || !arr.length) return '';
    return '<section class="dsec"><h3>' + title + '</h3><ul>' + arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></section>';
  }

  function docsSection(j) {
    if (!j.docs || !j.docs.length) return '';
    return '<section class="dsec"><h3>Documents to submit (' + j.docs.length + ')</h3><ul>' + j.docs.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') +
      '</ul><p class="sub" style="margin-top:6px">You must upload all of these before you can submit your application.</p></section>';
  }

  function chatBtn(jobId, email, label) {
    return '<button class="chat-open" type="button" data-chat="' + esc(jobId) + '" data-student="' + esc(email) + '">' + esc(label) + '</button>';
  }

  function chatKey(jobId, email) { return 'ojt_chat_' + jobId + '|' + email; }

  // One chat per accepted application. Both the student and the company use the same thread.
  function openChat(jobId, studentEmail) {
    var j = jobById(jobId);
    if (!j) return;
    var iAmCompany = isCompanyAdmin();
    var role = iAmCompany ? 'company' : 'student';
    var app = store.get('ojt_apps_' + studentEmail, []).filter(function (a) { return a.jobId === jobId; })[0];
    if (!app || app.status !== 'Accepted') { toast('Messaging opens once the application is accepted'); return; }

    var stu = users()[studentEmail] || { name: 'Applicant' };
    var otherName = iAmCompany ? stu.name : getCompanyProfile(j.coEmail).name;
    var key = chatKey(jobId, studentEmail);
    var shown = -1;
    var otherEmail = iAmCompany ? studentEmail : j.coEmail;
    var senderName = iAmCompany ? getCompanyProfile(j.coEmail).name : stu.name;
    markChatRead(key);

    var wrap = document.createElement('div');
    wrap.className = 'chat-wrap';
    wrap.innerHTML = '<div class="chat-card" role="dialog" aria-label="Chat with ' + esc(otherName) + '">' +
      '<header class="chat-head"><span class="chat-av" aria-hidden="true">' + esc(initials(otherName)) + '</span>' +
        '<div class="chat-who"><strong>' + esc(otherName) + '</strong><small>' + esc(plain(j.title)) + '</small></div>' +
        '<button class="chat-x" type="button" aria-label="Close chat">&times;</button></header>' +
      '<div class="chat-body" id="chat-body"></div>' +
      '<form class="chat-form" id="chat-form"><textarea id="chat-input" rows="1" maxlength="500" placeholder="Type a message..." aria-label="Message"></textarea>' +
        '<button class="chat-send" type="submit">Send</button></form></div>';
    document.body.appendChild(wrap);

    var body = wrap.querySelector('#chat-body');
    var input = wrap.querySelector('#chat-input');

    function msgs() { return store.get(key, []); }
    function paint(scroll) {
      var list = msgs();
      shown = list.length;
      var html = '', lastDay = '';
      if (!list.length) {
        html = '<div class="chat-empty"><strong>No messages yet</strong>Say hello and ask about the schedule, the requirements, or where to report.</div>';
      }
      list.forEach(function (m) {
        var d = new Date(m.date);
        var day = d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });
        if (day !== lastDay) { html += '<div class="chat-day">' + esc(day) + '</div>'; lastDay = day; }
        html += '<div class="chat-row ' + (m.from === role ? 'me' : 'them') + '"><div class="chat-msg">' + esc(m.text) + '</div>' +
          '<span class="chat-time">' + esc(d.toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' })) + '</span></div>';
      });
      body.innerHTML = html;
      if (scroll) body.scrollTop = body.scrollHeight;
    }
    function send() {
      var t = input.value.trim();
      if (!t) return;
      var list = msgs();
      list.push({ from: role, text: t, date: new Date().toISOString() });
      store.set(key, list);
      var preview = t.length > 60 ? t.slice(0, 60) + '...' : t;
      notifyChat(otherEmail, 'New message from ' + senderName + ' about ' + plain(j.title) + ': "' + preview + '"', key);
      input.value = '';
      paint(true);
      input.focus();
    }
    function close() {
      clearInterval(timer);
      document.removeEventListener('keydown', onKey);
      dismiss(wrap);
    }
    function onKey(e) { if (e.key === 'Escape') close(); }

    var timer = setInterval(function () { if (msgs().length !== shown) paint(true); }, 2000);
    wrap.querySelector('.chat-x').onclick = close;
    wrap.onclick = function (e) { if (e.target === wrap) close(); };
    wrap.querySelector('#chat-form').onsubmit = function (e) { e.preventDefault(); send(); };
    input.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
    document.addEventListener('keydown', onKey);

    paint(true);
    input.focus();
  }

  function docsLines(a, cls) {
    var c = cls ? ' class="' + cls + '"' : '';
    if (a.reqFiles && a.reqFiles.length) {
      return a.reqFiles.map(function (r) {
        var pic = r.src ? '<img class="req-thumb" src="' + r.src + '" alt="' + esc(r.name) + '" data-reqimg="' + r.src + '" data-reqname="' + esc(r.name) + '">' : '';
        return '<div class="req-item"><p' + c + '><strong>' + esc(r.name) + ':</strong> ' + (r.url && /^https?:\/\//.test(r.url) ? '<a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + esc(r.file) + '</a>' : esc(r.file)) + '</p>' + pic + '</div>';
      }).join('');
    }
    return '<p' + c + '><strong>Resume:</strong> ' + (a.resumeName ? esc(a.resumeName) : 'No resume uploaded') + '</p>';
  }

  function openJob(jobId, opener) {
    var j = jobById(jobId);
    if (!j) return;
    var wrap = document.createElement('div');
    wrap.className = 'overlay';
    document.body.appendChild(wrap);
    var hasRead = false;
    var catLabel = plain((CATS.filter(function (c) { return c.id === j.cat; })[0] || { label: 'General' }).label);

    function close() { dismiss(wrap); document.removeEventListener('keydown', onKey); if (opener && document.contains(opener)) opener.focus(); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    wrap.onclick = function (e) { if (e.target === wrap) close(); };

    function head() {
      return '<div class="dlg-head">' + badgeHtml(j) +
        '<div><h2 id="dlg-title">' + j.title + '</h2><p>' + esc(j.co) + '</p></div></div>';
    }

    function showDetails() {
      var body =
        '<div class="facts">' +
          '<div class="fact"><span>Location</span><strong>' + esc(j.loc) + '</strong></div>' +
          '<div class="fact"><span>Hours needed</span><strong>' + esc(fmtHrs(j)) + ' hours</strong></div>' +
          '<div class="fact"><span>Work setup</span><strong>' + esc(j.mode) + '</strong></div>' +
          '<div class="fact"><span>Category</span><strong>' + esc(catLabel) + '</strong></div>' +
          (j.posted ? '<div class="fact"><span>Date posted</span><strong>' + esc(fmtDateTime(j.posted)) + '</strong></div>' : '') +
        '</div>' +
        '<section class="dsec"><h3>About the company</h3><p><strong>' + esc(j.co) + '</strong> &middot; <button class="cp-link" type="button" id="open-cp">View company profile</button></p><p>' + esc(j.coAbout || 'This company has not added a description yet.') + '</p>' +
          '<p class="sub" style="margin-top:6px">Contact: ' + esc(j.coEmail || 'Not provided') + '</p></section>' +
        '<section class="dsec"><h3>About the role</h3><p>' + esc(j.about) + '</p></section>' +
        listSection("What you'll do", j.tasks) +
        listSection('Qualifications', j.reqs) +
        docsSection(j) +
        listSection("What you'll get", j.perks) +
        '<p class="end-mark">&mdash; End of listing &mdash;</p>';
      wrap.innerHTML = '<div class="dialog detail" role="dialog" aria-modal="true" aria-labelledby="dlg-title">' + bannerHtml(j) + head() +
        '<div class="dlg-scroll" id="dlg-scroll" tabindex="0">' + body + '</div>' +
        '<div class="dlg-foot"><p class="read-hint" id="read-hint"></p>' +
        '<div class="dialog-actions"><button class="btn-ghost" id="dlg-close" type="button">Close</button>' +
        '<button class="btn-main" id="dlg-apply" type="button" disabled>Apply now</button></div></div></div>';
      var sc = $('#dlg-scroll', wrap), hint = $('#read-hint', wrap), applyBtn = $('#dlg-apply', wrap);
      function check() {
        if (!hasRead && sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 12) hasRead = true;
        applyBtn.disabled = !hasRead;
        hint.className = 'read-hint' + (hasRead ? ' done' : '');
        hint.textContent = hasRead ? 'Thanks for reading. You can apply now.' : 'Scroll to the bottom to read everything and unlock Apply.';
      }
      sc.onscroll = check;
      check();
      setTimeout(check, 60);
      $('#dlg-close', wrap).onclick = close;
      var openCp = $('#open-cp', wrap);
      if (openCp) openCp.onclick = function () { openCompanyProfile(j.coEmail, openCp); };
      applyBtn.onclick = function () { if (hasRead) showForm(); };
      sc.focus();
    }

    function showForm() {
      var docs = j.docs || [];
      var reqFields = docs.length ? docs.map(function (d, i) {
        return '<div class="field"><label for="req-file-' + i + '">' + (i + 1) + '. ' + esc(d) + ' (required)</label><input id="req-file-' + i + '" data-req="1" type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"></div>';
      }).join('') : '<div class="field"><label for="apply-resume-file">Upload Resume (PDF / DOC / Image)</label><input id="apply-resume-file" type="file" accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"></div>';
      var lo = Math.max(HRS_MIN, j.hrsMin), hi = Math.min(HRS_MAX, j.hrsMax);
      var pre = parseInt(state.user.hours, 10);
      var startHrs = isNaN(pre) ? lo : Math.min(hi, Math.max(lo, pre));
      wrap.innerHTML = '<div class="dialog detail" role="dialog" aria-modal="true" aria-labelledby="dlg-title">' + head() +
        '<div class="form-body">' +
        '<p class="form-recap">' + esc(j.loc) + ' &middot; ' + esc(fmtHrs(j)) + ' hours &middot; ' + esc(j.mode) + '</p>' +
        '<div class="field"><label for="apply-hrs">Hours you want to render</label><div class="hours-pick">' +
          '<input id="apply-hrs-range" type="range" min="' + lo + '" max="' + hi + '" step="1" value="' + startHrs + '" aria-label="Hours slider">' +
          '<input id="apply-hrs" type="number" inputmode="numeric" min="' + lo + '" max="' + hi + '" value="' + startHrs + '"></div>' +
          '<p class="hint">This company accepts ' + (lo === hi ? lo : lo + ' to ' + hi) + ' hours. Pick what fits your school requirement.</p></div>' +
        reqFields +
        '<div class="field"><label for="apply-note">Message to the employer (optional)</label><textarea id="apply-note" maxlength="500" placeholder="Tell them why you are a good fit."></textarea></div>' +
        '<p class="sub" style="margin-top:10px">Applying as ' + esc(state.user.name) + (state.user.school ? ', ' + esc(state.user.school) : '') + '.</p></div>' +
        '<div class="dlg-foot"><p class="read-hint" id="req-hint"></p><div class="dialog-actions"><button class="btn-ghost" id="dlg-back" type="button">Back</button><button class="btn-main" id="dlg-send" type="button"' + (docs.length ? ' disabled' : '') + '>Submit application</button></div></div></div>';
      $('#dlg-back', wrap).onclick = showDetails;
      var hrsNum = $('#apply-hrs', wrap), hrsRange = $('#apply-hrs-range', wrap);
      hrsRange.oninput = function () { hrsNum.value = hrsRange.value; };
      hrsNum.oninput = function () { var v = parseInt(hrsNum.value, 10); if (!isNaN(v) && v >= lo && v <= hi) hrsRange.value = v; };
      var sendBtn = $('#dlg-send', wrap), reqHint = $('#req-hint', wrap);
      function checkReqs() {
        if (!docs.length) { reqHint.style.display = 'none'; return; }
        var done = 0;
        docs.forEach(function (d, i) { var f = $('#req-file-' + i, wrap); if (f && f.files.length) done++; });
        sendBtn.disabled = done < docs.length;
        reqHint.className = 'read-hint' + (done === docs.length ? ' done' : '');
        reqHint.textContent = done === docs.length ? 'All requirements uploaded. You can submit now.' : done + ' of ' + docs.length + ' required documents uploaded.';
      }
      wrap.querySelectorAll('[data-req]').forEach(function (f) { f.onchange = checkReqs; });
      checkReqs();
      $('#dlg-send', wrap).onclick = function () {
        var chosenHrs = parseInt(hrsNum.value, 10);
        if (isNaN(chosenHrs) || chosenHrs < lo || chosenHrs > hi) { toast('Choose hours between ' + lo + ' and ' + hi); hrsNum.focus(); return; }
        var coDetails = '';
        var note = $('#apply-note', wrap).value.trim();
        var picked = docs.map(function (d, i) {
          var f = $('#req-file-' + i, wrap);
          return { name: d, file: f && f.files.length ? f.files[0] : null };
        });
        if (picked.some(function (r) { return !r.file; })) { toast('Upload all required documents first'); return; }
        if (picked.some(function (r) { return r.file.size > 4 * 1024 * 1024; })) { toast('Each file must be under 4 MB'); return; }
        sendBtn.disabled = true; sendBtn.textContent = 'Sending…';
        var legacy = $('#apply-resume-file', wrap);
        var resumeName = docs.length ? '' : (legacy && legacy.files.length ? legacy.files[0].name : '');
        Promise.all(picked.map(function (r) {
          var isImg = /^image\//.test(r.file.type);
          if (api.enabled) return api.upload(r.file).then(function (u) { return { src: isImg ? u : '', url: u }; }).catch(function () { return { fail: true }; });
          if (!isImg) return Promise.resolve({ src: '' });
          return compressImage(r.file).then(function (s) { return { src: s }; }).catch(function () { return { src: '' }; });
        })).then(function (res) {
          if (res.some(function (x) { return x.fail; })) { sendBtn.disabled = false; sendBtn.textContent = 'Submit application'; toast('Upload failed. Please try again.'); return; }
          var reqFiles = picked.map(function (r, i) { return { name: r.name, file: r.file.name, src: res[i].src, url: res[i].url || '' }; });
          var list = store.get('ojt_apps_' + state.user.email, []);
          // A declined application can be replaced by a new one
          list = list.filter(function (a) { return a.jobId !== jobId || a.status !== 'Declined'; });
          if (!list.some(function (a) { return a.jobId === jobId; })) {
            list.unshift({ jobId: jobId, date: new Date().toISOString(), status: 'Reviewing', note: note, hours: chosenHrs, coDetails: coDetails, resumeName: resumeName, reqFiles: reqFiles });
            store.set('ojt_apps_' + state.user.email, list);
            addNotif(state.user.email, 'Your application for ' + plain(j.title) + ' at ' + j.co + ' was submitted.');
          }
          close();
          state.justApplied = jobId;
          renderJobs();
          renderNav();
          toast('Application sent to ' + j.co);
          celebrate('Application sent!', j.co + ' will review it soon.');
        });
      };
    }

    showDetails();
  }

  function statusInfo(s) {
    if (s === 'Submitted') s = 'Reviewing';
    var cls = { Reviewing: 'reviewing', Accepted: 'accepted', Declined: 'declined' }[s] || 'reviewing';
    return { cls: cls, label: s || 'Reviewing' };
  }

  function trackHtml(cls) {
    var steps = cls === 'accepted' ? [['done', 'Sent'], ['done', 'Reviewed'], ['done', 'Accepted']]
      : cls === 'declined' ? [['done', 'Sent'], ['done', 'Reviewed'], ['bad', 'Declined']]
      : [['done', 'Sent'], ['now', 'In review'], ['', 'Decision']];
    return '<ol class="track" aria-label="Application progress">' + steps.map(function (x) { return '<li class="' + x[0] + '">' + x[1] + '</li>'; }).join('') + '</ol>';
  }

  function renderApplications(main) {
    var list = store.get('ojt_apps_' + state.user.email, []);
    if (!list.length) {
      main.innerHTML = '<div class="app-list"><div class="empty"><strong>No applications yet</strong>Open Home, pick a role, tap See more and apply. Your applications will show up here.</div></div>';
      return;
    }
    main.innerHTML = '<div class="app-list">' + list.map(function (a, idx) {
      var j = jobById(a.jobId);
      if (!j) return '';
      var st = statusInfo(a.status);
      return '<article class="app-card" style="--i:' + idx + '">' + badgeHtml(j, 'app-badge') +
        '<div class="app-body"><h2 class="app-title">' + j.title + '</h2><p class="app-co"><button class="cp-link" type="button" data-cp="' + esc(j.coEmail) + '">' + esc(j.co) + '</button></p>' + (a.hours ? '<p class="sub">' + esc(a.hours) + ' hours &middot; ' + esc(j.mode) + '</p>' : '') +
        (a.reqFiles && a.reqFiles.length ? '<p class="sub">' + a.reqFiles.length + ' document' + (a.reqFiles.length === 1 ? '' : 's') + ' submitted</p>' : (a.resumeName ? '<p class="sub">Resume: ' + esc(a.resumeName) + '</p>' : '')) +
        '<p class="app-label">Application status:</p><span class="status ' + st.cls + '">' + esc(st.label) + '</span>' + trackHtml(st.cls) +
        (a.status === 'Accepted' ? '<div class="app-acts-row"><button class="chat-open" type="button" data-chat="' + esc(a.jobId) + '" data-student="' + esc(state.user.email) + '">Message company</button>' + dtrBtn(a.jobId, state.user.email, 'OJT hours') + '</div>' : '') + '</div>' +
        '<div class="app-side"><span class="app-date">' + esc(fmtDate(a.date)) + '</span>' +
        '<button class="withdraw" type="button" data-withdraw="' + a.jobId + '">Withdraw</button></div></article>';
    }).join('') + '</div>';
    main.querySelectorAll('[data-cp]').forEach(function (b) {
      b.onclick = function () { openCompanyProfile(b.dataset.cp, b); };
    });
    main.querySelectorAll('[data-withdraw]').forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.armed !== '1') {
          b.dataset.armed = '1';
          b.textContent = 'Tap to confirm';
          setTimeout(function () { if (document.contains(b)) { b.dataset.armed = ''; b.textContent = 'Withdraw'; } }, 3500);
          return;
        }
        var id = b.dataset.withdraw;
        var j = jobById(id);
        store.set('ojt_apps_' + state.user.email, store.get('ojt_apps_' + state.user.email, []).filter(function (a) { return a.jobId !== id; }));
        if (j) addNotif(state.user.email, 'You withdrew your application for ' + plain(j.title) + ' at ' + j.co + '.');
        renderNav();
        renderApplications(main);
        toast('Application withdrawn');
      };
    });
  }

  // Works out what kind of update a notification is, for its icon and label
  function notifKind(text) {
    var t = String(text || '').toLowerCase();
    if (t.indexOf('new message') === 0) return { icon: 'chat', label: 'Message', cls: 'msg' };
    if (t.indexOf('congratulations') !== -1) return { icon: 'check', label: 'Completed', cls: 'ok' };
    if (t.indexOf('verified') !== -1 && t.indexOf('hour') !== -1) return { icon: 'clock', label: 'OJT hours', cls: 'hrs' };
    if (t.indexOf('declined') !== -1 || t.indexOf('not approved') !== -1) return { icon: 'xmark', label: 'Declined', cls: 'bad' };
    if (t.indexOf('accepted') !== -1) return { icon: 'check', label: 'Accepted', cls: 'ok' };
    if (t.indexOf('verified') !== -1) return { icon: 'check', label: 'Verified', cls: 'ok' };
    if (t.indexOf('application') !== -1 || t.indexOf('withdrew') !== -1) return { icon: 'apps', label: 'Application', cls: 'app' };
    return { icon: 'bell', label: 'Update', cls: '' };
  }

  function renderNotifications(main) {
    var list = notifs();
    if (!list.length) {
      main.innerHTML = '<div class="empty"><strong>Nothing new</strong>Updates about your applications will appear here.</div>';
      return;
    }
    main.innerHTML = '<div class="nt-panel">' +
      '<div class="nt-head"><h3>Notifications</h3><span>' + list.length + ' total</span></div>' +
      '<div class="nt-rows">' + list.map(function (n) {
        var k = notifKind(n.text);
        return '<div class="nt-row' + (n.read ? '' : ' new') + '">' +
          '<span class="nt-badge nt-' + (k.cls || 'base') + '" aria-hidden="true">' + ic(k.icon, 18) + '</span>' +
          '<div class="nt-main"><div class="nt-line"><span class="nt-tag">' + esc(k.label) + '</span><span class="nt-time">' + esc(fmtDateTime(n.time)) + '</span></div>' +
          '<p class="nt-text">' + esc(n.text) + '</p></div></div>';
      }).join('') + '</div></div>';
    if (list.some(function (n) { return !n.read; })) {
      store.set('ojt_notifs_' + state.user.email, list.map(function (n) { n.read = true; return n; }));
      renderNav();
    }
  }

  function renderProfile(main) {
    var u = state.user;
    var pending = { avatar: undefined };
    var avatarHtml = function (src) { return src ? '<img src="' + src + '" alt="">' : esc(initials(u.name)); };
    var field = function (id, label, val, o) {
      o = o || {};
      var ctrl = o.area
        ? '<textarea id="' + id + '" maxlength="' + (o.max || 500) + '" placeholder="' + esc(o.ph || '') + '">' + esc(val) + '</textarea>'
        : '<input id="' + id + '" value="' + esc(val) + '" placeholder="' + esc(o.ph || '') + '"' +
          (o.ro ? ' readonly' : '') + (o.num ? ' inputmode="numeric"' : '') + (o.email ? ' type="email" autocomplete="email"' : '') + '>';
      return '<div class="pf-field' + (o.full ? ' full' : '') + '"><label for="' + id + '">' + label + '</label>' + ctrl +
        (o.hint ? '<small>' + o.hint + '</small>' : '') + '</div>';
    };

    main.innerHTML = '<form class="pf" id="profile-form" novalidate><div class="pf-card">' +
      '<header class="pf-head">' +
        '<div class="pf-avatar" id="pf-avatar">' + avatarHtml(u.avatar) + '</div>' +
        '<h2 class="pf-name">' + esc(u.name) + '</h2>' +
        '<p class="pf-meta">' + esc([u.course, u.school].filter(Boolean).join(' \u00b7 ') || 'Student') + '</p>' +
        '<div class="pf-photo-actions">' +
          '<label class="pf-btn">Change photo<input id="p-avatar-file" type="file" accept="image/*"></label>' +
          '<button class="pf-btn" id="pf-avatar-rm" type="button">Remove</button>' +
        '</div>' +
      '</header>' +
      '<div class="pf-body">' +
        '<section class="pf-sec"><h3>Personal information</h3><p>Details employers will see on your application.</p>' +
          '<div class="pf-grid">' +
            field('p-name', 'Full name', u.name) +
            field('p-phone', 'Mobile number', u.phone || '', { ph: 'e.g. 0917 000 0000' }) +
            field('p-contact', 'Contact email', u.contactEmail || '', { email: true, ph: 'you@gmail.com', hint: 'Shown to employers. Can differ from your login.' }) +
            field('p-email', 'Login email', u.email, { ro: true, hint: 'Your account ID. This cannot be changed.' }) +
            field('p-address', 'Address', u.address || '', { full: true, ph: 'Street, barangay, city' }) +
          '</div></section>' +
        '<section class="pf-sec"><h3>Education</h3><p>Your school and the OJT hours you need to render.</p>' +
          '<div class="pf-grid">' +
            field('p-school', 'School', u.school || '', { ph: 'e.g. Sample College' }) +
            field('p-course', 'Course', u.course || '', { ph: 'e.g. BS Information Technology' }) +
            field('p-hours', 'Required OJT hours', u.hours || '', { num: true, ph: 'e.g. 300' }) +
          '</div></section>' +
        '<section class="pf-sec"><h3>About &amp; skills</h3><p>A short summary and the skills you bring.</p>' +
          '<div class="pf-grid">' +
            field('p-summary', 'Summary', u.summary || '', { area: true, full: true, max: 400, ph: 'Tell employers about yourself, your interests, and your goals.' }) +
            field('p-skills', 'Skills', u.skills || '', { full: true, ph: 'e.g. HTML, CSS, Excel, Customer service', hint: 'Separate skills with commas.' }) +
          '</div></section>' +
      '</div>' +
      '<div id="p-msg" class="pf-msg"></div>' +
      '<footer class="pf-foot"><button class="btn-ghost" id="logout-btn" type="button">Log out</button><button class="btn-main" type="submit">Save profile</button></footer>' +
    '</div></form>';

    $('#logout-btn').onclick = logout;

    var fileIn = $('#p-avatar-file');
    fileIn.onchange = function () {
      var f = fileIn.files[0];
      if (!f) return;
      if (f.size > 2 * 1024 * 1024) { toast('Photo must be under 2 MB'); fileIn.value = ''; return; }
      var r = new FileReader();
      r.onload = function (ev) {
        var src = cleanImg(ev.target.result);
        fileIn.value = '';
        if (!src) return toast('Use a PNG, JPG, GIF or WebP image');
        pending.avatar = src;
        $('#pf-avatar').innerHTML = '<img src="' + src + '" alt="">';
      };
      r.readAsDataURL(f);
    };
    $('#pf-avatar-rm').onclick = function () {
      pending.avatar = '';
      $('#pf-avatar').innerHTML = esc(initials($('#p-name').value || u.name));
    };

    $('#profile-form').onsubmit = function (e) {
      e.preventDefault();
      var msg = $('#p-msg');
      function fail(t) { msg.innerHTML = '<div class="error" role="alert">' + esc(t) + '</div>'; }

      var name = $('#p-name').value.trim();
      var contact = $('#p-contact').value.trim();
      var hours = $('#p-hours').value.trim();
      if (!name) return fail('Name cannot be empty.');
      if (contact && !/^\S+@\S+\.\S+$/.test(contact)) return fail('Enter a valid contact email.');
      if (hours && (!/^\d+$/.test(hours) || +hours < 1 || +hours > 2000)) return fail('Enter the required OJT hours as a number.');

      var all = users();
      var me = all[u.email];
      me.name = name;
      me.phone = $('#p-phone').value.trim();
      me.contactEmail = contact;
      me.address = $('#p-address').value.trim();
      me.school = $('#p-school').value.trim();
      me.course = $('#p-course').value.trim();
      me.hours = hours;
      me.summary = $('#p-summary').value.trim();
      me.skills = $('#p-skills').value.trim();
      if (pending.avatar !== undefined) me.avatar = pending.avatar;
      store.set('ojt_users', all);
      state.user = me;
      toast('Profile saved');
      renderShell();
    };
  }

  document.addEventListener('click', function (e) {
    if (!state.user) return;
    var sb = e.target.closest('[data-pop-status]');
    if (sb && isCompanyAdmin()) {
      var em = sb.dataset.email, ajid = sb.dataset.jobid, ns = sb.dataset.popStatus;
      var ua = store.get('ojt_apps_' + em, []);
      ua.forEach(function (ap) { if (ap.jobId === ajid) ap.status = ns; });
      store.set('ojt_apps_' + em, ua);
      var aj = jobById(ajid);
      if (aj) addNotif(em, 'Your application for ' + plain(aj.title) + ' at ' + aj.co + ' has been updated to: ' + ns);
      audit(state.user.email, 'Changed applicant status to ' + ns, em);
      refreshNav();
      var sv = document.querySelectorAll('.dash-stats .stat strong');
      if (sv.length === 3) { var all2 = apps(); sv[1].textContent = all2.length; sv[2].textContent = all2.filter(function (a) { return a.status === 'Accepted'; }).length; }
      toast('Application status updated to ' + ns);
      return;
    }
    var t = e.target.closest('[data-pop]');
    if (t) {
      var id = t.dataset.pop;
      if (state.pop === id) { state.pop = null; }
      else {
        state.pop = id; state.armed = null;
        if (id === 'notifications') {
          var nl = notifs();
          state.newIds = nl.filter(function (n) { return !n.read; }).map(function (n) { return n.id; });
          if (state.newIds.length) store.set('ojt_notifs_' + state.user.email, nl.map(function (n) { n.read = true; return n; }));
        }
      }
      renderNav();
      return;
    }
    var w = e.target.closest('[data-pop-withdraw]');
    if (w) {
      var jid = w.dataset.popWithdraw;
      if (state.armed !== jid) {
        state.armed = jid; refreshNav();
        clearTimeout(state.armT);
        state.armT = setTimeout(function () { if (state.armed === jid) { state.armed = null; if (state.user && state.pop) refreshNav(); } }, 3500);
        return;
      }
      state.armed = null;
      var j = jobById(jid);
      store.set('ojt_apps_' + state.user.email, store.get('ojt_apps_' + state.user.email, []).filter(function (a) { return a.jobId !== jid; }));
      if (j) addNotif(state.user.email, 'You withdrew your application for ' + plain(j.title) + ' at ' + j.co + '.');
      refreshNav();
      if (currentView() === 'home' && $('#jobs')) renderJobs();
      toast('Application withdrawn');
      return;
    }
    if (e.target.closest('.pop')) return;
    if (state.pop) { state.pop = null; renderNav(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.pop) { state.pop = null; renderNav(); }
  });

  document.addEventListener('click', function (e) {
    var ch = e.target.closest('[data-chat]');
    if (ch) { openChat(ch.dataset.chat, ch.dataset.student); return; }
    var dt = e.target.closest('[data-dtr]');
    if (dt) { openDtr(dt.dataset.dtr, dt.dataset.student); return; }
    var img = e.target.closest('[data-reqimg]');
    if (img) openProof(img.dataset.reqimg, img.dataset.reqname);
  });

  window.addEventListener('ojt:storage-full', function () { toast('Browser storage is full. Remove large photos or old data.'); });
  window.addEventListener('ojt:sync-error', function () { toast('Could not save your changes. Check your connection.'); });
  window.addEventListener('ojt:unauthorized', function () { if (state.user) { state.user = null; renderAuth('Your session expired. Please log in again.'); } });
  window.addEventListener('ojt:synced', function () {
    if (state.user && users()[state.user.email]) state.user = users()[state.user.email];
    if (state.user && !document.querySelector('.overlay, .chat-wrap')) renderNav();
  });
  window.addEventListener('hashchange', function () { if (state.user) renderShell(); else renderAuth(); });
state.user = null;
state.authTab = 'login';
store.set('ojt_session', '');
renderAuth();
})();
