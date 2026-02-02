const express = require('express');
const cors = require('cors');
const ytdl = require('ytdl-core');
const { instagramGetUrl } = require("instagram-url-direct");
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Serve the frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// YouTube download endpoint
app.post('/api/download/youtube', async (req, res) => {
    try {
        const { url, format } = req.body;

        if (!url) {
            return res.status(400).json({ error: 'URL is required' });
        }

        if (!ytdl.validateURL(url)) {
            return res.status(400).json({ error: 'Invalid YouTube URL' });
        }

        const info = await ytdl.getInfo(url);
        const title = info.videoDetails.title.replace(/[^\w\s]/gi, '');

        // Determine quality and type based on format
        let filter, quality, type;
        
        if (format.includes('mp3') || format.includes('m4a') || format.includes('wav')) {
            filter = 'audioonly';
            type = 'audio';
        } else {
            filter = 'videoandaudio';
            type = 'video';
        }

        // Get the appropriate format
        const formats = ytdl.filterFormats(info.formats, filter);
        
        if (formats.length === 0) {
            return res.status(404).json({ error: 'No suitable format found' });
        }

        // Set quality based on requested format
        if (format.includes('1080p')) quality = 'highest';
        else if (format.includes('720p')) quality = 'highestvideo';
        else if (format.includes('480p')) quality = 'highestvideo';
        else if (format.includes('360p')) quality = 'lowestvideo';
        else quality = 'highest';

        // Set response headers
        const extension = format.includes('mp3') ? 'mp3' : 
                         format.includes('m4a') ? 'm4a' : 
                         format.includes('wav') ? 'wav' : 'mp4';
        
        res.setHeader('Content-Disposition', `attachment; filename="${title}.${extension}"`);
        res.setHeader('Content-Type', type === 'audio' ? 'audio/mpeg' : 'video/mp4');

        // Stream the video
        ytdl(url, {
            quality: quality,
            filter: filter
        }).pipe(res);

    } catch (error) {
        console.error('YouTube download error:', error);
        res.status(500).json({ 
            error: 'Failed to download video',
            message: error.message 
        });
    }
});

// Instagram download endpoint
app.post('/api/download/instagram', async (req, res) => {
    try {
        const { url, format } = req.body;

        if (!url) {
            return res.status(400).json({ error: 'URL is required' });
        }

        // Get Instagram media URLs
        const links = await instagramGetUrl(url);
        
        if (!links || !links.url_list || links.url_list.length === 0) {
            return res.status(404).json({ error: 'Could not fetch Instagram media' });
        }

        // Get the highest quality URL
        const mediaUrl = links.url_list[0];

        // Determine if it's a video or image
        const isVideo = mediaUrl.includes('.mp4') || links.type === 'video';
        const extension = format === 'jpg' ? 'jpg' : 
                         format === 'mp3' ? 'mp3' : 'mp4';

        // If user wants audio from video, we'd need ffmpeg (simplified here)
        if (format === 'mp3' && !isVideo) {
            return res.status(400).json({ error: 'Cannot extract audio from images' });
        }

        // Return the direct download URL
        res.json({
            success: true,
            downloadUrl: mediaUrl,
            type: isVideo ? 'video' : 'image',
            message: 'Download link generated'
        });

    } catch (error) {
        console.error('Instagram download error:', error);
        res.status(500).json({ 
            error: 'Failed to fetch Instagram media',
            message: error.message 
        });
    }
});

// Get video info endpoint
app.post('/api/info/youtube', async (req, res) => {
    try {
        const { url } = req.body;

        if (!url || !ytdl.validateURL(url)) {
            return res.status(400).json({ error: 'Invalid YouTube URL' });
        }

        const info = await ytdl.getInfo(url);
        const videoDetails = {
            title: info.videoDetails.title,
            duration: info.videoDetails.lengthSeconds,
            thumbnail: info.videoDetails.thumbnails[0].url,
            author: info.videoDetails.author.name
        };

        res.json(videoDetails);
    } catch (error) {
        console.error('Video info error:', error);
        res.status(500).json({ error: 'Failed to fetch video info' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'ClipNest API is running' });
});

app.listen(PORT, () => {
    console.log(`🚀 ClipNest server running on port ${PORT}`);
});
