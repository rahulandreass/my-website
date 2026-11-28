// ===== FIX UNLOCK: LOGIN DITARUH PALING ATAS BIAR GAK KE-BLOCK ERROR LAIN =====
const app = document.getElementById("app");
const viewer = document.getElementById("imageViewer");
const viewerImage = document.getElementById("viewerImage");
const viewerCaption = document.getElementById("viewerCaption");
let currentImages = []; let currentIndex = 0;

// ===== GAME STATE - PINDAH KE ATAS BIAR RENDERPAGE GAK ERROR TDZ =====
let gameMode = 'onet';
let onetLevel = 'easy';
let onetCols = 4, onetRows = 4, onetBoard = [], onetSelected = -1, onetMoves = 0, onetTimer = null, onetSeconds = 0;
let puzzleTiles = [1,2,3,4,5,6,7,8,0], puzzleMoves = 0;
function stopGameTimer(){ try{ if(onetTimer) clearInterval(onetTimer); }catch(e){} }

// ===== TONTONAN - AUTO LOGIN TERSIMPAN =====
function getViewerUser(){ try{ return localStorage.getItem("rahulViewer") || ""; }catch(e){ return ""; } }
function saveViewerUser(name){ try{ localStorage.setItem("rahulViewer", name); }catch(e){} }
(function autoLoginViewer(){
  const saved = getViewerUser();
  const ls = document.getElementById("loginScreen");
  if(saved && ls){ setTimeout(()=>{ ls.classList.add("hide"); ls.style.pointerEvents="none"; document.body.style.overflow="auto"; }, 600); }
})();

// ===== LOGIN - PALING ATAS, LANGSUNG AKTIF =====
const loginScreen=document.getElementById("loginScreen");
const loginForm=document.getElementById("loginForm");
const loverPassword=document.getElementById("loverPassword");
const loginError=document.getElementById("loginError");
const loginButton=document.querySelector(".login-button");
const loadingScreen=document.getElementById("loadingScreen");
const lockAnimation=document.getElementById("lockAnimation");
const loadingTitle=document.getElementById("loadingTitle");
const loadingDescription=document.getElementById("loadingDescription");
const loadingProgress=document.querySelector(".loading-progress");
const correctAnswers=["rahul andreas","rahul","auna","akame","andreas","andreass","murasaki","dena","harsifan","wa dena","dena"];
function startUnlockAnimation(){
  if(!loadingScreen) return;
  loadingScreen.classList.add("active");
  if(loadingTitle) loadingTitle.textContent="VERIFYING ACCESS";
  if(loadingDescription) loadingDescription.textContent="SEDANG DI CEK...";
  if(loadingProgress){ loadingProgress.style.transition="none"; loadingProgress.style.width="0%"; setTimeout(()=>{ loadingProgress.style.transition="width 3s linear"; loadingProgress.style.width="100%"; },100); }
  setTimeout(()=>{ if(loadingTitle) loadingTitle.textContent="ACCESS GRANTED"; if(loadingDescription) loadingDescription.textContent="APAKAH BENARRRRRRRR????"; },1600);
  setTimeout(()=>{ lockAnimation?.classList.add("unlocked"); if(loadingTitle) loadingTitle.textContent="UNLOCKING..."; if(loadingDescription) loadingDescription.textContent="Hello Bao-Bao ♡"; },3000);
  setTimeout(()=>{ if(loadingTitle) loadingTitle.textContent="WELCOME!"; loginScreen?.classList.add("hide"); loadingScreen.classList.remove("active"); document.body.style.overflow="auto"; if(loginScreen) loginScreen.style.pointerEvents="none"; },4200);
}
loginForm?.addEventListener("submit", e=>{
  e.preventDefault();
  const a = loverPassword.value.trim().toLowerCase().replace(/\s+/g," ");
  if(correctAnswers.includes(a)){
    saveViewerUser(a); // <-- SIMPAN LOGIN BIAR BESOK GAK KETIK LAGI
    if(loginError) loginError.textContent="";
    if(loginButton) loginButton.disabled=true;
    startUnlockAnimation();
  } else {
    if(loginError) loginError.textContent="Wahhh, Parah Sihhh, Bisa-Bisanya Salah!!. Mau Aiko Sayang";
    loverPassword.value=""; loverPassword.focus();
  }
});
loginButton?.addEventListener("click", (e)=>{
  if(loginForm && !loginButton.disabled) loginForm.requestSubmit();
});

const albums = {
    random: ["assets/random/random-1.jpg","assets/random/random-2.jpg","assets/random/random-3.jpg","assets/random/random-4.jpg","assets/random/random-5.jpeg","assets/random/random-6.jpeg","assets/random/random-7.jpeg","assets/random/random-8.jpeg","assets/random/random-9.jpeg","assets/random/random-10.jpeg","assets/random/random-11.jpeg","assets/random/random-12.jpeg","assets/random/random-13.jpeg","assets/random/random-14.jpeg","assets/random/random-15.jpeg","assets/random/random-16.jpeg","assets/random/random-17.jpeg","assets/random/random-18.jpeg"],
    smiles: ["assets/smile/smile-1.jpg","assets/smile/smile-2.jpg","assets/smile/smile-3.jpg","assets/smile/smile-4.jpg","assets/smile/smile-5.jpeg","assets/smile/smile-6.jpeg","assets/smile/smile-7.jpeg","assets/smile/smile-8.jpeg","assets/smile/smile-9.jpeg","assets/smile/smile-10.jpeg"],
    drawing: ["foto/mydrawing/drawed-1.jpeg","foto/mydrawing/drawed-2.jpeg","foto/mydrawing/drawed-3.jpeg","foto/mydrawing/drawed-4.jpeg","foto/mydrawing/drawed-5.jpeg","foto/mydrawing/drawed-6.jpeg","foto/mydrawing/drawed-7.jpeg","foto/mydrawing/drawed-8.jpeg","foto/mydrawing/drawed-9.jpeg","foto/mydrawing/drawed-0.jpeg","foto/mydrawing/drawed-a.jpeg","foto/mydrawing/drawed-b.jpeg","foto/mydrawing/drawed-c.jpeg","foto/mydrawing/drawed-d.jpeg","foto/mydrawing/drawed-e.jpeg","foto/mydrawing/drawed-f.jpeg","foto/mydrawing/drawed-g.jpeg","foto/mydrawing/drawed-h.jpeg","foto/mydrawing/drawed-i.jpeg","foto/mydrawing/drawed-j.jpeg","foto/mydrawing/drawed-k.jpeg","foto/mydrawing/drawed-l.jpeg","foto/mydrawing/drawed-m.jpeg","foto/mydrawing/drawed-n.jpeg"]
};
const designAlbums = {
    corel: ["foto/design/corel/corel-1.jpeg","foto/design/corel/corel-2.jpeg","foto/design/corel/corel-3.jpeg","foto/design/corel/corel-0.jpeg"],
    photoshop: ["foto/design/photoshop/ps-1.jpeg","foto/design/photoshop/ps-2.jpeg","foto/design/photoshop/ps-3.jpeg","foto/design/photoshop/ps-4.jpeg"],
    word: ["foto/design/word/ms-1.jpeg","foto/design/word/ms-2.jpeg","foto/design/word/ms-3.jpeg","foto/design/word/ms-4.jpeg"],
    excel: ["foto/design/excel/excel-1.jpeg","foto/design/excel/excel-2.jpeg","foto/design/excel/excel-3.jpeg","foto/design/excel/excel-4.jpeg"]
};

