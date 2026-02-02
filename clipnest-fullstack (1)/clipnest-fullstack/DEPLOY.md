# 🚀 QUICK DEPLOY GUIDE

## Easiest Way to Deploy (5 minutes)

### Deploy to Render (FREE & RECOMMENDED)

1. **Upload to GitHub**
   - Go to https://github.com/new
   - Create a new repository (name it "clipnest")
   - Upload all files from the saveclip-fullstack folder
   - Commit changes

2. **Deploy on Render**
   - Go to https://render.com
   - Sign up (free)
   - Click "New +" → "Web Service"
   - Connect your GitHub account
   - Select your "clipnest" repository
   - Render will automatically detect the `render.yaml` file
   - Click "Create Web Service" (no manual settings needed!)

3. **Wait 2-3 Minutes**
   - Render will install dependencies and start your server
   - You'll get a URL like: `https://clipnest.onrender.com`
   - Open it and test!

**Done! Your ClipNest is now live! 🎉**

---

## Alternative: Railway (Also FREE)

1. **Upload to GitHub** (same as above)

2. **Deploy on Railway**
   - Go to https://railway.app
   - Sign up with GitHub
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your clipnest repository
   - Railway auto-deploys!
   - Get your URL from the dashboard

---

## Test Your Deployment

Once deployed, test with these:

**YouTube Test**
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```

**Instagram Test** (use any public reel URL)
```
https://www.instagram.com/reel/...
```

---

## Important Notes

⚠️ **Free Tier Limitations**:
- Render: May sleep after 15 min of inactivity (30s wake-up time)
- Railway: 500 hours/month free (plenty for personal use)

✅ **Both services offer**:
- Free SSL (HTTPS)
- Auto-deployment on git push
- Custom domains (optional)

---

## Troubleshooting

**"Application failed to start"**
- Check logs in Render/Railway dashboard
- Ensure all files are uploaded correctly

**"Cannot download video"**
- Make sure the video URL is public
- Try a different video
- Check if video is region-restricted

**"Site is slow"**
- First request may take 30s (free tier cold start)
- Subsequent requests will be fast

---

## Next Steps

After deployment:
1. ✅ Test with different YouTube videos
2. ✅ Test Instagram reels
3. ✅ Share with friends
4. ✅ (Optional) Add custom domain in Render/Railway settings

**Need help?** Check the full README.md for detailed troubleshooting!
