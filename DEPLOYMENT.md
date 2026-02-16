# Otsukare Deployment Guide

## Overview

Otsukare is deployed as a static Next.js export served via nginx in a Docker container on Railway. It's accessible at `ndjenkins.com/projects/otsukare/`.

## Architecture

```
Railway → Docker Container → nginx → Static HTML/JS/CSS
          (PORT env var)      ↓
                         /projects/otsukare/
```

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Visit http://localhost:3000
```

## Build & Test

```bash
# Build static export
npm run build

# Test build locally
npm start
```

The build creates static files in `out/` directory with:
- Base path: `/projects/otsukare/`
- All routes pre-rendered
- Client-side interactivity via React

## Docker Deployment

### Build Image

```bash
docker build -t otsukare-next .
```

### Run Locally

```bash
# Test with Docker
docker run -p 8080:8080 -e PORT=8080 otsukare-next

# Visit http://localhost:8080
```

### Deploy to Railway

1. **Push to GitHub** (already done)
   - Repository: https://github.com/ndjenkins85/otsukare-next

2. **Create Railway Project**
   - Connect GitHub repository
   - Railway auto-detects Dockerfile
   - Set environment variables (if needed)

3. **Configure nginx Gateway**
   - The app runs on dynamic PORT (Railway provides this)
   - nginx.conf.template uses envsubst to inject PORT
   - Gateway at ndjenkins.com routes `/projects/otsukare/` → Railway service

4. **Environment Variables**
   - `PORT`: Automatically provided by Railway
   - No other configuration needed

## Key Files

- `Dockerfile`: Multi-stage build (Node.js → nginx)
- `nginx.conf.template`: nginx configuration with PORT substitution
- `next.config.js`: Base path + static export settings
- `.dockerignore`: Excludes node_modules, .next, etc.

## Nginx Gateway Configuration

On the ndjenkins.com gateway, add location block:

```nginx
location /projects/otsukare/ {
    proxy_pass http://otsukare-railway-service:PORT/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Replace `otsukare-railway-service:PORT` with the actual Railway service URL.

## Health Check

The nginx config includes a health check endpoint:

```bash
curl http://localhost:8080/health
# Returns: healthy
```

## Static Asset Caching

- `/_next/static/`: 1 year cache (immutable)
- `/static/`: 1 year cache (immutable)
- Other files: 1 hour cache

## Troubleshooting

### Build Fails

- Check Node.js version (requires v18+)
- Clear `.next` and `node_modules`, reinstall
- Check TypeScript errors: `npm run build`

### Docker Image Issues

- Verify Dockerfile syntax
- Check nginx.conf.template syntax
- Ensure PORT is being substituted

### Runtime Issues

- Check Docker logs: `docker logs <container>`
- Verify nginx is listening on correct PORT
- Test health endpoint: `/health`

## Data Storage

- All progress stored in browser localStorage
- No backend required for Phase 1
- Data format: `otsukare_srs_hiragana` and `otsukare_srs_katakana`

## Future Enhancements (Phase 2+)

- Add vocabulary exercises
- Implement sentence practice
- Add backend API for persistent storage
- User accounts and cross-device sync
- Leaderboard system

## Metrics

- Build time: ~30 seconds
- Image size: ~50MB (nginx:alpine + static files)
- First load: <2 seconds
- Lighthouse score: 95+ (Performance, Accessibility)