// ===== LANGUAGE =====
const languageDetails = {
    english: { title: "English", percent: 100, native: "Hello! My name is Rahul Andreas. I'm from Indonesia. I love technology, design, and gaming. Welcome to my website!", trans: "Halo! Nama saya Rahul Andreas. Saya dari Indonesia. Saya suka teknologi, desain, dan gaming. Selamat datang di website saya!", tip: "Greeting: Hello / Hi • Perkenalan: My name is..." },
    mandarin: { title: "Mandarin / 中文", percent: 45, native: "你好！我叫拉胡尔·安德烈亚斯。我来自印度尼西亚。我喜欢技术和设计。", trans: "Nǐ hǎo! Wǒ jiào Lāhú'ěr. Wǒ láizì Yìndùníxīyà. Wǒ xǐhuān jìshù hé shèjì. = Halo! Nama saya Rahul Andreas. Saya dari Indonesia. Saya suka teknologi dan desain.", tip: "你好 (Nǐ hǎo) = Halo • 我叫 (Wǒ jiào) = Nama saya" },
    japanese: { title: "Japanese / 日本語", percent: 94, native: "こんにちは！私の名前はラフル・アンドレアスです。インドネシアから来ました。テクノロジーとデザインが大好きです。よろしくお願いします！", trans: "Konnichiwa! Watashi no namae wa Rahuru Andoreasu desu. Indonesia kara kimashita. Tekunorojii to dezain ga daisuki desu. Yoroshiku onegaishimasu! = Halo! Nama saya Rahul Andreas. Saya dari Indonesia. Saya suka teknologi dan desain. Senang bertemu denganmu!", tip: "こんにちは = Halo • よろしくお願いします = Senang bertemu denganmu" },
    indonesia: { title: "Indonesia", percent: 100, native: "Halo! Nama saya Rahul Andreas. Saya dari Kendari, Sulawesi Tenggara. Saya suka teknologi, kreativitas, desain, dan digital. Selamat datang di website saya, DREAM • CREATE • INSPIRE!", trans: "Bahasa ibu saya. Bahasa yang paling nyaman untuk cerita, bercanda, dan bikin website ini.", tip: "Bahasa sehari-hari • 100% - Bahasa Ibu" },
    spain: { title: "Spanish / Español", percent: 12, native: "¡Hola! Me llamo Rahul Andreas. Soy de Indonesia. Me gusta la tecnología y el diseño. ¡Bienvenido a mi sitio web!", trans: "Halo! Nama saya Rahul Andreas. Saya dari Indonesia. Saya suka teknologi dan desain. Selamat datang di website saya!", tip: "¡Hola! = Halo • Me llamo = Nama saya" },
    vietnam: { title: "Vietnamese / Tiếng Việt", percent: 21, native: "Xin chào! Tên tôi là Rahul Andreas. Tôi đến từ Indonesia. Tôi thích công nghệ và thiết kế. Chào mừng bạn đến với trang web của tôi!", trans: "Halo! Nama saya Rahul Andreas. Saya dari Indonesia. Saya suka teknologi dan desain. Selamat datang di website saya!", tip: "Xin chào = Halo • Tên tôi là = Nama saya" },
    ereke: { title: "Ereke", percent: 3, native: "Halo! Saya Rahul Andreas. Saya belajar bahasa Ereke sedikit demi sedikit. Masih pemula, tapi seru!", trans: "Bahasa Ereke masih saya pelajari. Baru 3% - masih tahap belajar kata dasar dan perkenalan.", tip: "Masih belajar • Baru mulai" }
};
function languageBar(name, percentage, key) {
    return `<a href="#language-${key}" class="content-card skill-link"><div class="card-body"><h3>${name}</h3><p>Klik untuk lihat kalimat perkenalan ↗</p><div class="progress-row"><div class="progress-head"><strong>${name}</strong><span>${percentage}%</span></div><div class="progress-track"><div class="progress-fill" data-value="${percentage}"></div></div></div></div></a>`;
}
function languageDetailPage(key) {
    const d = languageDetails[key];
    if (!d) return pages.language();
    return `<section class="subpage"><p class="page-kicker">LANGUAGE • INTRODUCTION</p><h1 class="page-title">${d.title.toUpperCase()}.</h1><a href="#language" class="small-btn" style="display:inline-block;margin-bottom:20px;">← Back to Language</a>
    <div class="lang-detail-card"><h3>👋 Perkenalan - ${d.title}</h3><p class="native">${d.native}</p><p class="trans"><b>Artinya:</b><br>${d.trans}</p><p style="margin-top:14px;color:#ff9bce;font-size:13px;">${d.tip}</p><div class="progress-row"><div class="progress-head"><strong>Level</strong><span>${d.percent}%</span></div><div class="progress-track"><div class="progress-fill" data-value="${d.percent}"></div></div></div></div>
    <div class="content-grid">${Object.keys(languageDetails).filter(k=>k!==key).map(k=>`<a href="#language-${k}" class="content-card skill-link"><div class="card-body"><h3>${languageDetails[k].title}</h3><p>Lihat perkenalan ${languageDetails[k].title} ↗</p></div></a>`).join("")}</div></section>`;
}
function makeCard(t,d,i){ return `<div class="content-card reveal"><div class="card-icon">${i}</div><div class="card-body"><h3>${t}</h3><p>${d}</p></div></div>`; }
function makeGallery(title,images,albumName,pink=false){ return `<section class="subpage ${pink?"pink-page":""}"><p class="page-kicker">${pink?"HARSIFAN YUNARSI ♡":"CREATIVE CORNER"}</p><h1 class="page-title">${title}</h1><p class="page-description">Klik foto untuk memperbesar tampilan.</p><div class="content-grid">${images.map((src,index)=>`<div class="content-card photo-card reveal" data-album="${albumName}" data-index="${index}"><img src="${src}" loading="lazy"><div class="card-body"><h3>Photo ${index+1}</h3><p>Click to view full image ↗</p></div></div>`).join("")}</div></section>`; }
function makeDesignGallery(title,images,key){ return `<section class="subpage"><p class="page-kicker">RAHUL ANDREASS • DESIGN</p><h1 class="page-title">${title}</h1><p class="page-description">Hasil design pake ${title}. Klik foto untuk lihat full.</p><a href="#design" class="small-btn" style="display:inline-block;margin-bottom:20px;">← Back to Design</a><div class="content-grid">${images.map((src,index)=>`<div class="content-card photo-card reveal" data-design="${key}" data-index="${index}"><img src="${src}" loading="lazy"><div class="card-body"><h3>Design ${index+1}</h3><p>Click to view full image ↗</p></div></div>`).join("")}</div></section>`; }

const homeHTML = app.innerHTML;

