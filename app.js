const $=s=>document.querySelector(s)
const shapes=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const covers=[
['Landasan','#f0eee4','#18191b',shapes(44,i=>`<ellipse cx="157" cy="152" rx="130" ry="56" transform="rotate(${4.09*i} 157 152)" stroke="#173fcc" stroke-width="2" fill="none"/>`)],
['Visi','#1a43d3','#fffef4',shapes(32,i=>`<ellipse cx="158" cy="${36+7.4*i}" rx="${Math.sqrt(1-((i-15.5)/16)**2)*122}" ry="${1.1+i*.084}" fill="currentColor" transform="rotate(-28 158 151)"/>`)],
['Misi','#ff5925','#161616',shapes(6,i=>`<path d="M${35+42*i} ${228-41*i}h42.4v${49+41*i}h-42Z"/>`)],
['Curriculum<br>Vitae','#202124','#faf6e9',shapes(20,i=>`<rect x="${38+i*7.3}" y="${23+i*5}" width="${232-i*8}" height="${245-i*7}" transform="rotate(${-i*2} 157 150)" stroke="currentColor" stroke-width="2" fill="none"/>`)]
]
const missions=[
['Menanamkan kompetensi emosional dan sosial untuk membangun budaya kerja pengurus yang solid dan profesional.','Penggerak internal (Engine)','BPI & BPH'],
['Mengoptimalkan kaderisasi, tata kelola organisasi, media informasi, dan kemandirian usaha secara berkelanjutan.','Sistem & penopang','BPI & BPH'],
['Mengembangkan potensi akademik, riset, serta minat dan bakat mahasiswa yang berdaya saing profesional.','Dampak pada kompetensi mahasiswa','PSD & ADWEL'],
['Mengawal aspirasi dan kesejahteraan mahasiswa serta menjaga sinergi aktif dengan Program Studi.','Dampak advokasi','ADWEL & BPI'],
['Memperluas jejaring mitra serta mendorong pengabdian yang berdampak bagi masyarakat.','Dampak eksternal','RELACS']]
const role=(title,org,date,...items)=>`<h2>${title}</h2><h3>${org}</h3><time>${date}</time><ul>${items.map(v=>'<li>'+v+'</li>').join('')}</ul>`
const pages=[
['<h2>Dasar dan latar belakang</h2><h3>Kecerdasan emosional</h3><p>Kecerdasan emosional adalah kemampuan mengenali perasaan diri sendiri dan orang lain, memotivasi diri, serta mengelola emosi dalam diri dan dalam hubungan dengan orang lain.</p><p>Dalam kepengurusan INFORSA, kemampuan ini tampak dalam cara kita merespons kritik, memahami kebutuhan anggota, dan menyelesaikan perbedaan pendapat.</p>',
'<h2>Empat kompetensi emosional dan sosial</h2><dl><dt>Self Awareness</dt><dd>Mengenali emosi diri dan pengaruhnya terhadap keputusan.</dd><dt>Self Management</dt><dd>Mengelola respons saat menghadapi tekanan.</dd><dt>Social Awareness</dt><dd>Memahami perasaan dan sudut pandang orang lain.</dd><dt>Relationship Management</dt><dd>Menjaga komunikasi, membangun kerja sama, dan menyelesaikan konflik.</dd></dl>'],
['<h2>Visi</h2><p class="large">Mewujudkan INFORSA yang <i>berkarakter, bersinergi, dan berintegritas</i> melalui penguatan kompetensi emosional dan sosial pengurus sebagai fondasi organisasi yang profesional, adaptif, dan berdampak bagi mahasiswa serta masyarakat.</p>'],
missions.map(([m,f,d],i)=>`<h2>Misi 0${i+1}</h2><p class="large">${m}</p><dl><dt>Fokus</dt><dd>${f}</dd><dt>Penggerak</dt><dd>${d}</dd></dl>`),
[role('IPK 3,97','Sistem Informasi','Agt 2024 – Sekarang','Memimpin dan mengelola angkatan dan kelas.','Membantu teman-teman dalam menyelesaikan perkuliahan, termasuk mengatur jadwal dan mengoordinasikan dosen.'),
role('Kepala Departemen Advokasi dan Kesejahteraan','Information System Association (INFORSA) 2026','Jan 2026 – Des 2026','Memimpin dan mengembangkan staf serta mengoordinasikan pelaksanaan program departemen.','Memberi arahan sebagai anggota steering committee dan menyelaraskan kerja lintas departemen.','Menjembatani komunikasi mahasiswa dengan universitas, menampung aspirasi, dan memperjuangkan kesejahteraan mahasiswa.'),
role('Staf Advokasi dan Kesejahteraan','Information System Association (INFORSA) 2025','Feb – Des 2025','Terlibat dalam lebih dari 10 kepanitiaan, termasuk sebagai ketua panitia, koordinator acara, dan humas.','Mengelola acara dari penyusunan konsep dan jadwal hingga koordinasi tim, komunikasi dengan pihak terkait, dan evaluasi.','Bertanggung jawab atas diskusi mahasiswa tentang isu sosial, termasuk koordinasi pembicara dan pelibatan peserta.','Menangani administrasi, penjadwalan, dan koordinasi lintas divisi sebagai sekretaris kegiatan, termasuk kompetisi nasional dan pameran.'),
role('Staf Riset dan Kajian','Badan Eksekutif Mahasiswa Fakultas Teknik 2026','Mar 2026 – Agt 2026','Mengolah dan menganalisis data untuk mendukung kegiatan akademik fakultas di bawah Direktorat Publikasi Ilmiah dan Manajemen Data Riset.'),
role('Staf Advokasi dan Kesejahteraan Mahasiswa','Badan Eksekutif Mahasiswa Fakultas Teknik 2026','Sep 2025 – sekarang','Memimpin tim dalam pelaksanaan orientasi mahasiswa baru 2026 di bagian adminstrasi.'),
'<h2>Pengalaman kerja</h2><h3>Asisten Laboratorium | Praktikum Sistem Informasi</h3><p>Dua kali menjadi asisten praktikum untuk mata kuliah Basis Data.</p><h3>Web Developer | PT Telkom Indonesia</h3><p>Berkontribusi menjadi project leader dalam membuat sistem pembantu operasional perusahaan.</p>']]
const dialog=$('dialog'), article=$('article')
let book=0,page=0
const names=['Landasan','Visi','Misi','Curriculum Vitae']
const tips=['Kecerdasan emosional dan sosial','Visi INFORSA','Lima poin misi','Pengalaman organisasi dan kerja']
covers.forEach(([name,bg,fg,art],i)=>{
 const b=document.createElement('button')
 b.className='book'
 b.setAttribute('aria-label','Buka '+names[i])
 b.style.cssText='--bg:'+bg+';--fg:'+fg
 b.innerHTML=`<span class="cover"><b>${name}</b><svg class="art" viewBox="0 0 300 300">${art}</svg><small><svg><use href="#mark"/></svg>INFORSA</small></span>`
 b.onclick=()=>{book=i;page=0;render();dialog.showModal()}
 b.onmouseenter=()=>$('.hint span').textContent=tips[i]
 b.onmouseleave=()=>$('.hint span').textContent='Klik buku untuk membuka'
 $('section').append(b)
})
function render(){
 dialog.style.setProperty('--accent',['#89897d','#244be0','#ff5925','#555'][book])
 $('#chapter').textContent=names[book]+(book===3&&page<4?' / Pengalaman organisasi':'')
 article.innerHTML='<div>'+pages[book][page]+'</div>'
 article.querySelector('h2').id='heading'
 article.scrollTop=0
 $('#counter').textContent=(page+1)+' / '+pages[book].length
 $('#prev').textContent=!page&&!book?'Rak buku':'Sebelumnya'
 $('#next').textContent=book===3&&page===4?'Selesai':'Selanjutnya'
}
function step(d){
 page+=d
 if(page<0){if(!book)return dialog.close();page=pages[--book].length-1}
 else if(page>=pages[book].length){if(book===3)return dialog.close();book++;page=0}
 render()
}
$('#prev').onclick=()=>step(-1)
$('#next').onclick=()=>step(1)
$('#closeBook').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}
$('#theme').onclick=()=>{
 const dark=document.body.classList.toggle('dark')
 $('#theme svg').innerHTML=dark?'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>'
}
if(!document.fullscreenEnabled)$('#full').style.display='none'
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>$('#full').ariaLabel=$('#full span').textContent=document.fullscreenElement?'Keluar layar penuh':'Layar penuh'
