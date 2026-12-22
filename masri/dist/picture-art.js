// Original field illustrations, 120 × 96. No external assets or lettering.
const PictureArt=(()=>{
const ink='#173c45', gold='#ffbd49', rust='#c35738',sand='#f5ce8a',cream='#fff8de',sea='#168989',sky='#8bd9db',jade='#49804a',red='#ef6647',navy='#345778',white='#fffefa';
const p=(d,f='none',w=2)=>`<path d="${d}" fill="${f}" stroke-width="${w}"/>`;
const o=(x,y,r,f=ink,h=r,w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke-width="${w}"/>`;
const b=(x,y,w,h,f,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}"/>`;
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const cross=(x,y)=>p('M'+x+' '+y+'v14m-5-9h10', 'none',3);
const wheel=x=>o(x,71,9,ink)+o(x,71,4,cream);
const palm=p('M58 79Q64 48 56 29L64 28Q72 55 66 79Z',rust)+p('M60 65l7-3m-7-10 6-3m-6-8 5-2')+
p('M60 30Q27 27 20 48Q21 20 47 23Q26 16 19 23Q33 4 55 19Q53 9 46 6Q61 4 64 19Q83 3 100 21Q82 17 75 24Q103 21 104 50Q91 29 67 32Q81 42 78 54Q69 39 60 30Q44 39 38 55Q34 40 60 30Z',jade)+o(53,35,4,gold)+o(61,33,4,gold);
const art={
 haram:p('M9 75L51 12L110 71L73 83Z',sand)+p('M51 12L73 83L110 71Z',rust)+p('M32 41l28 3M22 56l43 5M43 27l14 2M62 45l17-5M28 56v-8m14-6v-6m9 24v-7'),
 misalla:p('M40 70H81L90 80H31Z',rust)+p('M45 71L51 19L61 5L71 19L76 71Z',sand)+p('M64 23L71 19L76 71H64Z',rust)+p('M51 19L64 23L71 19L61 5Z',gold)+o(56,32,3,sea)+p('M56 35v12m-4-8h8m-8 13h8m-8 5h8m-8 5h8'),
 'ṭūba':p('M15 41L75 21L106 37L45 60Z',red)+p('M15 41V62L45 80V60Z',rust)+p('M45 60L106 37V57L45 80Z','#943f32')+p('M23 41l51-16m-53 26 11 7m23 6 16-6',sand,1)+[38,60,82].map((x,i)=>o(x,42-i*7,7,rust,3)).join(''),
 'ḥagar':p('M9 62L21 38L46 19L79 23L105 50L110 68L73 80L30 77Z','#9fb4ab')+p('M9 62L21 38L46 19L79 23L58 41L30 46Z','#e9e5cc')+p('M58 41L79 23L105 50L110 68L73 80L81 60Z','#668989')+p('M30 46l13 9-4 9m4-9 8 1M85 39l8 12'),
 tābūt:p('M47 80Q47 69 39 49Q32 34 42 29V20Q44 5 60 5Q76 5 78 20V29Q88 34 81 49L73 80Z',gold)+p('M41 32L49 15Q60 8 71 15L79 32L68 29H52Z',navy)+o(60,23,9,sand,11)+p('M55 22h3m4 0h3m-7 6h4M44 34Q60 53 76 34M43 40Q60 58 77 40M47 51l26 17m0-17L48 68M49 74h23')+b(57,49,6,24,sea,1),
 'ḫazaf':p('M41 33C6 9 16 71 39 59M79 33C114 9 104 71 81 59','none',6)+p('M43 17Q48 29 38 33Q22 51 49 76V81H71V76Q98 51 82 33Q72 29 77 17Z',rust)+o(60,16,20,sand,6)+o(60,16,14,ink,3)+p('M34 42Q60 49 86 42V54Q60 61 34 54Z',sand)+p('M37 45l8 9 8-7 8 9 8-9 7 7 7-9'),
 kinīsa:cross(57,4)+p('M32 46V38Q33 23 57 18Q81 23 82 38V46Z',sea)+b(23,44,67,37,cream,1)+p('M47 81V64a10 10 0 0 1 20 0V81Z',rust)+b(79,32,22,49,sand,1)+p('M78 32L90 19L102 32Z',red)+cross(90,6)+b(86,40,8,15,navy)+b(32,54,7,15,sky),
 dēr:p('M14 44L33 23L54 42L82 17L110 46Z',sand)+p('M30 55V40Q43 19 56 40V55M57 54V37Q69 14 81 37V54',cream)+cross(69,11)+b(14,47,92,32,'#dc9856',0)+[10,86].map(x=>b(x,37,24,44,sand,1)+b(x+9,48,6,12,ink)).join('')+p('M50 79V65a10 10 0 0 1 20 0V79Z',rust)+p('M15 68h13m62 0h12M40 53h37'),
 'īqūna':b(29,6,62,78,rust,3)+b(34,11,52,68,gold,2)+o(60,34,20,cream)+p('M37 78Q38 51 60 49Q82 51 83 78Z',sea)+p('M49 52L70 78H80L59 50Z',red)+o(60,35,13,rust,16)+o(60,37,10,sand,12)+p('M54 35h3m6 0h3m-8 8h4')+cross(50,59),
 'maḫṭūṭa':p('M13 25L59 31L106 25V76L60 83L13 76Z',rust)+p('M16 18Q36 12 60 24Q84 12 104 18V69Q84 64 60 76Q36 64 16 69Z',cream)+p('M60 24v52')+rep(5,i=>p('M24 '+(30+7*i)+'q13-2 26 3m20 0q13-5 25-3'))+p('M64 22V60L69 55L74 58V19Z',red),
 'ḥibr':b(33,37,54,42,navy,9)+b(44,23,32,15,sky)+b(41,20,38,8,ink)+b(41,46,38,24,cream)+p('M60 49Q46 65 60 66Q74 65 60 49Z',navy)+p('M79 31Q83 10 108 8Q100 31 79 31Z',sea)+p('M69 43L98 16'),
 'ʔalam':p('M21 65L82 12L96 26L35 79L13 85Z',gold)+p('M21 65L35 79L13 85Z',cream)+p('M17 76l5 6-9 3Z',ink)+p('M75 18L89 32L97 24Q101 19 88 8Q85 7 75 18Z',red)+p('M28 72L79 27M41 82q17-13 25-6t29-4'),
 'ʔaṭr':p('M39 60L19 86M81 60L101 86M26 80H94M35 73H85','none',4)+b(26,11,68,61,red,12)+b(31,22,58,26,sky,5)+p('M60 22v26M39 36l7-8m20 15 10-13')+b(48,14,24,5,cream)+o(39,58,5,cream)+o(81,58,5,cream)+b(49,57,22,11,ink),
 utubīs:b(9,21,102,49,gold,10)+b(12,28,97,21,sky,4)+rep(5,i=>p('M'+(24+i*16)+' 28v21'))+b(75,29,14,38,navy,2)+p('M10 55h65M89 55h20','none',4)+wheel(30)+wheel(93),
 'ʕagala':[29,91].map(x=>o(x,60,21,cream,21,4)+o(x,60,3)).join('')+p('M29 60L48 31L61 60ZM61 60L81 31H48L43 21M91 60L76 15H90L88 22M35 20h16','none',4)+o(61,60,6,gold)+p('M61 60l6 10h6'),
 'ṭayyāra':p('M10 54L43 40L23 14L34 10L67 30L94 18Q114 13 111 24Q108 30 78 43L64 79L52 83L53 53L20 68L8 67Z',cream)+p('M10 54L7 31L15 29L31 45Z',red)+p('M52 83l1-10 16-6-5 12ZM23 14L34 10L46 17L31 24Z',sea)+rep(5,i=>o(46+9*i,45-4*i,2)),
 tazkara:'<g transform="rotate(-14 60 48)">'+p('M14 22H106V39a9 9 0 0 0 0 18V74H14V57a9 9 0 0 0 0-18Z',gold)+p('M79 23v6m0 6v6m0 6v6m0 6v6m0 6v2M89 33v30m5-30v30')+p('M48 31L53 42L66 43L56 52L59 64L48 57L37 64L40 52L30 43L43 42Z',red)+'</g>',
 'ḫarīṭa':p('M12 24L43 14L75 26L108 17V72L75 82L43 69L12 79Z',cream)+p('M43 14V69L75 82V26Z',sand)+p('M14 61C45 34 60 85 106 51','none',6)+p('M85 55Q54 21 85 17Q116 21 85 55Z',red)+o(85,31,6,white)+p('M21 32l14 11m-1-14L23 45'),
 kāmira:b(11,26,98,51,ink,8)+p('M34 27L41 15H75L82 27Z',navy)+b(12,27,96,14,sky)+o(60,51,25,cream)+o(60,51,20,navy)+o(60,51,13,ink)+o(54,44,6,sky,6,0)+b(87,30,12,7,gold,2),
 mikrofōn:b(44,7,32,51,sea,15)+p('M33 38a27 27 0 0 0 54 0M60 66V81M45 81H75','none',5)+rep(3,i=>p('M44 '+(23+i*8)+'h9m14 0h9'))+o(60,48,3,gold),
 'baṭṭāriyya':b(50,8,20,12,navy)+b(36,16,48,65,sea,7)+b(36,16,48,18,gold,5)+p('M55 25H65M60 20V30M55 74H65')+p('M63 36L48 55H58L56 68L73 47H63Z',gold),
 'sammāʕa':p('M27 36C27 68 60 48 60 75V85M93 36C93 68 60 48 60 75','none',3)+[0,1].map(i=>'<g transform="'+(i?'translate(120 0) scale(-1 1)':'')+'">'+b(22,25,12,28,cream)+o(32,26,18,white,14)+o(45,26,7,navy,12)+o(25,24,3,sea)+'</g>').join(''),
 'kaškūl':b(31,11,62,72,cream)+b(28,7,62,72,red)+b(43,22,36,22,cream,2)+p('M49 29h24M49 36h16M76 54v24',ink)+rep(6,i=>p('M23 '+(16+i*11)+'h12','none',4)),
 'mōbāyl':b(36,5,48,80,ink,8)+b(39,11,42,64,sky)+b(50,9,20,6,ink)+rep(6,i=>b(44+12*(i%3),46+12*Math.floor(i/3),8,8,[gold,white,sea,red][i%4],2))+o(60,80,2,white),
 'naḫla':palm,
 'falūka':p('M17 65L106 63L91 78H32Z',rust)+p('M52 67L43 8L96 55Z',cream)+p('M45 15L47 60L15 58Z',gold)+p('M10 81q8 6 20 0t20 0t20 0t20 0t20 0','none',3),
 gizīra:o(60,68,53,15,sky)+o(60,62,41,13,gold)+'<g transform="translate(17 9) scale(.71)">'+palm+'</g>'+p('M16 69h14m3 9h17m23-2h21'),
 'šams':o(60,46,24,gold)+rep(12,i=>'<g transform="rotate('+(i*30)+' 60 46)">'+p('M60 8v8','none',5)+'</g>'),
 'ʔamar':p('M72 10C2 0 20 109 94 70Q46 64 72 10Z',gold)+p('M86 17L90 27L100 30L90 34L86 44L82 34L72 30L82 27Z',cream),
 samak:p('M8 49Q39 9 88 43L110 25L105 48L110 71L88 56Q41 89 8 49Z',sea)+p('M37 30L65 15L73 36ZM47 69L71 78L66 64Z',gold)+o(28,44,6,white)+o(26,44,2)+p('M40 31q15 19 0 37m18-28q11 9 0 18m13-14q7 6 0 11'),
 'ʕēš':o(59,56,45,rust,21)+o(59,48,46,gold,22)+o(59,41,44,sand,23)+rep(10,i=>o(27+(19*i)%65,32+(7*i)%19,2,rust,1,0)),
 'ṭamāṭim':o(59,52,35,red,29)+p('M59 28Q56 15 66 8L71 11L65 25L87 20L72 32L82 42L60 35L44 44L48 33L28 24Z',jade)+p('M33 51q0-9 9-12','none',3),
 mōz:p('M31 13Q42 64 103 40Q80 83 38 64Q17 47 24 11Z','#f7ab29')+p('M28 9Q40 79 102 53C84 93 12 91 22 10Z','#ffdb51')+p('M28 23Q34 80 90 62')+b(20,7,11,7,jade),
 'ʕinab':p('M58 27Q73 25 73 7M60 29Q35 40 28 9Q53 8 60 29Z',jade)+[4,3,2,1].map((n,j)=>rep(n,i=>o(60+(i-(n-1)/2)*17,34+14*j,10,(i+j)%2?'#9267ae':'#71578d'))).join(''),
 'šāy':o(60,77,43,cream,7)+p('M81 35Q111 25 99 48Q93 60 80 60','none',5)+p('M30 26H86L79 75H38Z',cream)+p('M33 36H84L78 70H39Z','#bd541e')+o(58,27,28,cream,5)+p('M47 41l3 22M48 19q-9-6 0-14M67 19q-9-6 0-14'),
 'bēḍa':p('M34 55C35 32 51 9 60 9S86 32 86 55C86 89 34 89 34 55Z',cream)+p('M45 46q1-11 10-19','none',3)
};
function draw(id,alt=''){
 return `<svg viewBox="0 0 120 96" class="picArt" stroke="${ink}" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round" ${alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"'}>${o(60,81,41,'#143a421a',6,0)}${art[id]}</svg>`
}
return {draw,ids:Object.keys(art)};
})();