const pages = {
    about: () => `<section class="subpage"><p class="page-kicker">GET TO KNOW ME</p><h1 class="page-title">ABOUT ME.</h1><p class="page-description">Hello! I'm Rahul Andreas. Klik salah satu untuk lihat detailnya.</p><div class="content-grid">
        <a href="#about-creativity" class="content-card about-link-card"><div class="card-icon">✦</div><div class="card-body"><h3>Creativity</h3><p>Exploring creative ideas, drawing, design & imajinasi tanpa batas. Klik ↗</p></div></a>
        <a href="#about-technology" class="content-card about-link-card"><div class="card-icon">⌘</div><div class="card-body"><h3>Technology</h3><p>Learning modern technology, coding, AI & digital tools. Klik ↗</p></div></a>
        <a href="#about-journey" class="content-card about-link-card"><div class="card-icon">♡</div><div class="card-body"><h3>Digital Journey</h3><p>Building my future, dari Kendari untuk dunia. Klik ↗</p></div></a>
    </div></section>`,
    "about-creativity": () => `<section class="subpage"><p class="page-kicker">ABOUT ME • CREATIVITY</p><h1 class="page-title">CREATIVITY ✦</h1><a href="#about" class="small-btn">← Back to About</a><div class="lang-detail-card" style="margin-top:20px;"><h3>Ide Gak Pernah Habis</h3><p class="trans">Buat saya, kreativitas itu bukan cuma bisa gambar. Tapi cara liat sesuatu yang biasa, jadi luar biasa. Dari gambar tangan, desain poster di CorelDRAW, edit foto di Photoshop, sampai bikin website ini - semuanya berawal dari 1 ide kecil.<br><br>• Drawing: karakter, anime, hero ML<br>• Design: logo, poster, vector<br>• Ide: website ini, hadiah digital, konten<br><br><b>Motto:</b> Kalau idenya gak aneh, berarti belum kreatif.</p></div></section>`,
    "about-technology": () => `<section class="subpage"><p class="page-kicker">ABOUT ME • TECHNOLOGY</p><h1 class="page-title">TECHNOLOGY ⌘</h1><a href="#about" class="small-btn">← Back to About</a><div class="lang-detail-card" style="margin-top:20px;"><h3>Teknologi = Penyemangat Saya</h3><p class="trans">Saya suka ngulik teknologi. Dari ngoding HTML/CSS/JavaScript, belajar Python, sampai pake AI buat bantu kerja. Teknologi bukan buat merusak, tapi buat bikin hidup lebih gampang dan bermakna.<br><br>• Programming: HTML, CSS, JS, Python, C++, PHP<br>• Tools: CorelDRAW, Photoshop, Word, Excel<br>• AI: Meta AI buat ide, nulis, dan belajar<br><br><b>Target:</b> Jadi orang yang bukan cuma pake teknologi, tapi bikin teknologi.</p></div></section>`,
    "about-journey": () => `<section class="subpage"><p class="page-kicker">ABOUT ME • DIGITAL JOURNEY</p><h1 class="page-title">DIGITAL JOURNEY ♡</h1><a href="#about" class="small-btn">← Back to About</a><div class="lang-detail-card" style="margin-top:20px;"><h3>Dari Ereke, Untuk Harsifan wkwkkw</h3><p class="trans">Perjalanan digital Saya dimulai dari hal kecil: suka gambar, suka game, suka ngedit. Lama-lama jadi website ini. Website ini Saya Buat biar Saya bisa menikmatinya dengan Pasangan saya, tapi diary digital saya.<br><br>• Dulu: gambar di buku, main game<br>• Sekarang: bikin website, desain, ngoding<br>• Nanti: bikin Kamu juga jadi suka wkwkkw, buat orang yang gua sayang<br><br><b>DREAM • CREATE • INSPIRE</b><br>Bermimpi, berkarya, menginspirasi. Itu perjalanan saya, karena saya sangat menyukai hal-hal yang sulit.</p></div></section>`,
    skills: () => `<section class="subpage"><p class="page-kicker">WHAT I CAN DO</p><h1 class="page-title">MY SKILLS.</h1><p class="page-description">Klik salah satu skill untuk melihat detailnya.</p><div class="content-grid">
        <a href="#programming" class="content-card skill-link"><div class="card-icon">⌘</div><div class="card-body"><h3>Programming</h3><p>Lihat code ↗</p></div></a>
        <a href="#design" class="content-card skill-link"><div class="card-icon">✿</div><div class="card-body"><h3>Design</h3><p>Lihat hasil design ↗</p></div></a>
        <a href="#gaming" class="content-card skill-link"><div class="card-icon">🎮</div><div class="card-body"><h3>Gaming</h3><p>Lihat game ↗</p></div></a>
        <a href="#drawing" class="content-card skill-link"><div class="card-icon">◎</div><div class="card-body"><h3>My Drawing</h3><p>Lihat gambar ↗</p></div></a>
        <a href="#language" class="content-card skill-link"><div class="card-icon">⚙</div><div class="card-body"><h3>Language</h3><p>Lihat perkenalan tiap bahasa ↗</p></div></a>
        <a href="#more" class="content-card skill-link"><div class="card-icon">♜</div><div class="card-body"><h3>More</h3><p>Speaking, Editing, Writing, AI ↗</p></div></a>
    </div></section>`,
    programming: () => `<section class="subpage"><p class="page-kicker">PROGRAMMING LANGUAGES</p><h1 class="page-title">PROGRAMMING.</h1><p class="page-description">Klik salah satu bahasa untuk melihat contoh kodenya.</p><div class="content-grid">
        <div class="content-card lang-card" data-lang="html"><div class="card-icon">⌘</div><div class="card-body"><h3>HTML</h3><p>Struktur Website ♡</p></div></div>
        <div class="content-card lang-card" data-lang="css"><div class="card-icon">✿</div><div class="card-body"><h3>CSS</h3><p>Styling & Desain 🎨</p></div></div>
        <div class="content-card lang-card" data-lang="javascript"><div class="card-icon">⚡</div><div class="card-body"><h3>JavaScript</h3><p>Website Jadi Hidup ⚡</p></div></div>
        <div class="content-card lang-card" data-lang="python"><div class="card-icon">🐍</div><div class="card-body"><h3>Python</h3><p>Simpel & Powerful 🐍</p></div></div>
        <div class="content-card lang-card" data-lang="cpp"><div class="card-icon">⚙️</div><div class="card-body"><h3>C++</h3><p>Cepat & Kuat 💪</p></div></div>
        <div class="content-card lang-card" data-lang="php"><div class="card-icon">🐘</div><div class="card-body"><h3>PHP</h3><p>Backend Website 🌐</p></div></div>
    </div></section>`,
    design: () => `<section class="subpage"><p class="page-kicker">DESIGN APPLICATIONS</p><h1 class="page-title">DESIGN.</h1><p class="page-description">Klik salah satu aplikasi untuk melihat hasil design-nya.</p><div class="content-grid">
        <a href="#design-corel" class="content-card design-card"><div class="card-icon">🎨</div><div class="card-body"><h3>CorelDRAW</h3><p>Logo, Poster & Vector 🎨</p></div></a>
        <a href="#design-photoshop" class="content-card design-card"><div class="card-icon">🖼️</div><div class="card-body"><h3>Adobe Photoshop</h3><p>Editing & Manipulasi Foto 🖼️</p></div></a>
        <a href="#design-word" class="content-card design-card"><div class="card-icon">📄</div><div class="card-body"><h3>Microsoft Word</h3><p>Dokumen & Desain Surat 📄</p></div></a>
        <a href="#design-excel" class="content-card design-card"><div class="card-icon">📊</div><div class="card-body"><h3>Microsoft Excel</h3><p>Tabel & Laporan Keren 📊</p></div></a>
    </div></section>`,
    "design-corel": () => makeDesignGallery("CorelDRAW.", designAlbums.corel, "corel"),
    "design-photoshop": () => makeDesignGallery("Adobe Photoshop.", designAlbums.photoshop, "photoshop"),
    "design-word": () => makeDesignGallery("Microsoft Word.", designAlbums.word, "word"),
    "design-excel": () => makeDesignGallery("Microsoft Excel.", designAlbums.excel, "excel"),
    gaming: () => `<section class="subpage"><p class="page-kicker">MY FAVORITE GAMES</p><h1 class="page-title">GAMING.</h1><p class="page-description">Klik gambar untuk lihat full.</p><div class="content-grid">
    <div class="content-card game-card" onclick="openGameImage('foto/gaming/motogp-26.jpeg','MotoGP 26 - Motorcycle Racing 🏁')"><img src="foto/gaming/motogp-26.jpeg"><div class="card-body"><h3>MotoGP 26</h3><p>Motorcycle Racing Game 🏁</p></div></div>
    <div class="content-card game-card" onclick="openGameImage('foto/gaming/MOBILE-LEGENDS.jpeg','Mobile Legends - MOBA ⚔️')"><img src="foto/gaming/MOBILE-LEGENDS.jpeg"><div class="card-body"><h3>Mobile Legends</h3><p>MOBA ⚔️</p></div></div>
    <div class="content-card game-card" onclick="openGameImage('foto/gaming/GOT.jpeg','Ghost Of Tsushima ⚔️')"><img src="foto/gaming/GOT.jpeg"><div class="card-body"><h3>Ghost Of Tsushima</h3><p>Samurai Season 1 ⚔️</p></div></div>
    <div class="content-card game-card" onclick="openGameImage('foto/gaming/GOY.jpeg','Ghost Of Yotei ⚔️')"><img src="foto/gaming/GOY.jpeg"><div class="card-body"><h3>Ghost Of Yotei</h3><p>Samurai Season 2 ⚔️</p></div></div>
    <div class="content-card game-card" onclick="openGameImage('foto/gaming/PUBG.jpeg','PUBG Mobile 🎯')"><img src="foto/gaming/PUBG.jpeg"><div class="card-body"><h3>PUBG Mobile</h3><p>Battle Royale 🎯</p></div></div>
    <div class="content-card game-card" onclick="openGameImage('foto/gaming/VALORANT.jpeg','VALORANT 🔫')"><img src="foto/gaming/VALORANT.jpeg"><div class="card-body"><h3>VALORANT</h3><p>Tactical FPS 🔫</p></div></div>
</div></section>`,
    drawing: () => makeGallery("MY DRAWING.", albums.drawing, "drawing"),
    language: () => `<section class="subpage"><p class="page-kicker">LANGUAGE ABILITY</p><h1 class="page-title">LANGUAGE.</h1><p class="page-description">Klik tiap bahasa untuk lihat kalimat perkenalan dalam bahasa itu.</p><div class="content-grid">${languageBar("English",100,"english")}${languageBar("Mandarin",45,"mandarin")}${languageBar("Japanese",94,"japanese")}${languageBar("Indonesia",100,"indonesia")}${languageBar("Spain",12,"spain")}${languageBar("Vietnam",21,"vietnam")}${languageBar("Ereke",3,"ereke")}</div></section>`,
    "language-english": () => languageDetailPage("english"),
    "language-mandarin": () => languageDetailPage("mandarin"),
    "language-japanese": () => languageDetailPage("japanese"),
    "language-indonesia": () => languageDetailPage("indonesia"),
    "language-spain": () => languageDetailPage("spain"),
    "language-vietnam": () => languageDetailPage("vietnam"),
    "language-ereke": () => languageDetailPage("ereke"),
    more: () => `<section class="subpage"><p class="page-kicker">MORE SKILLS</p><h1 class="page-title">MORE...</h1><p class="page-description">Klik salah satu untuk explore lebih jauh.</p><div class="content-grid">
        <a href="#more-speaking" class="content-card skill-link"><div class="card-icon">🗣️</div><div class="card-body"><h3>Speaking</h3><p>Ngomong dalam berbagai bahasa 🌍 Klik ↗</p></div></a>
        <a href="#more-editing" class="content-card skill-link"><div class="card-icon">✂️</div><div class="card-body"><h3>Editing</h3><p>Edit Fanny ML di CorelDRAW 🎨 Klik ↗</p></div></a>
        <a href="#more-writing" class="content-card skill-link"><div class="card-icon">✍️</div><div class="card-body"><h3>Writing</h3><p>Nulis Bahasa Jepang 🇯🇵 Klik ↗</p></div></a>
        <a href="#more-ai" class="content-card skill-link"><div class="card-icon">🤖</div><div class="card-body"><h3>AI</h3><p>Chat sama Meta AI 🤖 Klik ↗</p></div></a>
    </div></section>`,
    "more-speaking": () => `<section class="subpage"><p class="page-kicker">MORE • SPEAKING</p><h1 class="page-title">SPEAKING 🗣️</h1><a href="#more" class="small-btn">← Back to More</a><p class="page-description" style="margin-top:16px;">Gua bisa ngomong / perkenalan dalam banyak bahasa. Coba baca yang ini:</p>
    <div class="content-grid">
        <div class="speaking-card"><b>🇬🇧 English</b><p style="margin-top:10px;line-height:1.7;">Hello! My name is Rahul Andreas. Nice to meet you!</p><p style="color:#c5bed3;font-size:13px;">Halo! Nama saya Rahul Andreas. Senang bertemu denganmu!</p></div>
        <div class="speaking-card"><b>🇮🇩 Indonesia</b><p style="margin-top:10px;line-height:1.7;">Halo! Nama saya Rahul Andreas dari Kendari. Salam kenal!</p></div>
        <div class="speaking-card"><b>🇯🇵 Japanese</b><p style="margin-top:10px;line-height:1.7;">こんにちは！私の名前はラフルです。よろしくお願いします！</p><p style="color:#c5bed3;font-size:13px;">Konnichiwa! Watashi no namae wa Rahuru desu. Yoroshiku!</p></div>
        <div class="speaking-card"><b>🇨🇳 Mandarin</b><p style="margin-top:10px;line-height:1.7;">你好！我叫拉胡尔。很高兴认识你！</p><p style="color:#c5bed3;font-size:13px;">Nǐ hǎo! Wǒ jiào Lāhú'ěr. Hěn gāoxìng rènshi nǐ!</p></div>
        <div class="speaking-card"><b>🇪🇸 Spanish</b><p style="margin-top:10px;line-height:1.7;">¡Hola! Me llamo Rahul. ¡Encantado de conocerte!</p></div>
        <div class="speaking-card"><b>🇻🇳 Vietnamese</b><p style="margin-top:10px;line-height:1.7;">Xin chào! Tên tôi là Rahul. Rất vui được gặp bạn!</p></div>
    </div></section>`,
    "more-editing": () => `<section class="subpage"><p class="page-kicker">MORE • EDITING • CORELDRAW</p><h1 class="page-title">EDITING ✂️</h1><a href="#more" class="small-btn">← Back to More</a><p class="page-description" style="margin-top:16px;">Ini hasil editan gua: Hero Fanny Mobile Legends lagi di-desain di CorelDRAW. Klik gambar untuk zoom full.</p>
    <div class="content-card photo-card" onclick="openSingleImage('foto/more/editing-fanny-corel.jpeg','Fanny ML - Editing di CorelDRAW 🎨')" style="max-width:800px;margin:auto;">
        <img src="foto/more/editing-fanny-corel.jpeg" alt="Fanny di CorelDRAW" class="editing-img" style="height:auto;">
        <div class="card-body"><h3>Fanny - Mobile Legends • CorelDRAW 2024</h3><p>File: Fanny_MLBB_Vector.cdr • 127 nodes • Layer: Blades, Cloak, Hair, Armor, Body • Tools yang dipakai: Shape Tool, Bezier, Interactive Fill, Eyedropper, PowerClip</p></div>
    </div>
    <div class="content-grid" style="margin-top:20px;">
        <div class="content-card"><div class="card-body"><h3>🎨 CorelDRAW Tools</h3><p>Shape Tool buat atur node, Bezier buat garis halus, Interactive Fill buat gradasi biru-putih Fanny, Eyedropper buat ambil warna.</p></div></div>
        <div class="content-card"><div class="card-body"><h3>🗂️ Layers</h3><p>Blades / Cloak / Hair / Armor / Body / Background - dipisah biar gampang di-edit satu-satu tanpa ngerusak yang lain.</p></div></div>
        <div class="content-card"><div class="card-body"><h3>⚡ Tips Editing</h3><p>Zoom 150% biar detail mata & pedang rapi. Pakai tablet + pen biar tarikan garisnya natural kayak di gambar.</p></div></div>
    </div></section>`,
    "more-writing": () => `<section class="subpage"><p class="page-kicker">MORE • WRITING • JAPANESE</p><h1 class="page-title">WRITING ✍️</h1><a href="#more" class="small-btn">← Back to More</a><p class="page-description" style="margin-top:16px;">Web kecil buat nulis Bahasa Jepang. Klik tombol Hiragana di bawah, atau ketik langsung di kotak.</p>
    <div class="japanese-pad">
        <p style="margin-bottom:10px;"><b>📝 Coba Tulis Bahasa Jepang Di Sini:</b></p>
        <textarea id="japaneseInput" placeholder="例: こんにちは、わたしは ラフル です...">こんにちは！わたしは ラフル・アンドレアス です。よろしくお願いします！</textarea>
        <p style="margin:12px 0 6px;font-size:13px;color:#c5bed3;">Klik Hiragana:</p>
        <div class="kana-row">
            <button onclick="addKana('あ')">あ</button><button onclick="addKana('い')">い</button><button onclick="addKana('う')">う</button><button onclick="addKana('え')">え</button><button onclick="addKana('お')">お</button>
            <button onclick="addKana('か')">か</button><button onclick="addKana('き')">き</button><button onclick="addKana('く')">く</button><button onclick="addKana('け')">け</button><button onclick="addKana('こ')">こ</button>
            <button onclick="addKana('さ')">さ</button><button onclick="addKana('し')">し</button><button onclick="addKana('す')">す</button><button onclick="addKana('せ')">せ</button><button onclick="addKana('そ')">そ</button>
            <button onclick="addKana('た')">た</button><button onclick="addKana('ち')">ち</button><button onclick="addKana('つ')">つ</button><button onclick="addKana('て')">て</button><button onclick="addKana('と')">と</button>
            <button onclick="addKana('な')">な</button><button onclick="addKana('に')">に</button><button onclick="addKana('ぬ')">ぬ</button><button onclick="addKana('ね')">ね</button><button onclick="addKana('の')">の</button>
            <button onclick="addKana('は')">は</button><button onclick="addKana('ひ')">ひ</button><button onclick="addKana('ふ')">ふ</button><button onclick="addKana('へ')">へ</button><button onclick="addKana('ほ')">ほ</button>
            <button onclick="addKana('ま')">ま</button><button onclick="addKana('み')">み</button><button onclick="addKana('む')">む</button><button onclick="addKana('め')">め</button><button onclick="addKana('も')">も</button>
            <button onclick="addKana('ら')">ら</button><button onclick="addKana('り')">り</button><button onclick="addKana('る')">る</button><button onclick="addKana('れ')">れ</button><button onclick="addKana('ろ')">ろ</button>
            <button onclick="addKana('わ')">わ</button><button onclick="addKana('を')">を</button><button onclick="addKana('ん')">ん</button><button onclick="addKana('♡')">♡</button>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="small-btn" onclick="copyJapanese()">📋 Copy Tulisan</button>
            <button class="small-btn" onclick="clearJapanese()">🗑️ Hapus</button>
            <button class="small-btn" onclick="sampleJapanese()">✨ Contoh Perkenalan</button>
        </div>
        <p style="margin-top:14px;font-size:12px;color:#c5bed3;">Contoh: こんにちは (Konnichiwa) = Halo • ありがとう (Arigatou) = Terima kasih • すき (Suki) = Suka</p>
    </div></section>`,
    "more-ai": () => `<section class="subpage"><p class="page-kicker">MORE • AI</p><h1 class="page-title">AI 🤖</h1><p class="page-description">Gua sering pake AI buat belajar, cari ide, nulis, dan ngoding. Klik tombol di bawah untuk langsung chat sama Meta AI.</p>
    <div class="lang-detail-card"><h3>🤖 Meta AI - Teman Belajar Gua</h3><p class="trans">Meta AI bantu gua: bikin ide desain, betulin code website ini, belajar Bahasa Jepang, sampai nulis kalimat perkenalan dalam 7 bahasa.<br><br>Lu juga bisa coba, gratis!</p>
    <a href="https://www.meta.ai" target="_blank" class="btn-primary" style="display:inline-block;margin-top:16px;">Buka Meta AI ↗</a>
    <a href="https://muse.ai" target="_blank" class="btn-outline" style="display:inline-block;margin-top:16px;margin-left:10px;">Buka Muse AI ↗</a>
    </div></section>`,
    girlfriend: () => `<section class="subpage pink-page"><p class="page-kicker">A LITTLE SPACE FOR HER</p><h1 class="page-title">MY GIRLFRIEND ♡</h1><div class="album-banner"><h2>Harsifan Yunarsi ♡</h2><p>Every picture holds a beautiful memory.</p></div><div class="content-grid"><a href="#album-random" class="content-card"><div class="card-icon">♡</div><div class="card-body"><h3>Random Picts</h3><p>Photos Collection</p></div></a><a href="#album-smiles" class="content-card"><div class="card-icon">☺</div><div class="card-body"><h3>Her Smiles</h3><p>Beautiful Moments</p></div></a><a href="#game-for-you" class="content-card"><div class="card-icon">🎮</div><div class="card-body"><h3>This Game For You</h3><p>Onet & Puzzle — Khusus Buat Kamu ♡</p></div></a><a href="#tontonan" class="content-card"><div class="card-icon">📺</div><div class="card-body"><h3>Tontonan</h3><p>Bosan sayang?? Nonton di sini !! ♡</p></div></a></div></section>`,
    "game-for-you": () => `<section class="subpage pink-page"><p class="page-kicker">MY GIRLFRIEND • SPECIAL FOR YOU</p><h1 class="page-title">THIS GAME FOR YOU ♡</h1><p class="page-description">Hai sayang, game ini gua bikin khusus buat kamu. Pilih mau main Onet atau Puzzle, pilih levelnya sesuka kamu. Semangat yaa! ♡</p>
<div class="game-box">
  <div class="game-top"><div style="display:flex;gap:8px;flex-wrap:wrap;">
    <button class="game-btn active" onclick="switchGame('onet',this)">♡ ONET</button>
    <button class="game-btn" onclick="switchGame('puzzle',this)">🧩 PUZZLE</button>
  </div><div style="display:flex;gap:8px;flex-wrap:wrap;">
    <button class="game-btn" onclick="setOnetLevel('easy',this)">Easy 4x4</button>
    <button class="game-btn" onclick="setOnetLevel('medium',this)">Medium 6x4</button>
    <button class="game-btn" onclick="setOnetLevel('hard',this)">Hard 6x6</button>
  </div></div>
  <div class="game-top"><div class="game-stats"><span class="game-stat">⏱️ Waktu: <b id="gameTime">00:00</b></span><span class="game-stat">👆 Gerakan: <b id="gameMoves">0</b></span><span class="game-stat">♡ Sisa: <b id="gameLeft">0</b></span></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="game-btn" onclick="useHint()">💡 Hint</button><button class="game-btn" onclick="shuffleOnet()">🔀 Shuffle</button><button class="game-btn" onclick="startCurrentGame()">🔄 Restart</button></div></div>
  <p id="gameMsg" style="text-align:center;color:#ff9bce;margin-bottom:12px;">Pilih 2 gambar yang sama. Jalurnya boleh belok max 2x!</p>
  <div id="gameArea"></div>
  <div id="gameWin"></div>
</div>
<div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;"><a href="#girlfriend" class="small-btn">← Back to My Girlfriend</a><a href="#album-random" class="small-btn">Lihat Random Picts ♡</a><a href="#tontonan" class="small-btn">Ke Tontonan 📺</a></div>
</section>`,
    "album-random": () => makeGallery("RANDOM PICTS ♡", albums.random, "random", true),
    "album-smiles": () => makeGallery("HER SMILES ♡", albums.smiles, "smiles", true),
    contact: () => `<section class="subpage"><p class="page-kicker">LET'S CONNECT</p><h1 class="page-title">CONTACT ME.</h1><div class="contact-box"><h2>Rahul Andreas</h2><p>Terima kasih sudah mampir ke website saya.</p><p style="margin-top:10px;color:#c5bed3;font-size:13px;">DREAM • CREATE • INSPIRE</p></div></section>`
};

