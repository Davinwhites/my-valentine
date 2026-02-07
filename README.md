# 💖 Valentine's Day Proposal Program

A fun and interactive Valentine's Day proposal web application with a playful twist!

## ✨ Features

- **Interactive "No" Button**: The "No" button moves to different positions when clicked or hovered, making it nearly impossible to reject! 😄
- **Growing "Yes" Button**: Each time the "No" button moves, the "Yes" button grows bigger, making it more tempting!
- **Dynamic Messages**: The question changes as the user tries to click "No" multiple times, getting more persuasive!
- **Beautiful Celebration Page**: When "Yes" is clicked, a colorful celebration page appears with confetti, floating hearts, and animations
- **Responsive Design**: Works perfectly on both desktop and mobile devices
- **Smooth Animations**: Beautiful gradients, floating hearts, and smooth transitions throughout

## 🎯 How It Works

1. The page asks "Will You Be My Valentine?"
2. Two buttons appear: "Yes" and "No"
3. When the user tries to click or hover over "No", it moves to a random position
4. The "Yes" button grows larger with each attempt to click "No"
5. The question text changes to be more persuasive after several attempts
6. When "Yes" is clicked, a beautiful celebration page appears with her photo!

## 🖼️ Adding Her Photo

**IMPORTANT**: To personalize this for your special someone, you need to add her photo:

1. Get a nice photo of her (square format works best, e.g., 500x500 pixels)
2. Rename the photo to `valentine-pic.jpg`
3. Place it in the `valentine-proposal` folder (same folder as `index.html`)
4. The photo will automatically appear on the celebration page!

**Supported formats**: JPG, JPEG, PNG

## 🚀 How to Run

### Option 1: Double-Click (Simplest)
Just double-click on `index.html` and it will open in your default browser!

### Option 2: Local Server (Recommended)
For the best experience, run it on a local server:

```powershell
# Navigate to the folder
cd "c:\Users\HP\Desktop\KABUZI\valentine-proposal"

# Start a simple HTTP server (if you have Python installed)
python -m http.server 8000

# Or use PHP if installed
php -S localhost:8000

# Or use Node.js if installed
npx http-server -p 8000
```

Then open your browser and go to: `http://localhost:8000`

### Option 3: Share with Her
To send it to her:
1. Upload all files to a free hosting service (like Netlify, Vercel, or GitHub Pages)
2. Send her the link!
3. Or zip the folder and send it to her directly

## 📱 Mobile Support

The application is fully responsive and works great on mobile devices! The "No" button will dodge finger taps just as effectively as mouse clicks! 😂

## 🎨 Customization

### Change Colors
Edit `styles.css` and modify the gradient colors in:
- `.container` - Background gradient of the proposal page
- `.celebration-page` - Background gradient of the celebration page
- `.yes-btn` - Yes button colors
- `.no-btn` - No button colors

### Change Text
Edit `index.html` to change:
- The main question
- The subtitle
- The celebration messages
- Button text

### Adjust Behavior
Edit `script.js` to change:
- How far the "No" button moves
- How much the "Yes" button grows
- When the question text changes
- Animation speeds

## 💡 Tips

- Make sure to add her photo before sharing!
- Test it yourself first to see the fun interactions
- The "No" button becomes harder to click as it moves more
- After 10+ attempts to click "No", the message gets really persuasive! 😂

## 🎉 What Happens When She Clicks Yes?

A beautiful celebration page appears with:
- Animated confetti falling from the top
- A color-shifting gradient background
- Her photo in an elegant frame
- Floating hearts with animations
- A sweet message about Valentine's Day

## 📝 Files Included

- `index.html` - Main HTML structure
- `styles.css` - All styling and animations
- `script.js` - Interactive functionality
- `README.md` - This file
- `valentine-pic.jpg` - **YOU NEED TO ADD THIS!**

## ❤️ Good Luck!

May your Valentine's Day proposal be successful! 💕✨

---

Created with love for your special someone! 💖
