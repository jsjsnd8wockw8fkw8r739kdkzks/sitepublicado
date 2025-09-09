// ===== CONFIGURAÇÕES RÁPIDAS =====
const CONFIG = {
  startDate: '2023-06-26T03:00:00', // Data de início do namoro (AAAA-MM-DDTHH:mm:ss)
  names: 'Daniel & Jade',          // Nomes
  message: 'Queria que você soubesse o quanto você transforma a minha vida todos os dias. Cada sorriso seu é como um raio de sol que ilumina até os meus momentos mais difíceis. Obrigado por ser você, por me fazer sentir tanto amor e por tornar tudo mais especial. Eu te amo, hoje, amanhã e sempre. 🤎',
  photo: 'assets/foto-casal.jfif',  // Foto do casal
  songTitle: 'Wanna Be Yours',
  songArtist: 'Arctic Monkeys',
  albumArt: 'assets/capa-musica.jfif',
  audioSrc: 'assets/musica.mp3',   // Substitua por sua música (opcional)
  targetDuration: 210              // Duração exibida (em segundos) se não houver áudio (3:30)
};
// ===== FIM DAS CONFIGURAÇÕES =====

const $ = (sel) => document.querySelector(sel);

function pad(n){ return n.toString().padStart(2, '0'); }

function diffDetailed(from, to){
  // Calcula anos, meses aproximados, dias, horas, minutos, segundos
  let start = new Date(from);
  let end = new Date(to);
  let years = end.getFullYear() - start.getFullYear();

  // Ajuste de ano
  const beforeAnniversary =
    end.getMonth() < start.getMonth() ||
    (end.getMonth() === start.getMonth() && end.getDate() < start.getDate());
  if (beforeAnniversary) years--;

  // Calcular meses restantes
  let months = (end.getMonth() - start.getMonth());
  if (months < 0) months += 12;
  if (beforeAnniversary) months = (months + 11) % 12;

  // Base para dias/horas/minutos/segundos
  const lastAnniversary = new Date(start);
  lastAnniversary.setFullYear(start.getFullYear() + years);
  lastAnniversary.setMonth(start.getMonth() + months);

  let ms = end - lastAnniversary;
  const days = Math.floor(ms / 86400000); ms -= days*86400000;
  const hours = Math.floor(ms / 3600000); ms -= hours*3600000;
  const minutes = Math.floor(ms / 60000); ms -= minutes*60000;
  const seconds = Math.floor(ms / 1000);

  return { years, months, days, hours, minutes, seconds };
}

function updateCounter(){
  const now = new Date();
  const d = diffDetailed(CONFIG.startDate, now);
  $('#years').textContent   = d.years;
  $('#months').textContent  = d.months;
  $('#days').textContent    = d.days;
  $('#hours').textContent   = d.hours;
  $('#minutes').textContent = d.minutes;
  $('#seconds').textContent = d.seconds;
}

function initStatic(){
  $('#sinceDate').textContent = new Date(CONFIG.startDate).toLocaleDateString('pt-BR');
  $('#names').textContent     = CONFIG.names;
  $('#message').textContent   = CONFIG.message;
  $('#couplePhoto').src       = CONFIG.photo;
  $('#songTitle').textContent = CONFIG.songTitle;
  $('#songArtist').textContent= CONFIG.songArtist;
  $('#albumArt').src          = CONFIG.albumArt;

  // Música / player
  const audio = $('#audio');
  const playBtn = $('#playBtn');
  const progress = $('#progress');
  const cur = $('#currentTime');
  const dur = $('#duration');

  if (CONFIG.audioSrc) audio.src = CONFIG.audioSrc;
  audio.addEventListener('loadedmetadata', () => {
    dur.textContent = `${Math.floor(audio.duration/60)}:${pad(Math.floor(audio.duration%60))}`;
  });
  // fallback se não carregar metadata
  setTimeout(()=>{
    if (!audio.duration || isNaN(audio.duration)) {
      const t = CONFIG.targetDuration || 210;
      dur.textContent = `${Math.floor(t/60)}:${pad(Math.floor(t%60))}`;
    }
  }, 1500);

  playBtn.addEventListener('click', () => {
    if (audio.paused) { audio.play(); playBtn.textContent = '⏸'; }
    else { audio.pause(); playBtn.textContent = '▶'; }
  });

  audio.addEventListener('timeupdate', () => {
    const current = audio.currentTime;
    const total = audio.duration || (CONFIG.targetDuration || 210);
    const pct = (current / total) * 100;
    progress.style.width = `${pct}%`;
    cur.textContent = `${Math.floor(current/60)}:${pad(Math.floor(current%60))}`;
  });
}function criarCoracao() {
    const coracao = document.createElement("div");
    coracao.classList.add("heart");
    coracao.innerText = "❤️";
    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.animationDuration = (2 + Math.random() * 3) + "s"; 
    document.body.appendChild(coracao);

    setTimeout(() => {
        coracao.remove();
    }, 5000);
}

setInterval(criarCoracao, 800);


initStatic();
updateCounter();
setInterval(updateCounter, 1000);