// ===== TONTONAN - DITAMBAH SETELAH pages, BIAR pages UDAH KE-DEFINISI =====
const YT_PRESET = [
  { id:"jfKfPfyJRdk", title:"Lagu Galau - Playlist Santai", ch:"Music • Playlist" },
  { id:"kXYiU_JCYtU", title:"Numb - Linkin Park (Official)", ch:"Linkin Park" },
  { id:"2Vv-BfVoq4g", title:"Perfect - Ed Sheeran", ch:"Ed Sheeran" },
  { id:"hTWKbfoikeg", title:"Smells Like Teen Spirit - Nirvana", ch:"Nirvana" },
  { id:"RgKAFK5djSk", title:"See You Again - Wiz Khalifa", ch:"Wiz Khalifa" },
  { id:"papuvlVeZg8", title:"Shape of You - Ed Sheeran", ch:"Ed Sheeran" },
  { id:"09R8_2nJtjg", title:"Sugar - Maroon 5", ch:"Maroon 5" },
  { id:"7PCkvCPvDXk", title:"Vlog / Daily Life - Trending", ch:"YouTube Trending" },
];
const TT_PRESET = [
  { id:"7313109590201153286", title:"TikTok Trending #1 - FYP" },
  { id:"7321502330365316358", title:"TikTok Trending #2 - Lucu" },
  { id:"7309002531118357798", title:"TikTok Trending #3 - Musik" },
];
function ytThumb(id){ return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`; }
function ytSearchURL(q){ return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`; }
pages["tontonan"] = () => {
  const user = getViewerUser() || "sayang";
  return `<section class="subpage pink-page"><p class="page-kicker">MY GIRLFRIEND • TONTONAN</p><h1 class="page-title">TONTONAN 📺</h1><p class="page-description">Bosan sayang?? Nonton di sini !!</p>
  <div class="tontonan-wrap"><div class="tontonan-head"><h2>Hai ${user} ♡ Mau nonton apa hari ini?</h2><p>Bosan sayang?? Nonton di sini !!</p><span class="viewer-badge">Login sebagai: ${user} ♡ • Tersimpan otomatis</span></div>
  <div class="tontonan-apps">
    <a href="#tontonan-youtube" class="tontonan-app yt"><b>▶ YouTube</b><span>Nonton video apapun • Search • Scroll • Full Screen</span></a>
    <a href="#tontonan-tiktok" class="tontonan-app tt"><b>♪ TikTok</b><span>Scroll FYP • Search • Buka di App • Download</span></a>
  </div>
  <p style="text-align:center;color:#c5bed3;font-size:12px;">Butuh internet ya sayang, biar videonya ke-load. Kalo lemot, tunggu sebentar ♡</p></div>
  <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;"><a href="#home" class="small-btn">← Back to Home</a><a href="#girlfriend" class="small-btn">← Back to My Girlfriend</a></div></section>`;
};
pages["tontonan-youtube"] = () => {
  const user = getViewerUser() || "sayang";
  const cards = YT_PRESET.map(v=>`<div class="yt-card" onclick="ytPlay('${v.id}','${v.title.replace(/'/g,"")}')"><img src="${ytThumb(v.id)}"><div><h4>${v.title}</h4><p>${v.ch} • Klik untuk nonton</p></div></div>`).join("");
  return `<section class="subpage pink-page"><p class="page-kicker">TONTONAN • YOUTUBE • LOGIN: ${user}</p><h1 class="page-title">YOUTUBE ▶</h1>
  <div class="tontonan-wrap">
    <div class="yt-bar"><input id="ytQuery" placeholder="Cari video apapun... contoh: lagu galau, vlog, kartun" onkeydown="if(event.key==='Enter') ytDoSearch()"><button onclick="ytDoSearch()">🔍 Cari</button><button onclick="ytOpenYouTube()" style="background:#fff;color:#000;">Buka YouTube Asli ↗</button></div>
    <iframe id="ytPlayer" class="yt-player" src="https://www.youtube.com/embed/${YT_PRESET[0].id}?rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
    <p id="ytNow" style="margin:10px 0;color:#ff9bce;">▶ Lagi diputar: ${YT_PRESET[0].title}</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;"><button class="game-btn" onclick="ytDoSearch('lagu galau indonesia')">🎵 Lagu Galau</button><button class="game-btn" onclick="ytDoSearch('vlog harian')">🎥 Vlog</button><button class="game-btn" onclick="ytDoSearch('kartun lucu')">😂 Kartun</button><button class="game-btn" onclick="ytDoSearch('cover lagu')">🎤 Cover</button></div>
    <h3 style="margin:16px 0 8px;">Scroll ke bawah buat pilih video lain 👇</h3>
    <div class="yt-feed" id="ytFeed">${cards}</div>
  </div>
  <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;"><a href="#home" class="small-btn">← Home</a><a href="#tontonan" class="small-btn">← Back to Tontonan</a><a href="#tontonan-tiktok" class="small-btn">Ke TikTok ♪</a></div></section>`;
};
pages["tontonan-tiktok"] = () => {
  const user = getViewerUser() || "sayang";
  const cards = TT_PRESET.map(v=>`<div class="tt-card"><iframe src="https://www.tiktok.com/embed/v2/${v.id}" allowfullscreen scrolling="no" allow="encrypted-media;"></iframe><div class="tt-actions"><a href="https://www.tiktok.com/@tiktok/video/${v.id}" target="_blank">▶ Buka di TikTok</a><a href="https://www.tiktok.com/@tiktok/video/${v.id}" target="_blank">⬇ Download / Save</a></div></div>`).join("");
  return `<section class="subpage pink-page"><p class="page-kicker">TONTONAN • TIKTOK • LOGIN: ${user}</p><h1 class="page-title">TIKTOK ♪</h1>
  <div class="tontonan-wrap">
    <div class="yt-bar"><input id="ttQuery" placeholder="Cari di TikTok... contoh: fyp, kucing lucu, dance" onkeydown="if(event.key==='Enter') ttDoSearch()"><button onclick="ttDoSearch()">🔍 Cari di TikTok</button><button onclick="ttOpenApp()" style="background:#25F4EE;color:#000;">Buka App TikTok ↗</button></div>
    <p style="text-align:center;color:#c5bed3;font-size:12px;margin-bottom:10px;">Scroll ke bawah kayak di TikTok 👇 • Kalo mau download, klik <b>Download / Save</b> terus di app TikTok klik titik 3 > Save Video</p>
    <div class="tt-feed">${cards}</div>
  </div>
  <div style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap;"><a href="#home" class="small-btn">← Home</a><a href="#tontonan" class="small-btn">← Back to Tontonan</a><a href="#tontonan-youtube" class="small-btn">Ke YouTube ▶</a></div></section>`;
};
function ytPlay(id, title){
  const p = document.getElementById("ytPlayer");
  if(p) p.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
  const n = document.getElementById("ytNow");
  if(n) n.textContent = "▶ Lagi diputar: " + title;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function ytDoSearch(q){
  const input = document.getElementById("ytQuery");
  const query = (q || (input ? input.value : "") || "").trim();
  if(!query){ alert("Tulis dulu mau cari apa sayang ♡"); return; }
  const p = document.getElementById("ytPlayer");
  if(p) p.src = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(query)}&autoplay=1`;
  const n = document.getElementById("ytNow");
  if(n) n.textContent = `🔍 Hasil pencarian: ${query} • Scroll ke bawah buat pilih video lain`;
}
function ytOpenYouTube(){
  const input = document.getElementById("ytQuery");
  const q = input ? input.value.trim() : "";
  window.open(q ? ytSearchURL(q) : "https://www.youtube.com", "_blank");
}
function ttDoSearch(){
  const input = document.getElementById("ttQuery");
  const q = input ? input.value.trim() : "";
  if(!q){ alert("Tulis dulu mau cari apa di TikTok sayang ♡"); return; }
  window.open(`https://www.tiktok.com/search?q=${encodeURIComponent(q)}`, "_blank");
}
function ttOpenApp(){ window.open("https://www.tiktok.com", "_blank"); }
// ===== HOME - TONTONAN NYAMBUNG =====
function homeTontonanGo(platform){
  const input = document.getElementById("homeTontonanQuery");
  const q = input ? input.value.trim() : "";
  try{ sessionStorage.setItem("tontonanQuery", q); sessionStorage.setItem("tontonanPlatform", platform); }catch(e){}
  if(platform === "tiktok"){
    if(q){ window.open(`https://www.tiktok.com/search?q=${encodeURIComponent(q)}`, "_blank"); }
    location.hash = "#tontonan-tiktok";
  } else {
    location.hash = "#tontonan-youtube";
  }
  setTimeout(()=>{
    const savedQ = sessionStorage.getItem("tontonanQuery") || "";
    if(savedQ && platform === "youtube"){
      const ytInput = document.getElementById("ytQuery");
      if(ytInput) ytInput.value = savedQ;
      if(typeof ytDoSearch === "function") ytDoSearch(savedQ);
    }
    if(savedQ && platform === "tiktok"){
      const ttInput = document.getElementById("ttQuery");
      if(ttInput) ttInput.value = savedQ;
    }
    const hv = document.getElementById("homeViewerName");
    if(hv){ try{ hv.textContent = localStorage.getItem("rahulViewer") || "sayang"; }catch(e){} }
  }, 400);
}

