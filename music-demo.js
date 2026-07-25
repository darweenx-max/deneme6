(()=>{
const A=document.querySelector('#audio');
const UI={play:document.querySelector('#mainPlay'),sound:document.querySelector('#soundBtn'),seek:document.querySelector('#seek'),cur:document.querySelector('#currentTime'),dur:document.querySelector('#duration'),prev:document.querySelector('#prevTrack'),next:document.querySelector('#nextTrack'),back:document.querySelector('#back10'),fwd:document.querySelector('#forward10'),vol:document.querySelector('#volume'),volText:document.querySelector('#volumeText'),mute:document.querySelector('#muteBtn'),lyrics:document.querySelector('#lyricsScroll'),toggle:document.querySelector('#lyricsToggle'),panel:document.querySelector('#lyricsPanel'),list:document.querySelector('#playlist'),title:document.querySelector('#trackTitle'),artist:document.querySelector('#trackArtist'),badge:document.querySelector('#trackBadge'),shell:document.querySelector('#musicShell'),vinyl:document.querySelector('#vinyl')};
const T=[];
T.push({title:"It’s Snowing Like It’s the End of the World",artist:'BEST PART',src:'assets/its-snowing-best-part.mp3',badge:'SİNEMATİK GİRİŞ',theme:'blue',lyrics:`Bu parça sözlerden çok hisleri anlatsın...|Mumlar sönene kadar sinematik giriş devam edecek. ✨`});
T.push({title:'Doğum Günü',artist:'Melek Mosso',src:'assets/sana-dair.mp3',badge:'İKİNCİ ŞARKI',theme:'wine',lyrics:`Bırak esmeyi yap üzmeyi|Çiçekler açıyor önünde|Ezip geçsen de|Ruhum senle tamam|Gölge etmem yoluna|Güneş her gün doğar sevgilim|İstemesen de|Gelip huzurum oldun|Aşkla bozdum aklımı|Peşini bırak diyenler|Söyle haklı mı|Olsun gecemi gün ettin|Adını bal eyledim ömrüme|Varsın görmesin beni gözlerin dengi dengine|Çalsın taş batmasın ayağına|Acıtmasın asla|Doğum günün kutlu olsun|Hep sen ol yanımda|Olsun gecemi gün ettin|Adını bal eyledim ömrüme|Varsın görmesin beni gözlerin dengi dengine|Çalsın taş batmasın ayağına|Acıtmasın asla|Doğum günün kutlu olsun|Hep sen ol yanımda|Bırak esmeyi yap üzmeyi|Çiçekler açıyor önünde|Ezip geçsen de|Ruhum senle tamam|Gölge etmem yoluna|Güneş her gün doğar sevgilim|İstemesen de|Gelip huzurum oldun|Aşkla bozdum aklımı|Peşini bırak diyenler|Söyle haklı mı|Olsun gecemi gün ettin|Adını bal eyledim ömrüme|Varsın görmesin beni gözlerin dengi dengine|Çalsın taş batmasın ayağına|Acıtmasın asla|Doğum günün kutlu olsun|Hep sen ol yanımda`});
T.push({title:'Doğum Günün Kutlu Olsun',artist:'boramess',src:'assets/boramess-dogum-gunun-kutlu-olsun.mp3',badge:'SANA BİR NOT',theme:'blue',lyrics:`Sadece bugün değil|Dününde ve yarınında da olmak isterdim|Hayatıma kattığın şeyler|Bir doğum gününden çok daha fazlası|Yorulsak da üzülsek de iyi ki varsın|Doğum günün kutlu olsun|Neler yaşadın bu yıla kadar|Neden böyle kırıldın|Gözyaşların gözünde dursun|Sakla biraz onları|Düşerse söner mum|Üflemen yeterliydi oysa|Bugün yeri değil|Üzülmenin gereği yok|Ben mutluyum|Uzaktan izlemekten seni|Ah ne güzelsin|Eski günlerimiz kadar|Rüzgar eser kokun gelirdi|Öyle seni sevmiştim|Yanında olmasam bile|Ben hep ordayım demiştim|Çok hoşsun|Doğum günün kutlu olsun|Dünyaya bir kere geldik|Birkaç kere kırdılar|İstediğin her şey yanında olsa bile|Beni aldılar olsun|Doğum günün kutlu olsun|Olsun|Üzgün anlarında yanındaydım ama|Mutlu anlarında yanında olamadım neden|Geçmişin peşinde koşturup|Her şeyi kafada kurduk|En büyük kaybımız bu zaten|Daha güzel yıllar bizi bekler mi|Ne için yaşadık bir beklenti|Umudum aşkımı saklıyorum hak edene|Her şeyden vazgeçtim|Bardaklar değil gözlerim dolmuştu|Hayattan değil senden kopmuştum|Geçmişe özlem değil geleceğe özlemdi bu|Rüzgar eser kokun gelirdi|Öyle seni sevmiştim|Yanında olmasam bile|Ben hep ordayım demiştim|Çok hoşsun|Doğum günün kutlu olsun|Dünyaya bir kere geldik|Birkaç kere kırdılar|İstediğin her şey yanında olsa bile|Beni aldılar olsun|Doğum günün kutlu olsun|Olsun`});
T.push({title:'Böyle Kalma',artist:'Sera Savaş',src:'assets/sera-savas-boyle-kalma.mp3',badge:'HAYALİN BİLE GÜZEL',theme:'wine',lyrics:`Dürüst olucam kaldıramadım|Seni sorucam dayanamadım|Bi' yere kaçıcam hatırlayamadım|Bi' kaç şey yazıcam anlayamadım|Biraz uyusam belki şimdi|Seni görürüm belki bi' yerde|Bi' şey olacağından değil|Hayalin bile güzel|Ah şu gözlerin beni öldürüyo'|Başım dönüyo' dönüyo'|Ah şu sözlerin beni korkutuyo'|İyi gelmiyo' gelmiyo'|Ah şu ellerin kime uzanıyo'|Gözüm görmüyo', görmüyo'|Ah bu şehir sadece beni kovuyo'|Yoksa sen misin?|Geri dönüyorum|Sevmiyosun diye nefret ettim|En güzel şarkısı olan şehirden|Dönmüyosun diye döndüm sırtımı|Ne zormuş görememek yüzünü|Biraz uyusam belki şimdi|Seni görürüm belki bi' yerde|Bi' şey olacağından değil|Hayalin bile çok güzel|Biri konuşsa belki şimdi|Senin sesin değil diye|Dinlemem, cevap vermem|Umrumda değil artık|Ah şu gözlerin beni öldürüyo'|Başım dönüyo' dönüyo'|Ah şu sözlerin beni korkutuyo'|İyi gelmiyo' gelmiyo'|Ah şu ellerin kime uzanıyo'|Gözü görmüyo', görmüyo'|Ah bu şehir sadece beni kovuyo'|Yoksa sen misin?|Yok olmuyorsa olmuyor|Hissim geçmiyo, geçmiyo|İyi diyosam yalan söylüyorum|Seni seviyor seviyorum|Böyle kalma yalvarıyorum|Aklımda, yanımda, yakında|Kimselere de anlatamıyorum|Seni çok ama çok seviyorum`});
T.push({title:'Sarı Laleler',artist:'MFÖ',src:'assets/mfo-sari-laleler.mp3',badge:'BİZİM ŞARKIMIZ 💛',theme:'yellow',special:true,lyrics:`Uykulu gözlerle, döndüm rüyamdan|Sana sarı laleler aldım, çiçek pazarından|Sen olmasan buralara, gelemezdım ben|Sevemezdım bu şehri, anlamazdım dilinden|Nasıl bir sevdaysa bu karşı koyamam|Dayanamam kıskanırım seni paylaşamam|Sana sarı laleler aldım, çiçek pazarından|Yeniden başlasam, bu sefer korkmadan|Koklayıp birbirimizi, çöpe atmadan|Sana sarı laleler aldım, çiçek pazarından`});
let i=0,lines=[];
let autoTrack4At73=false;
const fmt=s=>!Number.isFinite(s)?'0:00':`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function renderList(){UI.list.innerHTML='';T.forEach((t,n)=>{const b=document.createElement('button');b.className='playlist-item'+(n===i?' active':'');b.innerHTML=`<span class="playlist-index">${String(n+1).padStart(2,'0')}</span><span class="playlist-copy"><strong>${t.title}</strong><span>${t.artist}</span></span><span class="playlist-special">${t.special?'BİZİM ŞARKIMIZ':'ÇAL'}</span>`;b.onclick=()=>load(n,true);UI.list.appendChild(b)})}
function renderLyrics(){
 lines=T[i].lyrics.split('|');
 UI.lyrics.innerHTML=lines.map((x,n)=>`<p class="lyric-line" data-line="${n}"><span class="lyric-text">${x}</span></p>`).join('');
 UI.lyrics.scrollTop=0;
}
function load(n,autoplay=false){i=(n+T.length)%T.length;const t=T[i];A.src=t.src;A.load();UI.title.textContent=t.title;UI.artist.textContent=t.artist;UI.badge.textContent=t.badge;UI.shell.className=`music-shell reveal visible theme-${t.theme}`;renderLyrics();renderList();const v=document.querySelector('#furkanVoiceMessage');if(autoplay&&!(v&&!v.paused&&!v.ended))A.play().catch(()=>{})}
async function toggle(){try{const v=document.querySelector('#furkanVoiceMessage');if(v&&!v.paused&&!v.ended)return;A.paused?await A.play():A.pause()}catch(e){alert('Müzik açılamadı. ZIP dosyasını tamamen çıkardığından emin ol.')}}
UI.play.onclick=toggle;UI.sound.onclick=toggle;UI.prev.onclick=()=>load(i-1,true);UI.next.onclick=()=>load(i+1,true);UI.back.onclick=()=>A.currentTime=Math.max(0,A.currentTime-10);UI.fwd.onclick=()=>A.currentTime=Math.min(A.duration||0,A.currentTime+10);
UI.seek.oninput=()=>{if(A.duration)A.currentTime=(UI.seek.value/1000)*A.duration};UI.vol.oninput=()=>{A.volume=+UI.vol.value;A.muted=false;UI.volText.textContent=Math.round(A.volume*100)+'%';UI.mute.textContent=A.volume?'🔊':'🔇'};UI.mute.onclick=()=>{A.muted=!A.muted;UI.mute.textContent=A.muted?'🔇':'🔊'};
UI.toggle.onclick=()=>{UI.panel.classList.toggle('collapsed');UI.toggle.textContent=UI.panel.classList.contains('collapsed')?'Göster':'Gizle'};
A.onplay=()=>{UI.play.textContent='Ⅱ';UI.vinyl.classList.add('playing')};A.onpause=()=>{UI.play.textContent='▶';UI.vinyl.classList.remove('playing')};A.onloadedmetadata=()=>{UI.dur.textContent=fmt(A.duration)};A.ontimeupdate=()=>{
  UI.cur.textContent=fmt(A.currentTime);
  UI.seek.value=A.duration?(A.currentTime/A.duration)*1000:0;
  if(autoTrack4At73 && i===1 && A.currentTime>=73){
    autoTrack4At73=false;
    window.YOGMusic.playTrack(3,0,.82);
  }
};A.onended=()=>load(i+1,true);A.volume=.82;renderList();renderLyrics();

let fadeToken=0;
function fadeTo(target,duration=700){
  fadeToken++;
  const token=fadeToken,start=A.volume,started=performance.now();
  const step=now=>{
    if(token!==fadeToken)return;
    const p=Math.min(1,(now-started)/duration);
    A.volume=start+(target-start)*p;
    UI.vol.value=String(A.volume);
    UI.volText.textContent=Math.round(A.volume*100)+'%';
    if(p<1)requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
window.YOGMusic={
  playTrack(n,time=0,volume=.82){
    load(n,false);
    const start=()=>{A.currentTime=Math.max(0,Math.min(time,(A.duration||time+1)-.2));A.volume=0;A.play().then(()=>fadeTo(volume,900)).catch(()=>{});A.removeEventListener('loadedmetadata',start)};
    if(A.readyState>=1)start();else A.addEventListener('loadedmetadata',start);
  },
  cuePeak(){
    // Mumlar söndükten sonra ikinci şarkıyı 38. saniyeden başlat.
    // Şarkı bu noktadan itibaren sonuna kadar kesintisiz devam eder.
    A.pause();
    autoTrack4At73=true;
    setTimeout(()=>this.playTrack(1,55,.82),480);
  },
  lower(){fadeTo(.34,650)},
  restore(){fadeTo(.82,850)},
  playSecond(){this.playTrack(1,0,.76)}
};
})();
