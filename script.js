// --- CẤU HÌNH BAN ĐẦU ---
let pass = "";
const correctPass = "16032025"; 
const maxLength = 8;
let typingTimer;

const myPlaylist = [
    { title: "Nơi Này Có Anh", artist: "SƠN TÙNG M-TP", cover: "image/z7584435746371_ef088e392026f7936f7c0fecc89497d9.jpg", src: "acess/[Speed up song] Nơi này có anh sped up [q3UKVsuO84c].mp3" },
    { title: "11 giờ 11 Phút", artist: "MiiNa x RIN9 x DREAMeR", cover: "image/z7584336007801_602033becc7e10f9552a318a49e56122.jpg", src: "acess/11 giờ 11 phút - sped up [DKSuAfUOpHE].mp3" },
    { title: "Anh Sẽ Cho Mình", artist: "Khải x Sơn Bùi", cover: "image/z7584336008321_fe4a99d83657758efc7f880459720e89.jpg", src: "./acess/Anh Sẽ Cho Mình (mp3cut.net).mp3" }
];

const puzzleImages = [
    "./acess/z7584304439461_76261b9b60f1aa9079b6a53fd48c55ae.jpg",
    "./acess/z7584304436589_ece68543b3df91ca76dafab76a9310f4.jpg",
    "./acess/z7584304440834_0f7f99db5c3c4f27bcd3197a0321e63d.jpg",
    "./acess/z7584304515624_d0bcb2f8cadad0334773d90a3bec25ac.jpg"
];

let currentPuzzleImage = "";
const pieceCount = 4;
let selectedPiece = null;

// --- ĐỒNG HỒ & MẬT KHẨU ---
function updateClock() {
    const now = new Date();
    const timeDisplay = document.getElementById('real-time');
    if(timeDisplay) {
        timeDisplay.innerText = now.getHours().toString().padStart(2, '0') + ":" + 
                                now.getMinutes().toString().padStart(2, '0');
    }
}
setInterval(updateClock, 1000);
updateClock();

function press(num) {
    if (pass.length < maxLength) {
        pass += num;
        updateDots();
        if (pass.length === maxLength) {
            if (pass === correctPass) unlockPhone();
            else { setTimeout(() => { alert("Sai ngày rồi em bé!"); del(); }, 200); }
        }
    }
}
function del() { pass = ""; updateDots(); }
function updateDots() {
    const dots = document.querySelectorAll('#pass-dots span');
    dots.forEach((dot, i) => dot.classList.toggle('filled', i < pass.length));
}

function unlockPhone() {
    document.getElementById('lock-screen').classList.remove('active');
    document.getElementById('main-menu').classList.add('active');
    renderPlaylist();
    // Tự động phát bài đầu tiên nếu trình duyệt cho phép
    const music = document.getElementById('bg-music');
    music.src = myPlaylist[0].src;
    music.play().catch(() => console.log("Cần tương tác để phát nhạc"));
}

// --- ĐIỀU HƯỚNG TAB ---
function openTab(tab) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('tab-' + tab).classList.add('active');
    if(tab === 'letter') startTypingLetter();
    if(tab === 'gift') initPuzzleGame();
}
function goHome() {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('main-menu').classList.add('active');
}

// --- THƯ TAY ---
function startTypingLetter() {
    const textElement = document.getElementById('typing-text');
    textElement.innerHTML = "";
    clearTimeout(typingTimer);
    const message = "Gửi em bé của anh,\n\nSắp tới là ngày 8/3 và cũng là ngày kỉ niệm 1 năm yêu nhau của chúng mình. Anh muốn làm một món quà nho nhỏ gửi tặng đến em bé.\n\nAnh chúc em bé luôn hạnh phúc, vui vẻ và mãi yêu anh. ❤️";
    let i = 0;
    function type() {
        if (i < message.length) {
            textElement.innerHTML += message.charAt(i);
            i++;
            typingTimer = setTimeout(type, 70);
        }
    }
    type();
}

// --- GAME GHÉP HÌNH ---
function initPuzzleGame() {
    currentPuzzleImage = puzzleImages[Math.floor(Math.random() * puzzleImages.length)];
    document.getElementById("success-img-display").src = currentPuzzleImage;
    createBoard();
    createPieces();
    updateProgress();
}