function addKana(k){ const el=document.getElementById("japaneseInput"); if(el){ el.value+=k; el.focus(); } }
function copyJapanese(){ const el=document.getElementById("japaneseInput"); if(!el) return; navigator.clipboard.writeText(el.value); alert("Tulisan Jepang berhasil di-copy! 🇯🇵"); }
function clearJapanese(){ const el=document.getElementById("japaneseInput"); if(el) el.value=""; }
function sampleJapanese(){ const el=document.getElementById("japaneseInput"); if(el) el.value="こんにちは！わたしは ラフル・アンドレアス です。インドネシアから きました。テクノロジーと デザインが だいすきです。よろしくお願いします！♡"; }

const randomMusic = document.getElementById("randomMusic");
function playRandomMusic() { if (!randomMusic) return; stopSmilesMusic(); randomMusic.volume = 0.5; randomMusic.play().catch(()=>{}); }
function stopRandomMusic() { if (!randomMusic) return; randomMusic.pause(); randomMusic.currentTime = 0; }
const smilesMusic = document.getElementById("smilesMusic");
function playSmilesMusic() { if (!smilesMusic) return; stopRandomMusic(); smilesMusic.volume = 0.5; smilesMusic.play().catch(()=>{}); }
function stopSmilesMusic() { if (!smilesMusic) return; smilesMusic.pause(); smilesMusic.currentTime = 0; }
document.addEventListener("click", function(e) {
    const r = e.target.closest('a[href="#album-random"]'); if (r) { playRandomMusic(); return; }
    const s = e.target.closest('a[href="#album-smiles"]'); if (s) { playSmilesMusic(); }
});

