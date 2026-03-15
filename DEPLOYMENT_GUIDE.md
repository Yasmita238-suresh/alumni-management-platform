# Deployment Guide - Alumni Management Platform

## Deployment Options

### Option 1: Heroku (Recommended for Beginners)
### Option 2: Vercel (Frontend) + Render (Backend)
### Option 3: AWS/DigitalOcean/VPS

---

## Option 1: Heroku Deployment

### Prerequisites
- Heroku account (free tier available)
- Heroku CLI installed
- Git repository

### Step 1: Prepare for Deployment

1. Update `server/index.js` to serve static files in production:

```javascript
// Add after routes
if (process.env.NODE_ENV === 'production') {
  const path = require('path');
  app.use(express.static(path.join(__dirname, '../client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/build/index.html'));
  });
}
```

2. Update `package.json` scripts:

```json
{
  "scripts": {
    "start": "node server/index.js",
    "server": "nodemon server/index.js",
    "client": "cd client && npm start",
    "dev": "concurrently \"npm run server\" \"npm run client\"",
    "heroku-postbuild": "cd client && npm install && npm run build"
  }
}
```

### Step 2: Create Heroku App

```bash
# Login to Heroku
heroku login

# Create new app
heroku create alumni-platform-app

# Add MongoDB addon (or use MongoDB Atlas)
heroku addons:create mongolab:sandbox
```

### Step 3: Set Environment Variables

```bash
heroku config:set JWT_SECRET=your_super_secret_key_here
heroku config:set NODE_ENV=production

# If using MongoDB Atlas instead of Heroku addon
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
```

### Step 4: Deploy

```bash
# Add Heroku remote (if not already added)
heroku git:remote -a alumni-platform-app

# Deploy
git add .
git commit -m "Prepare for Heroku deployment"
git push heroku main

# Open app
heroku open
```

### Step 5: Monitor

```bash
# View logs
heroku logs --tail

# Check app status
heroku ps
```

---

## Option 2: Vercel + Render

### Frontend (Vercel)

1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Configure:
   - Framework: Create React App
   - Root Directory: `client`
   - Build Command: `npm run build`
   - Output Directory: `build`
5. Add environment variable:
   - `REACT_APP_API_URL`: Your backend URL
6. Deploy

### Backend (Render)

