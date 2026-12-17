# Nexwallet invite landing

Premium static invite page — Tribox-style layout, Nexwallet brand.  
EN / اردو · Android download CTA · referral-ready URL (`?ref=` later).

## Local preview

Serve `landing/` on port **8787**:

```bash
node -e "const http=require('http');const fs=require('fs');const path=require('path');const root=__dirname;const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp'};http.createServer((req,res)=>{let u=decodeURIComponent((req.url||'/').split('?')[0]);if(u==='/')u='/index.html';const f=path.normalize(path.join(root,u));if(!f.startsWith(root)){res.writeHead(403);return res.end('forbidden');}fs.readFile(f,(e,data)=>{if(e){res.writeHead(404);return res.end('not found');}res.writeHead(200,{'Content-Type':mime[path.extname(f).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);});}).listen(8787,'0.0.0.0',()=>console.log('http://127.0.0.1:8787'));"
```

Open: `http://127.0.0.1:8787/`

## Render (Phase 1 settings — ready)

| Setting | Value |
|--------|--------|
| Service type | **Static Site** |
| Name | `nexwallet-landing` |
| Root Directory | `landing` (if whole nexwallet repo) **or** `.` (if this folder is the repo) |
| Build Command | *(leave empty)* |
| Publish Directory | `.` |
| Plan | Free |
| Blueprint | `render.yaml` (repo root or this folder) |

### Dashboard steps

1. [dashboard.render.com](https://dashboard.render.com) → **New** → **Static Site**
2. Connect **GitHub** (or GitLab) repo that contains this landing
3. Apply settings from the table above
4. Deploy → copy public URL for client (Phase 2)

### Still later

- Custom domain
- Real APK download URL (replace demo CTA)
- Referral code + backend attribution (`?ref=CODE`)