function createBoard() {
    const board = document.getElementById("puzzle-board");
    board.innerHTML = "";
    for (let i = 0; i < 16; i++) {
        const slot = document.createElement("div");
        slot.className = "slot";
        slot.dataset.index = i;
        slot.onclick = () => handleSlotClick(slot);
        board.appendChild(slot);
    }
}

function createPieces() {
    const container = document.getElementById("pieces-container");
    container.innerHTML = "";
    let indices = [...Array(16).keys()].sort(() => Math.random() - 0.5);
    indices.forEach(i => {
        const piece = document.createElement("div");
        piece.className = "piece";
        piece.dataset.index = i;
        piece.style.backgroundImage = `url(${currentPuzzleImage})`;
        piece.style.backgroundSize = "200px 200px";
        piece.style.backgroundPosition = `-${(i % 4) * 50}px -${Math.floor(i / 4) * 50}px`;
        piece.onclick = (e) => {
            e.stopPropagation();
            if (selectedPiece) selectedPiece.classList.remove("selected");
            selectedPiece = piece;
            piece.classList.add("selected");
        };
        container.appendChild(piece);
    });
}

function handleSlotClick(slot) {
    if (!selectedPiece) return;
    const existingPiece = slot.firstElementChild;
    if (existingPiece) {
        const currentParent = selectedPiece.parentElement;
        currentParent.appendChild(existingPiece);
    }
    slot.appendChild(selectedPiece);
    selectedPiece.classList.remove("selected");
    selectedPiece = null;
    updateProgress();
    checkWin();
}

function updateProgress() {
    let correct = 0;
    document.querySelectorAll(".slot").forEach((s, i) => {
        if (s.firstElementChild && s.firstElementChild.dataset.index == i) correct++;
    });
    const percent = Math.round((correct / 16) * 100);
    document.getElementById("progress-fill").style.width = percent + "%";
    document.getElementById("progress-text").innerText = percent + "%";
}

function checkWin() {
    let correct = 0;
    document.querySelectorAll(".slot").forEach((s, i) => {
        if (s.firstElementChild && s.firstElementChild.dataset.index == i) correct++;
    });
    if (correct === 16) {
        setTimeout(() => document.getElementById("success-animation").classList.add("show"), 800);
    }
}

function closeSuccessModal() {
    document.getElementById("success-animation").classList.remove("show");
    goHome();
}

// --- MUSIC PLAYER ---
function renderPlaylist() {
    const list = document.getElementById('playlist-list');
    list.innerHTML = "";
    myPlaylist.forEach((song, index) => {
        const item = document.createElement('div');
        item.className = "song-item";
        item.innerHTML = `<img src="${song.cover}"><div class="song-details"><p><b>${song.title}</b></p><p>${song.artist}</p></div>`;
        item.onclick = () => {
            const audio = document.getElementById('bg-music');
            audio.src = song.src;
            audio.play();
            document.getElementById('display-name').innerText = song.title;
            document.getElementById('display-artist').innerText = song.artist;
            document.getElementById('current-disk').src = song.cover;
        };
        list.appendChild(item);
    });
}

function togglePlay() {
    const music = document.getElementById('bg-music');
    music.paused ? music.play() : music.pause();
    document.getElementById('play-pause-v2').innerText = music.paused ? "▶" : "⏸";
}

// --- GALLERY & ZOOM ---
function scrollGallery(dir) {
    document.getElementById('gallery-slider').scrollBy({ left: dir * 255, behavior: 'smooth' });
}
function zoomImage(img) {
    const overlay = document.getElementById('image-zoom-overlay');
    document.getElementById('zoomed-img').src = img.src;
    overlay.classList.add('active');
}
function closeZoom() { document.getElementById('image-zoom-overlay').classList.remove('active'); }

// --- TIM BAY NỀN ---
function createHeart() {
    const container = document.getElementById('bg-heart-container');
    const heart = document.createElement('span');
    heart.innerHTML = "❤";
    heart.className = 'floating-heart';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 10 + 15) + "px";
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 600);