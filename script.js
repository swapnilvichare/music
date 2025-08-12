const API_BASE = "https://saavn.dev/api";
const searchInput = document.getElementById("searchInput");
const songsContainer = document.getElementById("songsContainer");
const audioPlayer = document.getElementById("audioPlayer");
const nowPlaying = document.getElementById("nowPlaying");
const toggleDarkMode = document.getElementById("toggleDarkMode");

searchInput.addEventListener("keyup", async (e) => {
  if (e.key === "Enter") {
    const query = searchInput.value.trim();
    if (!query) return;
    songsContainer.innerHTML = "<p>Searching...</p>";

    const res = await fetch(`${API_BASE}/search/songs?query=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (!data.data?.results.length) {
      songsContainer.innerHTML = "<p>No songs found.</p>";
      return;
    }

    renderSongs(data.data.results);
  }
});

function renderSongs(songs) {
  songsContainer.innerHTML = "";
  songs.forEach(song => {
    const div = document.createElement("div");
    div.className = "song";
    div.innerHTML = `
      <img src="${song.image[2].link}" />
      <div>
        <strong>${song.name}</strong><br/>
        <small>${song.primaryArtists}</small>
      </div>
    `;
    div.onclick = () => playSong(song.id, song.name);
    songsContainer.appendChild(div);
  });
}

async function playSong(id, title) {
  const res = await fetch(`${API_BASE}/songs?id=${id}`);
  const data = await res.json();
  const song = data.data[0];
  const url = song.downloadUrl[song.downloadUrl.length - 1].link;
  audioPlayer.src = url;
  audioPlayer.play();
  nowPlaying.textContent = `Now Playing: ${title}`;
}

// Dark mode toggle
toggleDarkMode.onclick = () => {
  document.body.classList.toggle("dark");
};