1. Go to [Render](https://render.com)
2. Create new Web Service
3. Connect your repository
4. Configure:
   - Name: alumni-platform-api
   - Environment: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Root Directory: Leave empty
5. Add environment variables:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
   - `PORT=5000`
6. Deploy

### Update CORS

Update `server/index.js`:

```javascript
const cors = require('cors');

const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? 'https://your-vercel-app.vercel.app'
    : 'http://localhost:3000',
  credentials: true
};

app.use(cors(corsOptions));
```

---

## Option 3: VPS Deployment (DigitalOcean/AWS)

### Prerequisites
- VPS with Ubuntu 20.04+
- Domain name (optional)
- SSH access

### Step 1: Server Setup

```bash
# SSH into server
ssh root@your_server_ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Install PM2
npm install -g pm2

# Install Nginx
apt install -y nginx

# Install certbot for SSL
apt install -y certbot python3-certbot-nginx
```

### Step 2: Clone and Setup Application

```bash
# Clone repository
cd /var/www
git clone https://github.com/yourusername/alumni-platform.git
cd alumni-platform

# Install dependencies
npm install
cd client && npm install && npm run build
cd ..

# Create .env file
nano .env
# Add your environment variables
```

### Step 3: Configure PM2

```bash
# Start application with PM2
pm2 start server/index.js --name alumni-platform

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

### Step 4: Configure Nginx

```bash
# Create Nginx configuration
nano /etc/nginx/sites-available/alumni-platform
```

Add configuration:

```nginx
server {
    listen 80;
    server_name your_domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:

```bash
ln -s /etc/nginx/sites-available/alumni-platform /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

### Step 5: Setup SSL (Optional but Recommended)

```bash
certbot --nginx -d your_domain.com
```

### Step 6: Setup Firewall

```bash
ufw allow 'Nginx Full'
ufw allow OpenSSH
ufw enable
```

---

## MongoDB Atlas Setup (All Options)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Create database user
4. Whitelist IP addresses:
   - For Heroku: Add `0.0.0.0/0` (all IPs)
   - For VPS: Add your server IP
   - For development: Add your local IP
5. Get connection string
6. Replace `<password>` with your database password
7. Add to environment variables

---

## Environment Variables Checklist

Ensure these are set in production:

- ✅ `MONGODB_URI` - MongoDB connection string
- ✅ `JWT_SECRET` - Strong secret key (32+ characters)
- ✅ `NODE_ENV=production`
- ✅ `PORT` - Server port (usually 5000)

---

## Post-Deployment Checklist

- [ ] Test user registration
- [ ] Test user login
- [ ] Test all three role dashboards
- [ ] Test API endpoints
- [ ] Verify database connections
- [ ] Check error logging
- [ ] Test responsive design on mobile
- [ ] Verify SSL certificate (if applicable)
- [ ] Test CORS configuration
- [ ] Monitor server logs
- [ ] Setup backup strategy for database
- [ ] Configure monitoring (e.g., UptimeRobot)

---

## Monitoring & Maintenance

### Heroku

```bash
# View logs
heroku logs --tail

# Restart app
heroku restart

# Check dyno status
heroku ps

# Scale dynos
heroku ps:scale web=1
```

### PM2 (VPS)

```bash
# View logs
pm2 logs alumni-platform

# Restart app
pm2 restart alumni-platform

# Monitor
pm2 monit

# View status
pm2 status
```

### Database Backups

#### MongoDB Atlas
- Enable automatic backups in Atlas dashboard
- Configure backup schedule
- Test restore process

#### Manual Backup
```bash
mongodump --uri="your_mongodb_uri" --out=/backup/directory
```

---

## Troubleshooting

### Issue: App crashes on startup
**Solution:** Check logs for errors, verify environment variables

### Issue: Database connection fails
**Solution:** 
- Verify MONGODB_URI is correct
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

### Issue: CORS errors
**Solution:** Update CORS configuration to include production domain

### Issue: 502 Bad Gateway (Nginx)
**Solution:**
- Check if Node.js app is running: `pm2 status`
- Verify port configuration
- Check Nginx error logs: `tail -f /var/log/nginx/error.log`

### Issue: SSL certificate errors
**Solution:** Renew certificate: `certbot renew`

---

## Scaling Considerations

### Horizontal Scaling
- Use load balancer (Nginx, AWS ELB)
- Deploy multiple instances
- Use Redis for session management

### Database Scaling
- Enable MongoDB Atlas auto-scaling
- Add read replicas
- Implement caching (Redis)

### CDN
- Use Cloudflare or AWS CloudFront
- Cache static assets
- Optimize images

---

## Security Best Practices

1. ✅ Use HTTPS (SSL/TLS)
2. ✅ Set strong JWT_SECRET
3. ✅ Enable rate limiting
4. ✅ Implement CSRF protection
5. ✅ Keep dependencies updated
6. ✅ Use environment variables for secrets
7. ✅ Enable MongoDB authentication
8. ✅ Regular security audits: `npm audit`
9. ✅ Implement logging and monitoring
10. ✅ Regular backups

---

## Cost Estimates

### Free Tier Options
- **Heroku**: Free (with limitations)
- **Vercel**: Free for frontend
- **Render**: Free tier available
- **MongoDB Atlas**: Free tier (512MB)

### Paid Options
- **Heroku**: $7/month (Hobby dyno)
- **DigitalOcean**: $5/month (basic droplet)
- **AWS**: Variable (typically $10-20/month for small app)
- **MongoDB Atlas**: $9/month (Shared cluster)

---

## Support & Resources

- [Heroku Documentation](https://devcenter.heroku.com/)
- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [PM2 Documentation](https://pm2.keymetrics.io/docs/)
- [Nginx Documentation](https://nginx.org/en/docs/)
