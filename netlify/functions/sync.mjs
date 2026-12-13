const DEFAULT_REPO = 'testkhetko/pawan-tuition';
const DEFAULT_BRANCH = 'main';

const getEnv = (key) => {
  if (typeof Netlify !== 'undefined' && Netlify.env) {
    const v = Netlify.env.get(key);
    if (v) return v;
  }
  return process.env[key];
};

export default async (req) => {
  const token = (getEnv('GITHUB_TOKEN') || '').trim();
  const repo = (getEnv('GITHUB_REPO') || DEFAULT_REPO).trim();
  const branch = (getEnv('GITHUB_BRANCH') || DEFAULT_BRANCH).trim();
  const envPin = (getEnv('ADMIN_PIN') || '').trim();

  if (!token) {
    return Response.json(
      { error: 'Netlify Environment Variables mein GITHUB_TOKEN set nahi hai.' },
      { status: 500 }
    );
  }

  const apiUrl = `https://api.github.com/repos/${repo}/contents/data.json`;
  const ghHeaders = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/vnd.github+json',
    'User-Agent': 'pawan-tuition-netlify-sync'
  };

  async function readGitHubData() {
    const res = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}&t=${Date.now()}`, {
      headers: ghHeaders,
      cache: 'no-store'
    });
    if (res.status === 404) {
      return { sha: null, data: { updatedAt: '', notice: '', homework: '', students: [], exams: [], notes: [] } };
    }
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `GitHub Read Error (${res.status})`);
    }
    const fileJson = await res.json();
    const rawText = Buffer.from(fileJson.content.replace(/\n/g, ''), 'base64').toString('utf8');
    return { sha: fileJson.sha, data: JSON.parse(rawText) };
  }

  try {
    if (req.method === 'GET') {
      const { data } = await readGitHubData();
      const safeData = { ...data };
      delete safeData.adminPin;
      return Response.json(safeData, {
        headers: { 'Cache-Control': 'no-store' }
      });
    }

    if (req.method === 'POST') {
      const body = await req.json().catch(() => ({}));
      const { action, pin, newPin, db } = body;

      const { sha, data: currentData } = await readGitHubData();
      const expectedPin = String(currentData.adminPin || envPin || '1234');

      if (String(pin || '').trim() !== expectedPin) {
        return Response.json({ error: 'Galat PIN! Access denied.' }, { status: 401 });
      }

      if (action === 'verify') {
        return Response.json({ ok: true });
      }

      if (action === 'save') {
        if (!db || typeof db !== 'object') {
          return Response.json({ error: 'Invalid data payload.' }, { status: 400 });
        }

        const dataToSave = { ...db };
        delete dataToSave.adminPin;

        const cleanNewPin = newPin ? String(newPin).trim() : '';
        if (cleanNewPin) {
          dataToSave.adminPin = cleanNewPin;
        } else if (currentData.adminPin) {
          dataToSave.adminPin = currentData.adminPin;
        }

        const putBody = {
          message: `Auto-update data.json (${dataToSave.updatedAt || 'live'})`,
          content: Buffer.from(JSON.stringify(dataToSave, null, 2), 'utf8').toString('base64'),
          branch
        };
        if (sha) putBody.sha = sha;

        const putRes = await fetch(apiUrl, {
          method: 'PUT',
          headers: { ...ghHeaders, 'Content-Type': 'application/json' },
          body: JSON.stringify(putBody)
        });

        if (!putRes.ok) {
          const err = await putRes.json().catch(() => ({}));
          throw new Error(err.message || `GitHub Save Error (${putRes.status})`);
        }

        return Response.json({ ok: true, updatedAt: dataToSave.updatedAt });
      }

      return Response.json({ error: 'Unknown action' }, { status: 400 });
    }

    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  } catch (err) {
    return Response.json({ error: err.message || 'Server error' }, { status: 500 });
  }
};