const programmingCodes = {
    html: { title: "HTML", logo: "⌘", code: `<!-- RAHUL ANDREASS • HTML -->\n<!DOCTYPE html>\n<html>\n<head><title>Rahul Andreas</title></head>\n<body><h1>Halo, Bao-Bao ♡</h1></body>\n</html>` },
    css: { title: "CSS", logo: "✿", code: `/* RAHUL ANDREASS • CSS */\nbody{background:#080610;color:white;}\nh1{color:#c34aff;}` },
    javascript: { title: "JavaScript", logo: "⚡", code: `// RAHUL ANDREASS • JS\nconst girlfriend="Harsifan Yunarsi ♡";\nfunction sayHi(){alert("Halo "+girlfriend)}` },
    python: { title: "Python", logo: "🐍", code: `# RAHUL ANDREASS • PYTHON\ngirlfriend="Harsifan Yunarsi ♡"\nprint(f"Halo {girlfriend}")` },
    cpp: { title: "C++", logo: "⚙️", code: `// RAHUL ANDREASS • C++\n#include <iostream>\nint main(){cout<<"Halo Harsifan ♡";}` },
    php: { title: "PHP", logo: "🐘", code: `<?php\n$pacar="Harsifan Yunarsi ♡";\necho "<h1>Halo, $pacar</h1>";\n?>` }
};
const codeViewer=document.getElementById("codeViewer"); const codeViewerTitle=document.getElementById("codeViewerTitle"); const codeViewerLogo=document.getElementById("codeViewerLogo"); const codeViewerContent=document.getElementById("codeViewerContent");
function openCodeViewer(l){ const d=programmingCodes[l]; if(!d||!codeViewer) return; codeViewerTitle.textContent=d.title; codeViewerLogo.textContent=d.logo; codeViewerContent.textContent=d.code; codeViewer.classList.add("active"); document.body.style.overflow="hidden"; }
function closeCodeViewer(){ if(!codeViewer) return; codeViewer.classList.remove("active"); document.body.style.overflow="auto"; }
document.addEventListener("click", e=>{ const c=e.target.closest(".lang-card"); if(c) openCodeViewer(c.dataset.lang); });
document.getElementById("closeCodeViewer")?.addEventListener("click", closeCodeViewer);
document.getElementById("copyCodeBtn")?.addEventListener("click", function(){ navigator.clipboard.writeText(codeViewerContent.textContent); this.textContent="COPIED ✓"; setTimeout(()=>this.textContent="COPY 📋",1500); });
codeViewer?.addEventListener("click", e=>{ if(e.target===codeViewer) closeCodeViewer(); });

