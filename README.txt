THRIFT STORE STARTER — HOW TO USE

1) Open locally (no coding needed)
---------------------------------
- Double-click index.html to open in your browser. That's it.
- Click the store name on top to rename (it's editable).
- Edit products in script.js → PRODUCTS array (name, price, size, image URL).
- Set your WhatsApp number in script.js → WHATSAPP_NUMBER as country code + number (e.g., 919876543210).

2) Deploy online (free options)
-------------------------------
A) Netlify (easiest)
   - Go to https://app.netlify.com/ → "Add new site" → "Deploy manually".
   - Drag & drop the folder you unzipped.
   - Netlify gives you a live URL you can share. Add a custom domain if you have one.

B) GitHub Pages
   - Create a GitHub account, make a new repository.
   - Upload all files (index.html, style.css, script.js).
   - Settings → Pages → Build & deployment → Deploy from "main" branch, folder "/ (root)".
   - Wait for the link to appear under Pages.

3) Customize
------------
- Change colors in style.css (the :root color variables).
- Replace product photos: use your own image URLs, or host images on Cloudinary/Imgur/Google Drive (public).
- Add sizes/filters: extend PRODUCTS objects in script.js and adjust UI if needed.

4) Payments
-----------
- This starter uses WhatsApp to confirm orders (popular for thrift). You can share UPI/QR once they DM.
- When ready for online payments, add Razorpay Payment Links or a checkout form on a new page.

Good luck! ♻️
