#!/bin/sh
# Starts a tiny local web server (no browser caching) and opens the game. Needs Python 3.
cd "$(dirname "$0")"
PORT=8080
( sleep 1; (xdg-open "http://localhost:$PORT" || open "http://localhost:$PORT") >/dev/null 2>&1 ) &
python3 serve.py $PORT