function renderPage(){
    let route=location.hash.replace("#",""); if(!route) route="home";
    if(route==="album-random") playRandomMusic(); else if(route==="album-smiles") playSmilesMusic(); else { stopRandomMusic(); stopSmilesMusic(); }
    if(route==="home"){ app.innerHTML=homeHTML; } else { app.innerHTML=pages[route]?pages[route]():homeHTML; }
    document.querySelectorAll("nav a").forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+route));
    animateScroll(); animateProgress();
    // Update nama viewer di Home
    setTimeout(()=>{ const hv=document.getElementById("homeViewerName"); if(hv){ try{ hv.textContent=getViewerUser()||"sayang"; }catch(e){} } }, 100);
    // Auto-search dari Home Tontonan
    if(route==="tontonan-youtube"){
      setTimeout(()=>{ try{ const q=sessionStorage.getItem("tontonanQuery")||""; if(q){ const inp=document.getElementById("ytQuery"); if(inp) inp.value=q; ytDoSearch(q); sessionStorage.removeItem("tontonanQuery"); } }catch(e){} }, 300);
    }
    if(route==="tontonan-tiktok"){
      setTimeout(()=>{ try{ const q=sessionStorage.getItem("tontonanQuery")||""; if(q){ const inp=document.getElementById("ttQuery"); if(inp) inp.value=q; } }catch(e){} }, 300);
    }
    if(route==="game-for-you"){ setTimeout(()=>{ gameMode='onet'; startCurrentGame(); },150); } else { stopGameTimer(); }
}
function animateScroll(){ const els=document.querySelectorAll(".reveal, .panel, .hero-content"); if(!("IntersectionObserver" in window)){ els.forEach(el=>el.classList.add("visible")); return; } const o=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("visible"); o.unobserve(en.target);}});},{threshold:0.12}); els.forEach(el=>o.observe(el)); }
function animateProgress(){ setTimeout(()=>{ document.querySelectorAll(".progress-fill").forEach(b=>b.style.width=b.dataset.value+"%"); },200); }
function openImage(a,i){ currentImages=albums[a]; currentIndex=i; showImage(); }
function openDesignImage(k,i){ currentImages=designAlbums[k]; currentIndex=i; showImage(); }
function showImage(){ if(!currentImages.length) return; viewerImage.src=currentImages[currentIndex]; viewerCaption.innerText=`Photo ${currentIndex+1} / ${currentImages.length}`; viewer.classList.add("active"); document.body.style.overflow="hidden"; }
function closeImage(){ viewer.classList.remove("active"); viewerImage.src=""; document.body.style.overflow="auto"; }
function nextImage(){ currentIndex++; if(currentIndex>=currentImages.length) currentIndex=0; showImage(); }
function previousImage(){ currentIndex--; if(currentIndex<0) currentIndex=currentImages.length-1; showImage(); }
document.addEventListener("click", e=>{ const p=e.target.closest(".photo-card"); if(p){ if(p.dataset.design) openDesignImage(p.dataset.design,Number(p.dataset.index)); else if(p.dataset.album) openImage(p.dataset.album,Number(p.dataset.index)); } });
document.getElementById("closeViewer")?.addEventListener("click", closeImage);
document.getElementById("nextImage")?.addEventListener("click", nextImage);
document.getElementById("prevImage")?.addEventListener("click", ()=>{ currentIndex--; if(currentIndex<0) currentIndex=currentImages.length-1; showImage(); });
viewer?.addEventListener("click", e=>{ if(e.target===viewer) closeImage(); });
document.addEventListener("keydown", e=>{ if(e.key==="Escape"){ closeImage(); closeCodeViewer(); } if(viewer?.classList.contains("active")){ if(e.key==="ArrowRight") nextImage(); if(e.key==="ArrowLeft"){ currentIndex--; if(currentIndex<0) currentIndex=currentImages.length-1; showImage(); } } });
const menuToggle=document.getElementById("menuToggle"); const navMenu=document.getElementById("navMenu");
menuToggle?.addEventListener("click", ()=>navMenu.classList.toggle("active"));
navMenu?.addEventListener("click", e=>{ if(e.target.closest("a")) navMenu.classList.remove("active"); });
window.addEventListener("hashchange", renderPage); renderPage();
function openGameImage(src,title){ currentImages=[src]; currentIndex=0; viewerImage.src=src; viewerCaption.innerText=title||"Gaming"; viewer.classList.add("active"); document.body.style.overflow="hidden"; }
function openSingleImage(s,t){ currentImages=[s]; currentIndex=0; viewerImage.src=s; viewerCaption.innerText=t||"Rahul Andreas"; viewer.classList.add("active"); document.body.style.overflow="hidden"; }

