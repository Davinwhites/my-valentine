# 🚀 How to Get Your Link (Deploy to GitHub)

Since I can't log into your GitHub account for you, here is the **fastest way** to get your link (less than 2 minutes!).

## Step 1: Create a GitHub Repo
1. Log in to [GitHub.com](https://github.com/).
2. Click the **+** icon in the top right -> **New repository**.
3. Name it: `my-valentine` (or anything you like).
4. Make sure it's **Public**.
5. Click **Create repository**.

## Step 2: Upload Your Files
1. In your new repository, look for the link saying **"uploading an existing file"**.
2. Drag and drop these 3 files from your folder:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `valentine-pic.jpg` (Don't forget her photo!)
3. Click **Commit changes**.

## Step 3: Turn on the Website
1. Go to the **Settings** tab of your repository.
2. On the left sidebar, click **Pages**.
3. Under **Branch**, select **main** (or master) and click **Save**.
4. Wait about 30-60 seconds... refresh the page.
5. You will see your link! It will look like: 
   `https://yourusername.github.io/my-valentine/`

**Send her that link!** 💖

---

## 💡 Pro Tip (Using Git)

I have already initialized the Git repository for you! You just need to connect it to GitHub and push.

1.  Create the **New Repository** on GitHub (as shown above).
2.  Copy the commands GitHub gives you under **"…or push an existing repository from the command line"**.
3.  Run them in your folder:

```bash
git remote add origin https://github.com/YOUR_USERNAME/my-valentine.git
git branch -M main
git push -u origin main
```
