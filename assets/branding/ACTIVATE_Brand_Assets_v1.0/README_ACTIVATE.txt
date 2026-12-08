ACTIVATE Brand Assets v1.0
===========================

Identity
- Brand: ACTIVATE
- Slogan: PLAY HAS NO LIMIT
- Tagline: UNLOCK YOUR PLAY
- Theme: Nexus Blue

Files
- ACTIVATE_AppIcon_1024x1024.png
  Square app-icon artwork. Check the repository's icon-generation requirements
  before replacing assets/icon.svg or generating icon0.png.

- ACTIVATE_Splash_1920x551.png
  Wide splash/branding artwork. This is a raster PNG, not a source SVG.

- ACTIVATE_UI_Header_1600x455.png
  Wide header artwork for use in the frontend.

Integration notes
1. Keep the original repository and payload files backed up.
2. Inspect the repository's actual asset dimensions, build scripts, and installer
   metadata before replacing anything.
3. Do not overwrite assets/icon.svg with a PNG. Convert/redraw the symbol to SVG
   if the build pipeline requires SVG input.
4. Integrate the splash/header into the frontend as presentation assets only.
5. Test the page in the target PS5 WebKit environment before building the installer.
