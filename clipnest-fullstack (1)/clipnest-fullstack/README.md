# ClipNest - Full-Stack Video Downloader

A fully functional video downloader for YouTube and Instagram with a modern web interface and Node.js backend.

## 🚀 Features

- ✅ **YouTube Downloads**: Multiple quality options (1080p, 720p, 480p, 360p)
- ✅ **Audio Extraction**: MP3, M4A, WAV formats
- ✅ **Instagram Downloads**: Reels, videos, stories, and images
- ✅ **Real-time Download**: Direct streaming from server to browser
- ✅ **Modern UI**: Gradient design with smooth animations
- ✅ **Responsive**: Works on all devices

## 📋 Prerequisites

- Node.js 14 or higher
- npm or yarn package manager

## 🔧 Local Setup

1. **Install Dependencies**
```bash
npm install
```

2. **Run the Server**
```bash
npm start
```

3. **Access the App**
Open your browser and go to: `http://localhost:3000`

## 🌐 Deployment Options

### Option 1: Deploy to Render (Recommended - FREE)

Render offers free hosting for Node.js applications.

1. **Create a Render Account**
   - Go to https://render.com and sign up

2. **Create New Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository (or use "Deploy from Git URL")

3. **Configure Settings**
   - **Name**: saveclip
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

4. **Deploy**
   - Click "Create Web Service"
   - Render will automatically build and deploy your app
   - You'll get a URL like: `https://saveclip.onrender.com`

**Note**: Free tier may have cold starts (15-30 seconds delay after inactivity)

### Option 2: Deploy to Railway (FREE)

1. **Create Railway Account**
   - Go to https://railway.app and sign up

2. **Deploy from GitHub**
   - Click "New Project" → "Deploy from GitHub"
   - Select your repository
   - Railway auto-detects Node.js and deploys

3. **Get Your URL**
   - Railway generates a URL like: `https://saveclip-production.up.railway.app`

### Option 3: Deploy to Heroku

1. **Install Heroku CLI**
```bash
npm install -g heroku
```

2. **Login and Create App**
```bash
heroku login
heroku create saveclip-app
```

3. **Deploy**
```bash
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

### Option 4: Deploy to Vercel (Serverless)

**Note**: Vercel is primarily for serverless functions. For streaming video downloads, Render or Railway is better.

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel
```

## 📱 How It Works

### Backend (server.js)
- **Express Server**: Handles HTTP requests
- **ytdl-core**: Downloads YouTube videos in various qualities
- **instagram-url-direct**: Fetches Instagram media URLs
- **Stream Processing**: Streams video data directly to client

### Frontend (public/index.html)
- **Vanilla JavaScript**: No framework dependencies
- **Fetch API**: Communicates with backend
- **Blob Downloads**: Handles file downloads in browser
- **Responsive Design**: Works on mobile and desktop

## 🔒 Important Notes

### Legal Compliance
- **YouTube**: Downloading may violate YouTube's Terms of Service
- **Instagram**: Respect privacy settings and copyright
- **Use Responsibly**: Only download content you have permission to download
- **Fair Use**: Consider fair use laws in your jurisdiction

### Technical Limitations
- **Rate Limits**: Some platforms may block excessive requests
- **Quality**: Available qualities depend on the source video
- **Size Limits**: Large files may take time to process
- **Instagram**: Some private accounts may not be accessible

## 🐛 Troubleshooting

### "Failed to download video"
- Check if the URL is valid and accessible
- Try a different quality/format
- The video might be age-restricted or private

### "Invalid URL"
- Ensure you're using the correct platform tab
- YouTube URLs should contain `youtube.com` or `youtu.be`
- Instagram URLs should contain `instagram.com`

### Server Not Starting
```bash
# Check if port 3000 is already in use
lsof -i :3000

# Kill the process
kill -9 <PID>
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📦 Project Structure

```
saveclip-fullstack/
├── server.js           # Backend Express server
├── package.json        # Dependencies and scripts
├── public/            
│   └── index.html      # Frontend interface
├── .gitignore         
└── README.md          
```

## 🔄 Updating After Deployment

### For Render/Railway
- Just push changes to your GitHub repository
- The service will auto-deploy

### For Heroku
```bash
git add .
git commit -m "Update message"
git push heroku main
```

## 🎨 Customization

### Change Colors
Edit CSS variables in `public/index.html`:
```css
:root {
    --primary: #6366f1;
    --secondary: #ec4899;
    --accent: #14b8a6;
}
```

### Add More Formats
Edit the `formats` object in `public/index.html`

### Modify Download Logic
Update `server.js` endpoints for custom behavior

## 📊 Performance

- **YouTube 1080p**: ~30-60 seconds for 5-minute video
- **YouTube Audio (MP3)**: ~10-20 seconds for 5-minute video
- **Instagram Reel**: ~5-10 seconds
- **Server Response**: <2 seconds to start streaming

## 🤝 Contributing

Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📄 License

MIT License - Free to use and modify

## ⚠️ Disclaimer

This tool is for educational purposes. Users are responsible for complying with applicable laws and terms of service of content platforms. The developers assume no liability for misuse.

---

**Created with ClipNest © 2026**

## 🆘 Need Help?

If you encounter issues:
1. Check the troubleshooting section above
2. Ensure all dependencies are installed
3. Verify Node.js version (14+)
4. Check server logs for error messages

Happy downloading! 🎉
