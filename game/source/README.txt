SOURCE (not needed to play or to upload; the game never loads anything from this folder)
parts/*.js hold the add-ons (v204 and later). Edit a part, or edit ../index.html for the base game, then run build.ps1:
it puts the parts into ../index.html, syntax-checks it and copies the result to index.src.html (do not edit that copy).
Keep this folder if you want to read or change the code; it is safe to delete it before uploading to CrazyGames.