// ===== GAME: THIS GAME FOR YOU - ONET & PUZZLE =====
const ONET_THEMES = ['♡','💖','💋','🌹','🐰','🐱','🍓','🍒','⭐','🌙','🦋','🍭'];
const PUZZLE_EMOJI = {1:'♡',2:'💖',3:'🌹',4:'🐰',5:'⭐',6:'🍓',7:'💋',8:'🦋',0:''};
function switchGame(mode, btn){
  gameMode = mode;
  document.querySelectorAll('.game-top .game-btn').forEach(b=>{ if(b.textContent.includes('ONET')||b.textContent.includes('PUZZLE')) b.classList.remove('active'); });
  if(btn) btn.classList.add('active');
  const m=document.getElementById('gameMsg'); if(m) m.textContent = mode==='onet' ? 'Pilih 2 gambar yang sama. Jalurnya boleh belok max 2x!' : 'Geser kotak sampai urut jadi ♡ 💖 🌹 🐰 ⭐ 🍓 💋 🦋 ! Klik kotak di sebelah kotak kosong.';
  startCurrentGame();
}
function setOnetLevel(lv, btn){
  onetLevel = lv;
  if(lv==='easy'){onetCols=4;onetRows=4} if(lv==='medium'){onetCols=6;onetRows=4} if(lv==='hard'){onetCols=6;onetRows=6}
  startCurrentGame();
}
function startCurrentGame(){
  stopGameTimer(); onetSeconds=0; onetMoves=0; puzzleMoves=0;
  const w=document.getElementById('gameWin'); if(w) w.innerHTML='';
  if(gameMode==='onet') initOnet(); else initPuzzle();
  updateGameStats(); startGameTimer();
}
function startGameTimer(){ stopGameTimer(); onetTimer = setInterval(()=>{ onetSeconds++; updateGameStats(); },1000); }
function fmtTime(s){ return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
function updateGameStats(){
  const t=document.getElementById('gameTime'); if(t) t.textContent=fmtTime(onetSeconds);
  const m=document.getElementById('gameMoves'); if(m) m.textContent = gameMode==='onet'?onetMoves:puzzleMoves;
  const l=document.getElementById('gameLeft'); if(l) l.textContent = gameMode==='onet'? onetBoard.filter(v=>v!==0).length : '8';
}
function initOnet(){
  const total = onetCols*onetRows; const pairs = total/2; let icons = [];
  while(icons.length < pairs){ let ic = ONET_THEMES[Math.floor(Math.random()*ONET_THEMES.length)]; if(!icons.includes(ic)) icons.push(ic); }
  let deck = []; icons.forEach(ic=>{ deck.push(ic,ic); });
  for(let i=deck.length-1;i>0;i--){ let j=Math.floor(Math.random()*(i+1)); [deck[i],deck[j]]=[deck[j],deck[i]]; }
  onetBoard = deck; onetSelected=-1; renderOnet();
}
function renderOnet(){
  const area=document.getElementById('gameArea'); if(!area) return;
  area.innerHTML = `<div class="onet-wrap"><div class="onet-grid" style="grid-template-columns:repeat(${onetCols},1fr);max-width:${onetCols*64}px;margin:auto;">${onetBoard.map((v,i)=>`<div class="onet-tile ${v===0?'empty':''} ${i===onetSelected?'selected':''}" onclick="clickOnet(${i})">${v===0?'':v}</div>`).join('')}</div></div>`;
  updateGameStats();
}
function clickOnet(i){
  if(onetBoard[i]===0) return;
  if(onetSelected===-1){ onetSelected=i; renderOnet(); return; }
  if(onetSelected===i){ onetSelected=-1; renderOnet(); return; }
  onetMoves++;
  if(onetBoard[onetSelected]===onetBoard[i] && canConnect(onetSelected,i)){
    let a=onetSelected, b=i; onetSelected=-1;
    document.querySelectorAll('.onet-tile')[a].classList.add('matched');
    document.querySelectorAll('.onet-tile')[b].classList.add('matched');
    setTimeout(()=>{ onetBoard[a]=0; onetBoard[b]=0; renderOnet(); checkOnetWin(); },350);
  } else { onetSelected=i; renderOnet(); const m=document.getElementById('gameMsg'); if(m) m.textContent='Yah, belum nyambung... Coba lagi ya sayang ♡'; }
  updateGameStats();
}
function canConnect(a,b){
  const R=onetRows, C=onetCols;
  const get=(r,c)=>{ if(r<0||r>=R||c<0||c>=C) return 0; return onetBoard[r*C+c]; };
  const sr=Math.floor(a/C), sc=a%C, tr=Math.floor(b/C), tc=b%C;
  const q=[[sr,sc,-1,0]]; const seen=new Set([sr+','+sc+',-1']);
  const dirs=[[-1,0],[1,0],[0,-1],[0,1]];
  while(q.length){
    let [r,c,dir,turn]=q.shift();
    if(r===tr && c===tc) return turn<=2;
    for(let d=0;d<4;d++){
      let nr=r+dirs[d][0], nc=c+dirs[d][1];
      let nTurn = (dir===-1||dir===d)?turn:turn+1;
      if(nTurn>2) continue;
      while(true){
        if(nr< -1||nr> R || nc< -1||nc> C) break;
        if(nr>=0&&nr<R&&nc>=0&&nc<C && !(nr===tr&&nc===tc) && get(nr,nc)!==0) break;
        let key=nr+','+nc+','+d;
        if(!seen.has(key)){ seen.add(key); q.push([nr,nc,d,nTurn]); if(nr===tr&&nc===tc) return nTurn<=2; }
        nr+=dirs[d][0]; nc+=dirs[d][1];
      }
    }
  }
  return false;
}
function useHint(){
  for(let i=0;i<onetBoard.length;i++) for(let j=i+1;j<onetBoard.length;j++){
    if(onetBoard[i]!==0 && onetBoard[i]===onetBoard[j] && canConnect(i,j)){
      onetSelected=i; renderOnet();
      const m=document.getElementById('gameMsg'); if(m) m.textContent='Nih hint-nya! Yang pink itu pasangannya, tinggal klik pasangannya ♡';
      return;
    }
  }
  const m=document.getElementById('gameMsg'); if(m) m.textContent='Udah gak ada yang bisa disambung, klik Shuffle ya!';
}
function shuffleOnet(){
  if(gameMode!=='onet') return startCurrentGame();
  let tiles = onetBoard.filter(v=>v!==0);
  for(let i=tiles.length-1;i>0;i--){ let j=Math.floor(Math.random()*(i+1)); [tiles[i],tiles[j]]=[tiles[j],tiles[i]]; }
  let k=0; onetBoard = onetBoard.map(v=> v===0?0:tiles[k++]);
  onetSelected=-1; renderOnet();
  const m=document.getElementById('gameMsg'); if(m) m.textContent='Udah di-shuffle! Coba lagi ♡';
}
function checkOnetWin(){
  if(onetBoard.every(v=>v===0)){
    stopGameTimer();
    const w=document.getElementById('gameWin'); if(w) w.innerHTML=`<div class="win-box"><h2>YEEEAYY KAMU MENANG! ♡♡</h2><p style="margin:10px 0;">Kamu berhasil nyelesaiin ONET dalam ${fmtTime(onetSeconds)} dengan ${onetMoves} gerakan!<br>Pintar banget sih pacar aku ini 🥰<br>Hadiahnya: peluk dari Rahul Andreas!</p><button class="game-btn" onclick="startCurrentGame()">Main Lagi ♡</button></div>`;
    const m=document.getElementById('gameMsg'); if(m) m.textContent='KAMU MENANG! ♡';
  }
}
function initPuzzle(){
  puzzleTiles=[1,2,3,4,5,6,7,8,0];
  for(let s=0;s<80;s++){ let e=puzzleTiles.indexOf(0); let r=Math.floor(e/3), c=e%3; let moves=[]; if(r>0) moves.push(e-3); if(r<2) moves.push(e+3); if(c>0) moves.push(e-1); if(c<2) moves.push(e+1); let m=moves[Math.floor(Math.random()*moves.length)]; [puzzleTiles[e],puzzleTiles[m]]=[puzzleTiles[m],puzzleTiles[e]]; }
  renderPuzzle();
}
function renderPuzzle(){
  const area=document.getElementById('gameArea'); if(!area) return;
  area.innerHTML=`<div class="puzzle-grid" style="grid-template-columns:repeat(3,1fr);">${puzzleTiles.map((v,i)=>`<div class="puzzle-tile ${v===0?'empty':''}" onclick="clickPuzzle(${i})">${PUZZLE_EMOJI[v]}</div>`).join('')}</div><p style="text-align:center;color:#c5bed3;font-size:13px;">Target: ♡ 💖 🌹<br>🐰 ⭐ 🍓<br>💋 🦋 ⬜</p>`;
  updateGameStats();
}
function clickPuzzle(i){
  let e=puzzleTiles.indexOf(0);
  let r1=Math.floor(i/3), c1=i%3, r2=Math.floor(e/3), c2=e%3;
  if(Math.abs(r1-r2)+Math.abs(c1-c2)!==1) return;
  [puzzleTiles[i],puzzleTiles[e]]=[puzzleTiles[e],puzzleTiles[i]];
  puzzleMoves++; renderPuzzle();
  if(JSON.stringify(puzzleTiles)===JSON.stringify([1,2,3,4,5,6,7,8,0])){
    stopGameTimer();
    const w=document.getElementById('gameWin'); if(w) w.innerHTML=`<div class="win-box"><h2>PUZZLE SELESAI! 🧩♡</h2><p style="margin:10px 0;">Kamu berhasil nyusun puzzle dalam ${fmtTime(onetSeconds)} dengan ${puzzleMoves} gerakan!<br>Kamu hebat banget sayang! 🥰</p><button class="game-btn" onclick="startCurrentGame()">Main Lagi ♡</button></div>`;
  }
}

// ===== LAMPU MEJA BELAJAR - 21 WARNA =====
const themes = [
  { name: "Default Ungu", bg:"#080610", panel:"#100d19", purple:"#a817ff", light:"#c34aff", text:"#ffffff", muted:"#c5bed3" },
  { name: "Pink Girlfriend", bg:"#14060f", panel:"#1f0a16", purple:"#ff69b4", light:"#ffa1d1", text:"#ffffff", muted:"#ffc4dd" },
  { name: "Blue Ocean", bg:"#040a14", panel:"#0a1626", purple:"#2196ff", light:"#6ec1ff", text:"#ffffff", muted:"#b8d4f0" },
  { name: "Green Mint", bg:"#04100a", panel:"#0a1f12", purple:"#00d68f", light:"#5eead4", text:"#ffffff", muted:"#b8e8d0" },
  { name: "Red Rose", bg:"#140404", panel:"#240a0a", purple:"#ff2d55", light:"#ff8fa3", text:"#ffffff", muted:"#f0c0c8" },
  { name: "Orange Sunset", bg:"#140a04", panel:"#241206", purple:"#ff7a00", light:"#ffb347", text:"#ffffff", muted:"#f0d4b8" },
  { name: "Yellow Gold", bg:"#120e02", panel:"#221b05", purple:"#ffcc00", light:"#ffe066", text:"#ffffff", muted:"#f0e0b8" },
  { name: "Teal Toska", bg:"#021212", panel:"#062222", purple:"#00c2a8", light:"#5ff2d6", text:"#ffffff", muted:"#b8e8e0" },
  { name: "Cyan Neon", bg:"#020e14", panel:"#06202e", purple:"#00e5ff", light:"#7ef9ff", text:"#ffffff", muted:"#b8e8f0" },
  { name: "Violet Deep", bg:"#0d041a", panel:"#1c0a33", purple:"#7c3aed", light:"#a78bfa", text:"#ffffff", muted:"#d0c0f0" },
  { name: "Magenta", bg:"#14040f", panel:"#260a1e", purple:"#ff00aa", light:"#ff6ee6", text:"#ffffff", muted:"#f0c8e8" },
  { name: "Lime Neon", bg:"#0a1202", panel:"#182205", purple:"#a3e635", light:"#d9f99d", text:"#ffffff", muted:"#d8e8b8" },
  { name: "Coffee Coklat", bg:"#0f0803", panel:"#1f1206", purple:"#a16207", light:"#d4a017", text:"#fff8e7", muted:"#d8c8a8" },
  { name: "Black White", bg:"#000000", panel:"#111111", purple:"#ffffff", light:"#cccccc", text:"#ffffff", muted:"#aaaaaa" },
  { name: "Light Mode", bg:"#f4effa", panel:"#ffffff", purple:"#a817ff", light:"#c34aff", text:"#24132e", muted:"#65596e" },
  { name: "Peach", bg:"#160b08", panel:"#2a1210", purple:"#ff9a8b", light:"#ffc3a0", text:"#ffffff", muted:"#f0d0c8" },
  { name: "Sky Biru Muda", bg:"#040e1a", panel:"#0a1e33", purple:"#38bdf8", light:"#7dd3fc", text:"#ffffff", muted:"#b8d8f0" },
  { name: "Emerald", bg:"#02120a", panel:"#062417", purple:"#10b981", light:"#6ee7b7", text:"#ffffff", muted:"#b8e8d0" },
  { name: "Lavender", bg:"#0d0814", panel:"#1d1226", purple:"#c084fc", light:"#ddd6fe", text:"#ffffff", muted:"#d8c8f0" },
  { name: "Cherry", bg:"#140304", panel:"#26080a", purple:"#e11d48", light:"#fb7185", text:"#ffffff", muted:"#f0c0c8" },
  { name: "Midnight Navy", bg:"#020617", panel:"#0a1226", purple:"#3b82f6", light:"#93c5fd", text:"#ffffff", muted:"#b8c8e8" },
];
let themeIndex = parseInt(localStorage.getItem("rahulTheme") || "0");
const lampEl = document.getElementById("deskLamp");
let lastPullTime = 0;
let pullTimer = null;
function applyTheme(i){
  const t = themes[i] || themes[0];
  const r = document.documentElement;
  r.style.setProperty("--bg", t.bg);
  r.style.setProperty("--panel", t.panel);
  r.style.setProperty("--purple", t.purple);
  r.style.setProperty("--purple-light", t.light);
  r.style.setProperty("--text", t.text);
  r.style.setProperty("--muted", t.muted);
  document.body.style.background = t.bg;
  document.body.style.color = t.text;
  const label = document.getElementById("themeName");
  if(label) label.textContent = `${t.name} (${i+1}/21)`;
  try{ localStorage.setItem("rahulTheme", i); }catch(e){}
}
function pullLamp(){
  if(!lampEl) return;
  const now = Date.now();
  const isDoublePull = (now - lastPullTime) < 400;
  lastPullTime = now;
  lampEl.classList.add("pull");
  setTimeout(()=> lampEl.classList.remove("pull"), 180);
  if(pullTimer) clearTimeout(pullTimer);
  pullTimer = setTimeout(()=>{
    if(isDoublePull){
      themeIndex = 0; applyTheme(0);
      const label = document.getElementById("themeName");
      if(label) label.textContent = "Default Ungu (1/21) • Reset!";
      setTimeout(()=> applyTheme(0), 1200);
    } else {
      themeIndex = (themeIndex + 1) % themes.length; applyTheme(themeIndex);
    }
  }, 220);
}
lampEl?.addEventListener("click", pullLamp);
document.getElementById("lampCord")?.addEventListener("click", (e)=>{ e.stopPropagation(); pullLamp(); });
applyTheme(themeIndex);