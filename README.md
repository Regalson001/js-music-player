# JavaScript Music Player

An interactive browser music player built with vanilla JavaScript (ES6+), HTML5, and CSS3. It manages playback state, playlist rendering, track navigation, dynamic UI updates, accessibility attributes, and automatic next-song playback when a track finishes.

## Features

- **Playback Controls:** Play, pause, resume from saved playback position, skip to the next track, and return to the previous track.
- **Automatic Track Advancement:** Listens to the HTML5 `audio` element's `ended` event to automatically play the next song and reset the player state when the playlist finishes.
- **Playlist Management:** Dynamically renders songs into the DOM, lets users select any track to play, shuffles the playlist order, and supports removing individual tracks.
- **Live Display & Highlighting:** Updates the active song title and artist in the player display and highlights the active item in the playlist.
- **Accessibility Support:** Uses `aria-current="true"` on the active playlist item, `aria-live="polite"` on the track display region, and dynamic `aria-label` updates on the play button (`Play <Song Title>` when a track is selected, or `Play` when no song is selected).

## Project Structure

```text
js-music-player/
├── index.html
├── styles.css
├── script.js
└── README.md
