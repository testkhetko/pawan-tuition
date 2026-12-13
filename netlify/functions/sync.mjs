<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Teacher Admin Panel | Pawan Kumar Nayak Tuition</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
  <style>
    :root {
      --primary: #1e3a8a; --accent: #f59e0b; --success: #10b981; --danger: #ef4444;
      --bg: #f1f5f9; --card: #ffffff; --text: #1e293b; --muted: #64748b; --border: #e2e8f0;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', system-ui, sans-serif; }
    body { background: var(--bg); color: var(--text); line-height: 1.5; padding-bottom: 40px; }

    #login-screen {
      position: fixed; inset: 0; background: linear-gradient(135deg, #0f172a, #1e3a8a);
      display: flex; align-items: center; justify-content: center; z-index: 999; padding: 16px;
    }
    .login-box { background: #fff; padding: 28px; border-radius: 16px; max-width: 380px; width: 100%; text-align: center; box-shadow: 0 10px 30px rgba(0,0,0,0.3); }

    .header { background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%); color: #fff; padding: 18px 16px; text-align: center; }
    .header h1 { font-size: 1.45rem; font-weight: 800; }
    .container { max-width: 1080px; margin: 18px auto; padding: 0 14px; }

    .sync-bar {
      background: #fff; border: 2px solid #1e3a8a; border-radius: 14px; padding: 14px 18px;
      margin-bottom: 16px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px;
    }
    .sync-pill {
      display: inline-block; padding: 5px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 700; margin-top: 4px;
    }
    .sync-pill.ok { background: #dcfce7; color: #166534; }
    .sync-pill.saving { background: #dbeafe; color: #1e40af; }
    .sync-pill.warn { background: #fef3c7; color: #92400e; }
    .sync-pill.err { background: #fee2e2; color: #991b1b; }

    .stats-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 16px;
    }
    .stat-card {
      background: #fff; padding: 14px 16px; border-radius: 14px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04); border-left: 5px solid var(--primary);
    }
    .stat-card.green { border-left-color: var(--success); }
    .stat-card.amber { border-left-color: var(--accent); }
    .stat-card.red { border-left-color: var(--danger); }
    .stat-label { font-size: 0.78rem; color: var(--muted); font-weight: 700; }
    .stat-val { font-size: 1.35rem; font-weight: 800; color: var(--text); margin-top: 2px; }

    .tabs {
      display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; background: #fff;
      padding: 8px; border-radius: 14px; margin-bottom: 18px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    }
    .tab-btn { border: none; background: transparent; padding: 10px 6px; border-radius: 10px; font-size: 0.84rem; font-weight: 700; color: var(--muted); cursor: pointer; }
    .tab-btn.active { background: var(--primary); color: #fff; }
    .tab-content { display: none; }
    .tab-content.active { display: block; }

    .card { background: var(--card); border-radius: 14px; padding: 18px; box-shadow: 0 2px 10px rgba(0,0,0,0.04); margin-bottom: 18px; }
    .card-title { font-size: 1.08rem; font-weight: 800; color: var(--primary); margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; }

    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 12px; }
    .form-group { display: flex; flex-direction: column; gap: 4px; }
    .form-group label { font-size: 0.8rem; font-weight: 700; color: #475569; }
    input, select, textarea { padding: 9px 11px; border: 1.5px solid var(--border); border-radius: 9px; font-size: 0.9rem; outline: none; width: 100%; }
    input:focus, select:focus, textarea:focus { border-color: #3b82f6; }

    .filter-bar {
      display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 14px;
      background: #f8fafc; padding: 10px; border-radius: 10px; border: 1px solid var(--border);
    }

    .btn {
      border: none; padding: 9px 14px; border-radius: 9px; font-size: 0.86rem; font-weight: 700;
      cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 5px; text-decoration: none;
    }
    .btn-primary { background: var(--primary); color: #fff; }
    .btn-success { background: var(--success); color: #fff; }
    .btn-warning { background: var(--accent); color: #fff; }
    .btn-danger { background: var(--danger); color: #fff; }
    .btn-whatsapp { background: #25d366; color: #fff; }
    .btn-dark { background: #0f172a; color: #fff; }
    .btn-outline { background: #f8fafc; border: 1px solid var(--border); color: var(--text); }
    .btn-sm { padding: 5px 9px; font-size: 0.78rem; }

    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; min-width: 780px; }
    th, td { padding: 10px 8px; text-align: left; border-bottom: 1px solid var(--border); font-size: 0.86rem; }
    th { background: #f8fafc; }

    .pill { padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: 700; border: none; cursor: pointer; }
    .pill-present { background: #dcfce7; color: #166534; }
    .pill-absent { background: #fee2e2; color: #991b1b; }
    .pill-paid { background: #dbeafe; color: #1e40af; }
    .pill-pending { background: #fef3c7; color: #92400e; }

    .modal {
      position: fixed; inset: 0; background: rgba(15,23,42,0.6); display: none;
      align-items: center; justify-content: center; z-index: 100; padding: 14px;
    }
    .modal-box { background: #fff; padding: 22px; border-radius: 16px; max-width: 520px; width: 100%; max-height: 90vh; overflow-y: auto; }

    .footer { text-align: center; margin-top: 28px; color: var(--muted); font-size: 0.85rem; }
    .footer a { color: #e1306c; font-weight: 700; text-decoration: none; }

    @media (max-width: 720px) { .tabs { grid-template-columns: repeat(2, 1fr); } }
    @media print {
      body * { visibility: hidden; }
      #printable-qr, #printable-qr * { visibility: visible; }
      #printable-qr { position: absolute; left: 50%; top: 20px; transform: translateX(-50%); width: 380px; }
    }
  </style>
</head>
<body>

  <div id="login-screen">
    <div class="login-box">
      <h2 style="color: var(--primary); margin-bottom: 6px;">👨‍🏫 Teacher Admin Login</h2>
      <p style="font-size: 0.86rem; color: var(--muted); margin-bottom: 16px;">
        Pawan Kumar Nayak Tuition Classes
      </p>
      <input type="password" id="pin-input" placeholder="Apna PIN Daalein" style="text-align: center; font-size: 1.1rem; margin-bottom: 12px;" onkeydown="if(event.key==='Enter') checkPin()" />
      <button id="login-btn" class="btn btn-primary" style="width: 100%;" onclick="checkPin()">🔓 Unlock Admin Panel</button>
      <p style="margin-top: 12px;"><a href="index.html" style="font-size: 0.82rem; color: #2563eb;">⬅️ Student Portal par jaayein</a></p>
    </div>
  </div>

  <header class="header">
    <h1>👨‍🏫 Pawan Kumar Nayak — Teacher Admin Panel</h1>
    <p style="font-size: 0.86rem; opacity: 0.9;">Khetko, Nayak Tola • Mob: 9031047883 • Cloud Auto-Sync</p>
  </header>

  <div class="container">
    <!-- Auto-Sync Control Bar -->
    <div class="sync-bar">
      <div>
        <strong style="color: #1e3a8a;">🚀 Automatic Live Update (Bina Token)</strong>
        <p style="font-size: 0.82rem; color: #475569;">
          Aap kisi bhi phone se badlav karein — <strong>apne aap Student Portal par live</strong> ho jayega!
        </p>
        <div id="auto-sync-status" class="sync-pill ok">✅ Cloud Auto-Sync Ready</div>
      </div>
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <button class="btn btn-success" onclick="pushToServer()">🔄 Sync Now</button>
        <button class="btn btn-whatsapp" onclick="publishWhatsAppSync()">📲 WhatsApp Link</button>
        <a href="index.html" target="_blank" class="btn btn-primary">🌐 Student Portal</a>
      </div>
    </div>

    <!-- Live Summary Dashboard -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">👨‍🎓 Total Students</div>
        <div class="stat-val" id="stat-total">0</div>
      </div>
      <div class="stat-card green">
        <div class="stat-label">✅ Aaj Attendance</div>
        <div class="stat-val" id="stat-att">0 / 0</div>
      </div>
      <div class="stat-card amber">
        <div class="stat-label">💰 Fees Jama (Paid)</div>
        <div class="stat-val" id="stat-paid">₹0</div>
      </div>
      <div class="stat-card red">
        <div class="stat-label">⏳ Fees Pending</div>
        <div class="stat-val" id="stat-pending">₹0</div>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn active" onclick="switchTab('students', this)">👨‍🎓 Students & Marks</button>
      <button class="tab-btn" onclick="switchTab('notice', this)">📢 Notice & Homework</button>
      <button class="tab-btn" onclick="switchTab('exams', this)">📝 Exam Maker</button>
      <button class="tab-btn" onclick="switchTab('notes', this)">📱 Notes & QR</button>
      <button class="tab-btn" onclick="switchTab('settings', this)">⚙️ Settings</button>
    </div>

    <section id="tab-students" class="tab-content active">
      <div class="card">
        <div class="card-title">➕ Naya Student Add Karein</div>
        <form class="form-grid" onsubmit="addStudent(event)">
          <div class="form-group"><label>Roll No *</label><input type="text" id="s-roll" placeholder="e.g. 103" required /></div>
          <div class="form-group"><label>Student Name *</label><input type="text" id="s-name" placeholder="Student Name" required /></div>
          <div class="form-group">
            <label>Class *</label>
            <select id="s-cls">
              <option>Nursery</option><option>LKG</option><option>UKG</option>
              <option>Class 1</option><option>Class 2</option><option>Class 3</option>
              <option>Class 4</option><option>Class 5</option><option>Class 6</option>
              <option>Class 7</option><option>Class 8</option><option>Class 9</option><option>Class 10</option>
            </select>
          </div>
          <div class="form-group"><label>Parent WhatsApp *</label><input type="tel" id="s-phone" placeholder="10 digit mobile" pattern="[0-9]{10}" required /></div>
          <div class="form-group"><label>Monthly Fee (₹)</label><input type="number" id="s-fee" value="500" required /></div>
          <div class="form-group" style="justify-content: flex-end;"><button type="submit" class="btn btn-primary" style="height: 39px;">Save Student</button></div>
        </form>
      </div>

      <div class="card">
        <div class="card-title">
          <span>📋 Students List</span>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn btn-success btn-sm" onclick="markAllAttendance(true)">✅ Sabko Present</button>
            <button class="btn btn-danger btn-sm" onclick="markAllAttendance(false)">❌ Sabko Absent</button>
            <button class="btn btn-outline btn-sm" onclick="reloadFromServer(false)">🔄 Reload</button>
          </div>
        </div>

        <div class="filter-bar">
          <input type="text" id="stu-search" placeholder="🔍 Naam ya Roll No se khojein..." style="flex:2; min-width:180px;" oninput="renderStudents()" />
          <select id="stu-filter-cls" style="flex:1; min-width:130px;" onchange="renderStudents()">
            <option value="all">Sabhi Classes</option>
            <option>Nursery</option><option>LKG</option><option>UKG</option>
            <option>Class 1</option><option>Class 2</option><option>Class 3</option>
            <option>Class 4</option><option>Class 5</option><option>Class 6</option>
            <option>Class 7</option><option>Class 8</option><option>Class 9</option><option>Class 10</option>
          </select>
          <select id="stu-filter-status" style="flex:1; min-width:130px;" onchange="renderStudents()">
            <option value="all">Sabhi Students</option>
            <option value="present">Sirf Present</option>
            <option value="absent">Sirf Absent</option>
            <option value="pending">Fees Pending</option>
            <option value="paid">Fees Paid</option>
          </select>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Roll</th><th>Student</th><th>Class</th><th>Attendance</th><th>Fees</th><th>Stars ⭐</th><th>Actions</th></tr></thead>
            <tbody id="admin-student-tbody"></tbody>
          </table>
        </div>
      </div>
    </section>

    <section id="tab-notice" class="tab-content">
      <div class="card">
        <div class="card-title">📢 Notice Board & Homework Edit Karein</div>
        <div class="form-group" style="margin-bottom: 14px;">
          <label>Important Notice</label>
          <textarea id="ed-notice" rows="3"></textarea>
        </div>
        <div class="form-group" style="margin-bottom: 14px;">
          <label>Aaj ka Homework</label>
          <textarea id="ed-homework" rows="4"></textarea>
        </div>
        <button class="btn btn-success" onclick="saveNoticeAndHW()">💾 Save & Auto-Update Notice / Homework</button>
      </div>
    </section>

    <section id="tab-exams" class="tab-content">
      <div class="card">
        <div class="card-title">📝 Online Exam mein Question Jodein</div>
        <div class="form-grid" style="margin-bottom: 12px;">
          <div class="form-group"><label>Exam Title</label><input type="text" id="ex-title" value="Weekly Practice Test (All Subjects)" /></div>
          <div class="form-group"><label>Target Class</label><input type="text" id="ex-cls" value="All Classes" /></div>
        </div>
        <div class="form-group" style="margin-bottom: 10px;"><label>Question *</label><input type="text" id="q-text" placeholder="Sawaal likhein..." /></div>
        <div class="form-grid" style="margin-bottom: 10px;">
          <div class="form-group"><label>Option A</label><input type="text" id="q-o1" /></div>
          <div class="form-group"><label>Option B</label><input type="text" id="q-o2" /></div>
          <div class="form-group"><label>Option C</label><input type="text" id="q-o3" /></div>
          <div class="form-group"><label>Option D</label><input type="text" id="q-o4" /></div>
        </div>
        <div class="form-group" style="max-width: 240px; margin-bottom: 14px;">
          <label>Sahi Answer</label>
          <select id="q-ans"><option value="0">Option A</option><option value="1">Option B</option><option value="2">Option C</option><option value="3">Option D</option></select>
        </div>
        <button class="btn btn-primary" onclick="addExamQuestion()">➕ Question Jodein</button>
      </div>
      <div class="card">
        <div class="card-title">📚 Exam Questions List</div>
        <div id="admin-exam-list"></div>
      </div>
    </section>

    <section id="tab-notes" class="tab-content">
      <div class="card">
        <div class="card-title">📚 Study Notes Add Karein & QR Code Print Karein</div>
        <div class="form-grid" style="margin-bottom: 12px;">
          <div class="form-group"><label>Title</label><input type="text" id="n-title" placeholder="Science Notes" /></div>
          <div class="form-group"><label>Class</label><input type="text" id="n-cls" placeholder="Class 9-10" /></div>
        </div>
        <div class="form-group" style="margin-bottom: 12px;"><label>Notes / Formulas</label><textarea id="n-content" rows="3"></textarea></div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button class="btn btn-success" onclick="saveNote()">💾 Save Note</button>
          <button class="btn btn-primary" onclick="window.print()">🖨️ Print QR Code</button>
        </div>
        <div id="printable-qr" style="max-width: 340px; margin: 20px auto 0; border: 2px solid var(--primary); border-radius: 14px; padding: 16px; text-align: center;">
          <h4 id="qr-title-pv" style="color: var(--primary);">Pawan Tuition Notes</h4>
          <div id="qrcode-box" style="display:flex; justify-content:center; margin:12px 0;"></div>
          <p style="font-size: 0.78rem; color: var(--muted);">Khetko, Nayak Tola • 📞 9031047883</p>
        </div>
      </div>
      <div class="card">
        <div class="card-title">📄 Saved Notes List</div>
        <div id="admin-notes-list"></div>
      </div>
    </section>

    <section id="tab-settings" class="tab-content">
      <div class="card">
        <div class="card-title">⚙️ Website & PIN Settings</div>
        <div style="background:#dcfce7; border-left:4px solid #10b981; padding:12px; border-radius:8px; margin-bottom:14px; font-size:0.84rem; color:#166534;">
          ✅ <strong>Netlify Cloud Sync Active:</strong> Ab kisi bhi phone ya browser mein token dalne ki zaroorat nahi hai!
        </div>
        <div class="form-group" style="margin-bottom: 12px;">
          <label>Aapki Live Website ka Link (WhatsApp Share ke liye)</label>
          <input type="text" id="set-site-url" />
        </div>
        <div class="form-group" style="margin-bottom: 14px; max-width: 280px;">
          <label>Naya Teacher Admin PIN Set Karein (Har phone ke liye Permanent)</label>
          <input type="text" id="set-pin" placeholder="Khali chhodein agar PIN nahi badalna hai" />
        </div>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="saveSettings()">💾 Save Settings & Update PIN</button>
          <button class="btn btn-dark" onclick="copyDataJson()">📋 Backup Copy JSON</button>
          <button class="btn btn-outline" onclick="downloadDataJson()">⬇️ Download Backup</button>
        </div>
      </div>
    </section>
  </div>

  <!-- Marks Modal -->
  <div id="marks-modal" class="modal">
    <div class="modal-box">
      <h3 style="color: var(--primary); margin-bottom: 12px;">📝 Update Result: <span id="m-stu-name"></span></h3>
      <input type="hidden" id="m-stu-id" />
      <div class="form-grid">
        <div class="form-group"><label>Hindi (100)</label><input type="number" id="m-hindi" min="0" max="100" /></div>
        <div class="form-group"><label>English (100)</label><input type="number" id="m-english" min="0" max="100" /></div>
        <div class="form-group"><label>Maths (100)</label><input type="number" id="m-math" min="0" max="100" /></div>
        <div class="form-group"><label>Science (100)</label><input type="number" id="m-science" min="0" max="100" /></div>
        <div class="form-group"><label>Social / GK (100)</label><input type="number" id="m-sst" min="0" max="100" /></div>
        <div class="form-group">
          <label>Badge</label>
          <select id="m-badge">
            <option>🌟 Star of the Week</option><option>🏆 Top Scorer</option>
            <option>🚀 Best Improvement</option><option>📚 Homework Champion</option>
          </select>
        </div>
      </div>
      <div class="form-group" style="margin-top: 10px;"><label>Teacher Remark</label><input type="text" id="m-remark" /></div>
      <div style="margin-top: 16px; display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap;">
        <button class="btn btn-whatsapp" onclick="sendMarksWA()">📲 Marks WhatsApp Karein</button>
        <button class="btn btn-outline" onclick="closeMarksModal()">Cancel</button>
        <button class="btn btn-success" onclick="saveStudentMarks()">Save Marks</button>
      </div>
    </div>
  </div>

  <!-- Edit Student Modal -->
  <div id="edit-modal" class="modal">
    <div class="modal-box">
      <h3 style="color: var(--primary); margin-bottom: 12px;">✏️ Student Details Edit Karein</h3>
      <form onsubmit="saveEditStu(event)">
        <input type="hidden" id="e-id" />
        <div class="form-grid">
          <div class="form-group"><label>Roll No *</label><input type="text" id="e-roll" required /></div>
          <div class="form-group"><label>Student Name *</label><input type="text" id="e-name" required /></div>
          <div class="form-group">
            <label>Class *</label>
            <select id="e-cls">
              <option>Nursery</option><option>LKG</option><option>UKG</option>
              <option>Class 1</option><option>Class 2</option><option>Class 3</option>
              <option>Class 4</option><option>Class 5</option><option>Class 6</option>
              <option>Class 7</option><option>Class 8</option><option>Class 9</option><option>Class 10</option>
            </select>
          </div>
          <div class="form-group"><label>Parent WhatsApp *</label><input type="tel" id="e-phone" pattern="[0-9]{10}" required /></div>
          <div class="form-group"><label>Monthly Fee (₹) *</label><input type="number" id="e-fee" required /></div>
        </div>
        <div style="margin-top: 16px; display: flex; gap: 8px; justify-content: flex-end;">
          <button type="button" class="btn btn-outline" onclick="closeEditModal()">Cancel</button>
          <button type="submit" class="btn btn-primary">💾 Update Details</button>
        </div>
      </form>
    </div>
  </div>

  <footer class="footer">
    <p><strong>Pawan Kumar Nayak Tuition Classes</strong> • Khetko, Nayak Tola • Mob: 9031047883</p>
    <p style="margin-top: 4px;">Designed by <strong>Mantu Kumar</strong> | Instagram: <a href="https://instagram.com/mantu._.kumar" target="_blank" rel="noopener noreferrer">@mantu._.kumar</a></p>
  </footer>

  <script>
    const DB_KEY = 'pawan_tuition_master_db_v2';
    const SITE_URL_KEY = 'pawan_student_site_url';
    const SYNC_API = '/.netlify/functions/sync';

    let db = JSON.parse(localStorage.getItem(DB_KEY)) || { updatedAt: "", notice: "", homework: "", students: [], exams: [], notes: [] };
    let sessionPin = '';
    let pendingNewPin = null;
    let syncTimer = null;
    let isSyncing = false;
    let pendingSync = false;

    function escapeHtml(t) { const d = document.createElement('div'); d.textContent = t || ''; return d.innerHTML; }

    function toBase64(str) {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      bytes.forEach(b => bin += String.fromCharCode(b));
      return btoa(bin);
    }

    function setSyncStatus(state, msg) {
      const el = document.getElementById('auto-sync-status');
      if (!el) return;
      el.className = 'sync-pill ' + state;
      el.textContent = msg;
    }

    async function checkPin() {
      const inputEl = document.getElementById('pin-input');
      const btn = document.getElementById('login-btn');
      const pin = inputEl.value.trim();
      if (!pin) return alert('Kripya apna PIN daalein!');

      btn.disabled = true;
      btn.textContent = '⏳ Checking...';

      try {
        const res = await fetch(SYNC_API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'verify', pin })
        });

        if (res.ok) {
          sessionPin = pin;
          document.getElementById('login-screen').style.display = 'none';
          setSyncStatus('ok', '✅ Cloud Auto-Sync Connected');
          await reloadFromServer(true);
        } else {
          const data = await res.json().catch(() => ({}));
          alert('❌ ' + (data.error || 'Galat PIN!'));
        }
      } catch (err) {
        alert('Server se connect nahi ho paya. Kripya internet check karein.');
      } finally {
        btn.disabled = false;
        btn.textContent = '🔓 Unlock Admin Panel';
      }
    }

    function saveDB(immediate = false, newPin = null) {
      db.updatedAt = new Date().toLocaleString('en-IN');
      localStorage.setItem(DB_KEY, JSON.stringify(db));
      if (newPin) pendingNewPin = newPin;

      setSyncStatus('saving', '⏳ Auto-saving...');
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => {
        pushToServer();
      }, immediate ? 50 : 1500);
    }

    async function pushToServer() {
      if (!sessionPin) {
        setSyncStatus('err', '❌ Pehle PIN se login karein');
        return;
      }

      if (isSyncing) {
        pendingSync = true;
        return;
      }
      isSyncing = true;
      setSyncStatus('saving', '🚀 Live update bhej rahe hain...');

      const newPinToSend = pendingNewPin;

      try {
        const res = await fetch(SYNC_API, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'save',
            pin: sessionPin,
            newPin: newPinToSend,
            db
          })
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || `Save Error (${res.status})`);
        }

        if (newPinToSend) {
          sessionPin = newPinToSend;
          pendingNewPin = null;
        }

        setSyncStatus('ok', `✅ Live Updated! (${new Date().toLocaleTimeString('en-IN')})`);
      } catch (err) {
        console.error(err);
        setSyncStatus('err', `❌ Sync Error: ${err.message}`);
      } finally {
        isSyncing = false;
        if (pendingSync) {
          pendingSync = false;
          pushToServer();
        }
      }
    }

    async function initAdmin() {
      loadSettings();
      await reloadFromServer(true);
    }

    async function reloadFromServer(silent = false) {
      let loaded = false;
      try {
        const res = await fetch(`${SYNC_API}?t=${Date.now()}`, { cache: 'no-store' });
        if (res.ok) {
          db = await res.json();
          loaded = true;
        }
      } catch (e) {}

      if (!loaded) {
        try {
          const res = await fetch('./data.json?t=' + Date.now(), { cache: 'no-store' });
          if (res.ok) {
            db = await res.json();
            loaded = true;
          }
        } catch (e) {}
      }

      if (loaded) {
        db.students = db.students || [];
        db.exams = db.exams || [];
        db.notes = db.notes || [];
        localStorage.setItem(DB_KEY, JSON.stringify(db));
        if (!silent) alert('✅ Server se fresh data load ho gaya!');
      } else if (!silent) {
        alert('Fresh data load nahi ho paya. Local saved data dikhaya ja raha hai.');
      }
      renderAllAdmin();
    }

    function renderAllAdmin() {
      renderStudents(); loadNoticeHW(); renderExams(); renderNotes();
    }

    function switchTab(id, btn) {
      document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
      document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
      document.getElementById('tab-' + id).classList.add('active');
      btn.classList.add('active');
    }

    function updateStats() {
      const list = db.students || [];
      const presentCount = list.filter(s => s.present).length;
      const paidAmt = list.filter(s => s.paid).reduce((a, s) => a + (Number(s.fee) || 0), 0);
      const pendingAmt = list.filter(s => !s.paid).reduce((a, s) => a + (Number(s.fee) || 0), 0);

      document.getElementById('stat-total').textContent = list.length;
      document.getElementById('stat-att').textContent = `${presentCount} / ${list.length}`;
      document.getElementById('stat-paid').textContent = `₹${paidAmt}`;
      document.getElementById('stat-pending').textContent = `₹${pendingAmt}`;
    }

    function addStudent(e) {
      e.preventDefault();
      db.students.unshift({
        id: Date.now(), roll: document.getElementById('s-roll').value.trim(),
        name: document.getElementById('s-name').value.trim(), cls: document.getElementById('s-cls').value,
        phone: document.getElementById('s-phone').value.trim(), fee: Number(document.getElementById('s-fee').value),
        present: true, paid: false, stars: 5, badge: "🌟 Star Student", remark: "Mehnat karte rahein!",
        marks: { hindi: 75, english: 75, math: 75, science: 75, sst: 75 }
      });
      saveDB(); e.target.reset(); document.getElementById('s-fee').value = 500; renderStudents();
    }

    function getFilteredStudents() {
      const q = (document.getElementById('stu-search')?.value || '').trim().toLowerCase();
      const clsFilter = document.getElementById('stu-filter-cls')?.value || 'all';
      const stFilter = document.getElementById('stu-filter-status')?.value || 'all';

      return (db.students || []).filter(s => {
        if (q && !s.name.toLowerCase().includes(q) && !String(s.roll).toLowerCase().includes(q)) return false;
        if (clsFilter !== 'all' && s.cls !== clsFilter) return false;
        if (stFilter === 'present' && !s.present) return false;
        if (stFilter === 'absent' && s.present) return false;
        if (stFilter === 'pending' && s.paid) return false;
        if (stFilter === 'paid' && !s.paid) return false;
        return true;
      });
    }

    function markAllAttendance(status) {
      const targets = getFilteredStudents();
      if (targets.length === 0) return;
      const label = status ? 'Present' : 'Absent';
      if (!confirm(`Kya aap ${targets.length} students ko ek saath ${label} mark karna chahte hain?`)) return;
      const ids = new Set(targets.map(s => s.id));
      db.students.forEach(s => { if (ids.has(s.id)) s.present = status; });
      saveDB(); renderStudents();
    }

    function toggleAtt(id) { const s = db.students.find(x => x.id === id); if (s) { s.present = !s.present; saveDB(); renderStudents(); } }
    function toggleFee(id) { const s = db.students.find(x => x.id === id); if (s) { s.paid = !s.paid; saveDB(); renderStudents(); } }
    function addStar(id, d) { const s = db.students.find(x => x.id === id); if (s) { s.stars = Math.max(0, s.stars + d); saveDB(); renderStudents(); } }
    function delStu(id) { if (confirm('Kya aap is student ko delete karna chahte hain?')) { db.students = db.students.filter(x => x.id !== id); saveDB(); renderStudents(); } }

    function sendFeeWA(id) {
      const s = db.students.find(x => x.id === id);
      const msg = `Namaste! 🙏 Pawan Kumar Nayak Tuition Classes se reminder: *${s.name}* (${s.cls}) ki monthly fees *₹${s.fee}* pending hai. 📞 9031047883`;
      window.open(`https://wa.me/91${s.phone}?text=${encodeURIComponent(msg)}`, '_blank');
    }

    function sendAbsentWA(id) {
      const s = db.students.find(x => x.id === id);
      const msg = `Namaste! 🙏 Pawan Kumar Nayak Tuition Classes se soochna: Aaj *${s.name}* (${s.cls}) tuition class mein *Absent* hai. Kripya dhyan dein. 📞 9031047883`;
      window.open(`https://wa.me/91${s.phone}?text=${encodeURIComponent(msg)}`, '_blank');
    }

    function openEditStu(id) {
      const s = db.students.find(x => x.id === id); if (!s) return;
      document.getElementById('e-id').value = s.id;
      document.getElementById('e-roll').value = s.roll;
      document.getElementById('e-name').value = s.name;
      document.getElementById('e-cls').value = s.cls;
      document.getElementById('e-phone').value = s.phone;
      document.getElementById('e-fee').value = s.fee;
      document.getElementById('edit-modal').style.display = 'flex';
    }
    function closeEditModal() { document.getElementById('edit-modal').style.display = 'none'; }
    function saveEditStu(e) {
      e.preventDefault();
      const id = Number(document.getElementById('e-id').value);
      const s = db.students.find(x => x.id === id);
      if (s) {
        s.roll = document.getElementById('e-roll').value.trim();
        s.name = document.getElementById('e-name').value.trim();
        s.cls = document.getElementById('e-cls').value;
        s.phone = document.getElementById('e-phone').value.trim();
        s.fee = Number(document.getElementById('e-fee').value) || 0;
        saveDB(); closeEditModal(); renderStudents();
      }
    }

    function openMarks(id) {
      const s = db.students.find(x => x.id === id); if (!s) return;
      const m = s.marks || { hindi: 0, english: 0, math: 0, science: 0, sst: 0 };
      document.getElementById('m-stu-id').value = s.id;
      document.getElementById('m-stu-name').textContent = `${s.name} (Roll ${s.roll})`;
      document.getElementById('m-hindi').value = m.hindi; document.getElementById('m-english').value = m.english;
      document.getElementById('m-math').value = m.math; document.getElementById('m-science').value = m.science;
      document.getElementById('m-sst').value = m.sst;
      document.getElementById('m-badge').value = s.badge || '🌟 Star of the Week';
      document.getElementById('m-remark').value = s.remark || '';
      document.getElementById('marks-modal').style.display = 'flex';
    }
    function closeMarksModal() { document.getElementById('marks-modal').style.display = 'none'; }
    function saveStudentMarks() {
      const id = Number(document.getElementById('m-stu-id').value);
      const s = db.students.find(x => x.id === id);
      if (s) {
        s.marks = {
          hindi: Number(document.getElementById('m-hindi').value) || 0,
          english: Number(document.getElementById('m-english').value) || 0,
          math: Number(document.getElementById('m-math').value) || 0,
          science: Number(document.getElementById('m-science').value) || 0,
          sst: Number(document.getElementById('m-sst').value) || 0
        };
        s.badge = document.getElementById('m-badge').value;
        s.remark = document.getElementById('m-remark').value;
        saveDB(true); closeMarksModal();
      }
    }
    function sendMarksWA() {
      const id = Number(document.getElementById('m-stu-id').value);
      const s = db.students.find(x => x.id === id); if (!s) return;
      const h = Number(document.getElementById('m-hindi').value) || 0;
      const e = Number(document.getElementById('m-english').value) || 0;
      const m = Number(document.getElementById('m-math').value) || 0;
      const sc = Number(document.getElementById('m-science').value) || 0;
      const ss = Number(document.getElementById('m-sst').value) || 0;
      const total = h + e + m + sc + ss;
      const pct = ((total / 500) * 100).toFixed(1);
      const remark = document.getElementById('m-remark').value;
      const msg = `📊 *Progress Report — Pawan Kumar Nayak Tuition*\n\n👤 Student: *${s.name}* (${s.cls}, Roll ${s.roll})\n• Hindi: ${h}/100\n• English: ${e}/100\n• Maths: ${m}/100\n• Science: ${sc}/100\n• Social/GK: ${ss}/100\n\n🏆 Total: *${total}/500 (${pct}%)*\n👨‍🏫 Remark: ${remark}`;
      window.open(`https://wa.me/91${s.phone}?text=${encodeURIComponent(msg)}`, '_blank');
    }

    function renderStudents() {
      updateStats();
      const list = getFilteredStudents();
      document.getElementById('admin-student-tbody').innerHTML = list.map(s => `
        <tr>
          <td><strong>${escapeHtml(s.roll)}</strong></td>
          <td><strong>${escapeHtml(s.name)}</strong><br><small style="color:#64748b;">${escapeHtml(s.phone)}</small></td>
          <td>${escapeHtml(s.cls)}</td>
          <td><button class="pill ${s.present ? 'pill-present' : 'pill-absent'}" onclick="toggleAtt(${s.id})">${s.present ? 'Present' : 'Absent'}</button></td>
          <td><button class="pill ${s.paid ? 'pill-paid' : 'pill-pending'}" onclick="toggleFee(${s.id})">${s.paid ? 'Paid' : 'Pending ₹' + s.fee}</button></td>
          <td>
            <button class="btn btn-outline btn-sm" onclick="addStar(${s.id}, -1)">-</button>
            <strong>${s.stars}⭐</strong>
            <button class="btn btn-warning btn-sm" onclick="addStar(${s.id}, 1)">+1</button>
          </td>
          <td style="white-space:nowrap;">
            <button class="btn btn-primary btn-sm" onclick="openMarks(${s.id})">📝 Marks</button>
            <button class="btn btn-outline btn-sm" onclick="openEditStu(${s.id})" title="Edit Details">✏️</button>
            ${!s.paid ? `<button class="btn btn-whatsapp btn-sm" onclick="sendFeeWA(${s.id})">💬 Fee</button>` : ''}
            ${!s.present ? `<button class="btn btn-danger btn-sm" onclick="sendAbsentWA(${s.id})">📩 Absent</button>` : ''}
            <button class="btn btn-outline btn-sm" onclick="delStu(${s.id})" title="Delete">🗑️</button>
          </td>
        </tr>
      `).join('') || '<tr><td colspan="7" style="text-align:center; color:#64748b; padding:18px;">Koi student nahi mila.</td></tr>';
    }

    function loadNoticeHW() {
      document.getElementById('ed-notice').value = db.notice || '';
      document.getElementById('ed-homework').value = db.homework || '';
    }
    function saveNoticeAndHW() {
      db.notice = document.getElementById('ed-notice').value;
      db.homework = document.getElementById('ed-homework').value;
      saveDB(true);
    }

    function addExamQuestion() {
      const title = document.getElementById('ex-title').value.trim() || 'Weekly Test';
      const cls = document.getElementById('ex-cls').value.trim() || 'All Classes';
      const q = document.getElementById('q-text').value.trim();
      const opts = [document.getElementById('q-o1').value.trim(), document.getElementById('q-o2').value.trim(), document.getElementById('q-o3').value.trim(), document.getElementById('q-o4').value.trim()];
      const ans = Number(document.getElementById('q-ans').value);
      if (!q || opts.some(o => !o)) return alert('Sawaal aur chaaron options bharein!');
      if (!db.exams || db.exams.length === 0) db.exams = [{ id: 1, title, cls, questions: [] }];
      db.exams[0].title = title; db.exams[0].cls = cls;
      db.exams[0].questions.push({ q, opts, ans });
      saveDB(true);
      document.getElementById('q-text').value = '';
      ['q-o1', 'q-o2', 'q-o3', 'q-o4'].forEach(id => document.getElementById(id).value = '');
      renderExams();
    }
    function delQuestion(idx) { db.exams[0].questions.splice(idx, 1); saveDB(true); renderExams(); }
    function renderExams() {
      const ex = (db.exams && db.exams[0]) ? db.exams[0] : { title: 'Weekly Practice Test (All Subjects)', cls: 'All Classes', questions: [] };
      if (ex.title) document.getElementById('ex-title').value = ex.title;
      if (ex.cls) document.getElementById('ex-cls').value = ex.cls;
      document.getElementById('admin-exam-list').innerHTML = (ex.questions || []).map((item, i) => `
        <div style="background:#f8fafc; padding:10px; border-radius:8px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; gap:10px;">
          <div><strong>Q${i + 1}. ${escapeHtml(item.q)}</strong><br><small style="color:#166534;">Ans: ${escapeHtml(item.opts[item.ans])}</small></div>
          <button class="btn btn-danger btn-sm" onclick="delQuestion(${i})">Delete</button>
        </div>
      `).join('') || '<p>Koi question nahi hai.</p>';
    }

    function saveNote() {
      const title = document.getElementById('n-title').value.trim();
      const cls = document.getElementById('n-cls').value.trim() || 'All';
      const content = document.getElementById('n-content').value.trim();
      if (!title || !content) return alert('Title aur Notes likhein!');
      db.notes.unshift({ id: Date.now(), title, cls, content });
      saveDB(true);
      renderNotes();
      document.getElementById('qr-title-pv').textContent = title;
      const box = document.getElementById('qrcode-box'); box.innerHTML = '';
      if (typeof QRCode !== 'undefined') new QRCode(box, { text: `${title}\n${content}`, width: 150, height: 150 });
      document.getElementById('n-title').value = '';
      document.getElementById('n-content').value = '';
    }
    function delNote(id) {
      db.notes = (db.notes || []).filter(n => n.id !== id);
      saveDB(true); renderNotes();
    }
    function renderNotes() {
      document.getElementById('admin-notes-list').innerHTML = (db.notes || []).map(n => `
        <div style="background:#f8fafc; padding:10px; border-radius:8px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
          <div><strong>${escapeHtml(n.title)}</strong> <small>(${escapeHtml(n.cls)})</small><br><small style="white-space:pre-line;">${escapeHtml(n.content)}</small></div>
          <button class="btn btn-danger btn-sm" onclick="delNote(${n.id})">Delete</button>
        </div>
      `).join('') || '<p>Koi note nahi hai.</p>';
    }

    function loadSettings() {
      document.getElementById('set-site-url').value = localStorage.getItem(SITE_URL_KEY) || new URL('./', window.location.href).href;
      document.getElementById('set-pin').value = '';
    }
    function saveSettings() {
      localStorage.setItem(SITE_URL_KEY, document.getElementById('set-site-url').value.trim());
      const newPin = document.getElementById('set-pin').value.trim();
      document.getElementById('set-pin').value = '';
      saveDB(true, newPin || null);
      alert(newPin ? '✅ Settings aur Naya PIN save ho gaya!' : '✅ Settings save ho gayi!');
    }

    function copyDataJson() {
      const formatted = JSON.stringify(db, null, 2);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(formatted).then(() => alert('📋 data.json copy ho gaya!'));
      } else {
        prompt('Niche se poora code copy karein:', formatted);
      }
    }

    function downloadDataJson() {
      const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'data.json';
      a.click();
    }

    function publishWhatsAppSync() {
      const baseUrl = localStorage.getItem(SITE_URL_KEY) || new URL('./', window.location.href).href;
      const encoded = toBase64(JSON.stringify(db));
      const syncLink = `${baseUrl}?data=${encodeURIComponent(encoded)}`;
      const msg = `📢 *Pawan Kumar Nayak Tuition Classes*\n\nNaya Result, Homework aur Exam update ho gaya hai! Dekhne ke liye click karein:\n${syncLink}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
    }

    initAdmin();
  </script>
</body>
</html>
