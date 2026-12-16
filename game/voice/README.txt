INTRO VOICE-OVERS (used by the new-game cutscene)
  kid1.mp3  kid: "H..Hello grandma? You there? Can you please come and save me? These people are scary and all around us.. I'm scared"
  goon.mp3  kidnapper (5.2 s clip): "Got one boss!! (laughs) Wait.. are you on a call?"
  kid2.mp3  kid: "Please.. no..."
Since v183 the game plays these exact files from voice/voices.js, a base64 copy of the three mp3 files (window.CN_B64) that is downloaded ONLY when somebody watches the intro (HOW TO > WATCH INTRO).
Before v183 the copy sat inside index.html and made it more than twice as big. The intro speaks with YOUR recordings on every device and host as long as voice/voices.js is next to index.html
(without it the intro still plays, silent, with its subtitles). The browser's built-in computer voice is never used.
To change a recording: replace the mp3 here, then rebuild voices.js from the three files (run this in the folder that contains index.html):
  python3 -c "import base64;f=lambda k:base64.b64encode(open('voice/%s.mp3'%k,'rb').read()).decode();open('voice/voices.js','w').write('window.CN_B64={kid1:\"%s\",goon:\"%s\",kid2:\"%s\"};\n'%(f('kid1'),f('goon'),f('kid2')))"
(subtitle timing is in CN_SUBS / CN_A near the top of the cutscene code).
SHA-256 of the files (voices.js holds exactly these bytes):
  kid1.mp3  d264e5cbd4dfa0418d44c28a7781463df4664e9ba0febf3ba2942ffefc37fa69
  goon.mp3  db9203e702f5dfb3b489e9ec0c28ec90c66cb3d1727de6d7ccfb12a902d1acd8
  kid2.mp3  687364857f2a86d6d71d9c75bded7144e76fbb0dc058afb371976eb1f148fd70
