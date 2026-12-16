(()=>{
'use strict';
const ASSETS={"study":"assets/study.webp","campus":"assets/campus.webp","letter":"assets/letter.webp","notes":"assets/notes.webp","coast":"assets/coast.webp","kl":"assets/kl.webp","classroom":"assets/classroom.webp","library":"assets/library.webp"};
'use strict';
const langs=['zh','ja','en','ms'], htmlLang={ja:'ja',zh:'zh-Hans',en:'en',ms:'ms'}, languageNames={ja:'日本語',zh:'简体中文',en:'English',ms:'Bahasa Melayu'};
const versions=['a','b'];
const nowChecked='2026.12.17';
let lang='ja', skin='a', page='home', item='', data;
const xl=()=>lang==='en'||lang==='ms';
const t=str=>{
 const a=str.split('|');
 if(a.length!==4||a.some(x=>!x.trim()))throw new Error('Translation missing in '+str.slice(0,75));
 return a[langs.indexOf(lang)]
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const sumStr=n=>Number(n).toLocaleString('en-GB',{maximumFractionDigits:0});
const dictionary=()=>({
 home:t("首页|ホーム|Home|Utama"),
 about:t("关于我们|当塾について|About us|Tentang kami"),
 courses:t("课程介绍|講座案内|Courses|Kursus"),
 route:t("升学路线|進学ルート|Pathways|Laluan"),
 schools:t("大学与专业|大学・学部|Programmes|Program"),
 guide:t("升学指南|受験ガイド|Guides|Panduan"),
 family:t("家长专区|保護者の方へ|Parents|Ibu bapa"),
 faq:t("常见问题|よくある質問|FAQs|Soalan lazim"),
 contact:t("升学咨询|進学相談|Enquiries|Pertanyaan"),
 ask:t("整理咨询问题|相談の準備をする|Prepare an enquiry|Sediakan pertanyaan"),
 letter:t("创始人寄语|創設者のメッセージ|A letter from our founder|Pesanan pengasas"),
 costs:t("留学预算|留学費用|Study costs|Kos pengajian"),
 source:t("资料来源|参考資料|Sources|Sumber"),
 privacy:t("隐私说明|プライバシー|Privacy|Privasi"),
 extra:t("更多|その他|More|Lagi"),
 language:t("选择语言|言語を選択|Select language|Pilih bahasa"),
 menu:t("菜单|メニュー|Menu|Menu"),
 close:t("关闭|閉じる|Close|Tutup"),
 prev:t("上一张|前の写真|Previous slide|Slaid sebelumnya"),
 next:t("下一张|次の写真|Next slide|Slaid seterusnya"),
 top:t("回到顶部|ページの先頭へ|Back to top|Kembali ke atas"),
 skip:t("跳至正文|本文へ移動|Skip to content|Terus ke kandungan"),
 nav:t("主要栏目|メインメニュー|Main navigation|Menu utama"),
 map:t("网站地图|サイトマップ|Site map|Peta laman"),
 contents:t("本页目录|このページの内容|On this page|Dalam halaman ini"),
 more:t("查看详情|詳細を見る|Learn more|Baca lagi"),
 allCourses:t("全部课程|すべての講座|All courses|Semua kursus"),
 begin:t("从我的学历出发|学歴から調べる|Start with my qualifications|Semak kelayakan saya"),
 try:t("试一道课堂例题|授業の例題を試す|Try a practice question|Cuba satu latihan"),
 watch:t("查看课程|講座を見る|Explore courses|Lihat kursus"),
 read:t("读 Amber 的信|Amber の手紙を読む|Read Amber’s letter|Baca surat Amber"),
 compare:t("比较大学项目|大学の入試を比べる|Compare programmes|Bandingkan program"),
 seeGuides:t("全部指南|ガイド一覧|All guides|Semua panduan"),
 askMore:t("整理想问老师的问题|先生への質問をまとめる|Prepare questions for a tutor|Sediakan soalan untuk guru"),
 remember:t("勾选后可带到咨询草稿。|選択した内容は相談文に反映されます。|Your selections can be added to an enquiry draft.|Pilihan anda boleh disertakan dalam draf pertanyaan."),
 nextStep:t("下一步|次の一歩|Next step|Langkah seterusnya"),
 save:t("下载文本|テキストを保存|Save text|Simpan teks"),
 print:t("打印或存为 PDF|印刷・PDF 保存|Print or save as PDF|Cetak atau simpan PDF"),
 copy:t("复制|コピー|Copy|Salin"),
 copied:t("已复制|コピーしました|Copied|Disalin"),
 manual:t("请复制已选中的文字。|選択した文をコピーしてください。|Please copy the selected text.|Sila salin teks yang dipilih."),
 saved:t("已请求浏览器下载。|ブラウザーで保存先をご確認ください。|Check your browser downloads.|Semak muat turun pelayar anda."),
 reset:t("重置|リセット|Reset|Tetapkan semula"),
 sourceCheck:t("查阅官网|公式資料を確認|Official references|Rujukan rasmi"),
 reviewed:t("资料核对日|資料確認日|Checked on|Disemak pada"),
 official:t("以所申请年度、学部及入试方式的最新招生简章为准。|志望年度・学部・入試方式ごとに、最新の募集要項をご確認ください。|Check the latest guidelines for your intake, faculty and admission track.|Rujuk panduan kemasukan terkini mengikut sesi, fakulti dan kaedah permohonan."),
 tag:t("马来西亚赴日升学私塾|マレーシアの学生のための日本進学塾|Online tuition for Malaysian applicants to Japan|Bimbingan dalam talian dari Malaysia ke Jepun"),
 disclosure:t("人物与场景为 AI 生成的情境图，非师生或校舍实拍。|人物・風景は AI によるイメージで、実際の講師・生徒・校舎とは異なります。|AI-generated scenes illustrate student life. They do not depict our staff, students or premises.|Imej janaan AI menggambarkan suasana pembelajaran. Individu dan kampus dalam imej bukan warga atau premis sebenar kami."),
 noSend:t("咨询渠道筹备中。这里仅在本机整理草稿，内容不会发给老师。|相談窓口は準備中です。ここでは端末内で下書きを作成できます。先生には送信されません。|Our enquiry channels are being set up. Drafts stay on this device and are not sent to a tutor.|Saluran pertanyaan sedang disediakan. Draf kekal pada peranti ini dan tidak dihantar kepada guru."),
 quiet:t("不收集表单资料，刷新或关闭页面后填写内容会清除。|入力内容は収集しません。再読み込みやページを閉じると消えます。|We do not collect entries. Closing or reloading this page clears them.|Kami tidak mengumpul maklumat yang diisi. Draf dipadam apabila halaman dimuat semula atau ditutup."),
 price:t("班期、课时及学费将在开课前公布。|開講日・授業時間・受講料は開講前にお知らせします。|Dates, teaching hours and tuition fees will be announced before courses start.|Tarikh, jumlah jam pengajaran dan yuran akan diumumkan sebelum kelas bermula."),
 preU:t("望屿承学提供升学辅导，不能补足学历年限，也不颁发指定预科的结业证明。|当塾の受験指導で学校教育の年数を補うことはできません。指定の準備教育課程の修了証も発行しません。|Our tuition does not add years of formal schooling or confer a designated university preparatory certificate.|Kelas kami tidak menambah tahun persekolahan rasmi atau memberikan sijil tamat kursus persediaan universiti yang ditetapkan."),
 dept:t("学部指日本大学的本科院系。|ここでは学部への進学を扱います。|We focus on undergraduate admissions.|Kami menumpukan pada kemasukan ke peringkat ijazah sarjana muda."),
 sample:t("示例|例|Example|Contoh")
});
const altText=()=>({
 study:t("阳光照进书房，学生在电脑旁写笔记。|陽の差す窓辺で、パソコンを見ながらノートを取る生徒。|A student taking notes by a sunlit window during an online lesson.|Seorang pelajar mencatat nota di tepi tingkap sewaktu kelas dalam talian."),
 coast:t("背着书包的学生沿着海边小路走向绿色电车。|海辺の坂道を歩く学生と、踏切を渡る緑の電車。|A student walks downhill towards a green train by the sea.|Seorang pelajar menuruni bukit ke arah kereta api hijau di tepi laut."),
 classroom:t("学生对着笔记本电脑练习回答问题。|パソコンに向かって面接の練習をする生徒。|A student rehearsing an interview on a video call.|Pelajar berlatih untuk temu duga melalui panggilan video."),
 campus:t("绿荫下，学生走向红砖教学楼。|木漏れ日を浴びて赤れんがの校舎へ向かう学生たち。|Students walking towards a red-brick building under leafy trees.|Pelajar menuju ke bangunan bata merah di bawah rimbunan pokok."),
 notes:t("书桌上的记忆卡和铅笔。|机の上に置いた単語カードと鉛筆。|Flashcards and a pencil on a desk.|Kad imbas dan pensel di atas meja."),
 kl:t("马来西亚吉隆坡的街区与远处的双峰塔。|クアラルンプールの街並みと奥に見えるツインタワー。|The Twin Towers over a Kuala Lumpur neighbourhood.|Menara Berkembar di sebalik deretan kedai di Kuala Lumpur."),
 letter:t("木桌上的信、钢笔和海岛照片。|木の机に置かれた手紙と万年筆、島の写真。|A letter, a fountain pen and a photograph of an island.|Surat, pen dan sekeping foto pulau di atas meja kayu."),
 library:t("两名学生在图书馆讨论。|大学の図書館で話し合う学生たち。|Two students discussing a book in a library.|Dua pelajar berbincang di perpustakaan.")
});
const symbols={
 right:'M4 12h16m-6-6 6 6-6 6',left:'M20 12H4m6-6-6 6 6 6',up:'M12 20V4M5 11l7-7 7 7',out:'M5 19 19 5M6 5h13v13',
 tiny:'m9 6 6 6-6 6',down:'m6 9 6 6 6-6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
 globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3c-5 4.7-5 13.3 0 18 5-4.7 5-13.3 0-18Z',
 talk:'M4 17a8 8 0 0 1-1.3-4.5C2.7 7.4 6.6 4 12 4s9.3 3.4 9.3 8.5c0 5.2-4.3 8-9.3 8-1.4 0-2.6-.2-3.7-.7L3 21l1-4ZM8 11.7h.1m3.85 0h.1m3.85 0h.1',
 menu:'M2 5h20M2 12h20M2 19h20',close:'M4 4l16 16M20 4 4 20',
 book:'M12 6.5Q7 3.5 2 5v14q5-1.5 10 1.5Q17 17.5 22 19V5q-5-1.5-10 1.5v14',
 compass:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM8 16l2.6-5.4L16 8l-2.6 5.4L8 16Z',
 school:'m2 8 10-5 10 5-10 5ZM5 11v6c4 3 10 3 14 0v-6M22 9v6',
 paper:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4',
 kana:'M3 6h11m-5-3C7 11 8 16 10 20m5-12c-2 7-11 16-12 10-1-5 8-9 13-7 6 2 6 8-1 10',
 math:'M2 17h4l3 4 5-18h8m-8 9 6 7m0-7-6 7', science:'M9 3h6m-5 0v6l-6 9q-1 3 2 3h12q3 0 2-3l-6-9V3M7 14h10m-7 3h.2m4 1h.2',
 world:'M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18ZM5 7l4 4 2-1 2 3-4 3 1 4M18 6l-4 3 2 2 4-1',
 check:'M4 12.5 9.5 18 20 6',print:'M6 9V3h12v6M6 17H2V9h20v8h-4m-12-3h12v7H6zM17 12h1',
 copy:'M9 8h12v13H9zM15 5V3H3v13h3',save:'M3 16v5h18v-5M12 3v12m-5-5 5 5 5-5',
 mail:'M2 5h20v14H2ZM2 6l10 8L22 6',search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 cal:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 4h.3m4.6 0h.3m4.5 0h.3M7 17h.3m4.6 0h.3',
 pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 0 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
 star:'m12 2 2.7 6.5 7 .8-5.4 4.8 1.6 7-5.9-3.6L6.1 21l1.6-7-5.4-4.8 7-.8z',
 family:'M3 10l9-7 9 7m-16-1v11h14V9M10 20v-6h4v6',
 pencil:'M3 21l1.4-5.3L17 3.1q1.3-1.3 2.6 0l1.3 1.3q1.3 1.3 0 2.6L8.3 19.6 3 21Zm12-16 4 4M5 15l4 4'
};
const icon=(name,size=21)=>`<svg class="ico" aria-hidden="true" focusable="false" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[name]}"/></svg>`;
function emblem(theme=skin){
 const a=`<path fill="#b3442b" d="M24.3 13.9C23.6 8.75 27.7 5 32 5c4.4 0 8.1 3.2 8.2 8.4.1 4.3-3.7 8.4-8.5 8-4.8-.3-7.1-3.6-7.4-7.5Z"/>
 <g fill="none" stroke="currentColor" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round">
 <path d="M3 35.7c6.4-.6 11.7-5.3 15.2-10 2.3-3.2 3.8-3.7 6.6.2 1.6 2.3 3.6 4.7 5 5.4M22.6 35.3c7-2.3 13.8-10.7 18.6-15.5 1.4-1.5 3-1.6 4.4.4 4 5.4 6.3 12 15.1 15.5"/>
 <path d="M32.3 36c4.4-1.2 8.5-4.5 11.1-7 4.1 4 5.1 5.2 7.8 6.2M4 41.3c10-.9 19 1.2 27.8 6 6.9-4.1 17.2-6.3 28-6.2M4 48.7c9.2-.6 18 1.2 27.6 6 9.5-4.8 18.8-6.6 28.5-6.2"/>
 <path d="M10 16.8q4.5-.2 6.1 3.2 1-3.6 4-4.5M49.2 11q2.5 0 3.7 2.9 1.3-3.8 5-4.8" stroke-width="2.1"/></g>`;
 const b=`<path d="M28.5 3.8A28.3 28.3 0 0 0 6 43c9.5-.5 15.4 2.9 25.8 9 12.5-7.3 16.8-9.4 26-9.5A28.4 28.4 0 0 0 29 3.8ZM14 38c6.9-5 12.6-9.8 17.7-17.8L31 44c-5.2-3.2-11-5.8-17-6Zm21.5 2.9.8-11.6c2.8 3.3 5.3 5.4 10.6 7.6-4.5.6-7.6 1.8-11.4 4Z" fill="currentColor" fill-rule="evenodd"/>
 <path d="M9 49c8.3-.2 13.5 3.1 22.8 8.4 9.8-5.9 15.5-8.7 23.2-8.7" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" fill="none"/>
 <circle fill="#ee9955" cx="41.5" cy="18.3" r="5.6"/>`;
 return `<svg class="crest" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 62" width="62" height="60" aria-hidden="true">${theme==='a'?a:b}</svg>`
}
const brand=()=>`<a href="${href('home')}" class="brand" aria-label="望屿承学 Nozoshima · ${data.u.home}">${emblem()}<span class="names"><b lang="zh-Hans">望屿承学</b><span>Nozoshima</span></span></a>`;
const underline=()=>`<svg class="dash" viewBox="0 0 235 12" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M1 8C34 3 119-2 197 2c10 .7 29 2 36 5.1C168 3 83 5 8 11.2 3 11 0 10 1 8Z"/></svg>`;
const founderText=()=>[
 t("在我自己的赴日留学经历中，由于当时对日本升学制度的了解不足，也缺乏获取信息的渠道，我曾因此耽误了整整一年的时间。|私自身、日本への留学を目指していた頃、日本の進学制度を十分に理解しておらず、必要な情報をどこで得られるのかも分かりませんでした。そのため、進学までに丸一年、余分に時間がかかってしまいました。|When I was preparing to study in Japan, I knew too little about how university admissions worked and had few ways to find the information I needed. It cost me a whole year.|Semasa membuat persediaan untuk melanjutkan pelajaran ke Jepun, saya kurang memahami sistem kemasukan ke universiti di sana. Saya juga tidak tahu di mana hendak mencari maklumat yang diperlukan. Akibatnya, pengajian saya tertangguh selama setahun."),
 t("那时的我常常在想，如果马来西亚有一家真正了解日本升学制度、能够站在学生的角度提供专业指导的教育机构，或许我就能少走一些弯路，更早地实现自己的目标。|当時、よく考えていました。日本の進学制度に詳しく、学生の立場に立って専門的なアドバイスをしてくれる教育機関がマレーシアにあったなら、あれほど遠回りをせず、もっと早く目標をかなえられたかもしれない、と。|Back then, I often wished there had been a place in Malaysia where someone who really understood the Japanese admissions system could guide me from a student’s point of view. I might have avoided a few wrong turns and reached my goal sooner.|Ketika itu, saya sering terfikir, alangkah baiknya jika di Malaysia ada sebuah institusi pendidikan yang benar-benar memahami sistem kemasukan ke universiti di Jepun dan mampu memberikan bimbingan profesional dari sudut pandang pelajar. Mungkin saya dapat mengelakkan beberapa kesilapan dan mencapai matlamat lebih awal."),
 t("正是这段亲身经历，成为了我创立这家教育机构的初心。|この経験が、私がこの塾を立ち上げた原点です。|That experience is what led me to start this school.|Pengalaman itulah yang mendorong saya menubuhkan institusi pendidikan ini."),
 t("我希望通过整合日本的教育资源，为学生提供更透明、准确且全面的升学信息，让每一位学生都能根据自己的能力、兴趣与未来规划，找到真正适合自己的升学道路。|日本の教育に関する資料や知見を集め、進学に必要な情報を、分かりやすく、正確に、幅広く届けたいと思っています。一人ひとりが自分の力や興味、将来の計画に照らして、本当に自分に合った進路を見つけられるように。|I want to bring together educational resources from Japan and make admissions information clearer, more accurate and more complete. Every student should be able to find a path that suits their abilities, interests and plans for the future.|Saya mahu menghimpunkan sumber pendidikan dari Jepun supaya maklumat tentang peluang pengajian lebih telus, tepat dan menyeluruh. Harapan saya agar setiap pelajar dapat menemukan laluan yang benar-benar sesuai dengan kebolehan, minat dan rancangan masa hadapan mereka."),
 t("教育的意义，不仅在于帮助学生进入理想的大学，更在于让他们拥有选择未来的能力。我希望没有任何一位学生，因为信息差而错失机会，也不希望他们因为缺乏正确的指导，而浪费宝贵的青春与时间。|教育には、志望大学への合格を支えるとともに、自分の未来を自分で選ぶ力を育む役割があると考えています。情報が届かなかったために機会を逃したり、適切な助言を得られずにかけがえのない青春の時間を無駄にしたりする学生が、一人もいないようにしたいのです。|Helping students enter the university they hope for is one part of education. What matters even more is giving them the ability to choose their own future. I hope no one misses an opportunity because they lacked information, or loses precious years of their youth because they could not find sound guidance.|Pendidikan membantu pelajar memasuki universiti impian mereka. Lebih penting lagi, pendidikan membolehkan mereka memilih masa hadapan sendiri. Saya berharap tiada pelajar yang terlepas peluang kerana tidak mendapat maklumat, atau membazirkan masa muda yang berharga kerana tidak mendapat bimbingan yang tepat."),
 t("我们无法替学生决定未来，但我们希望成为他们探索未来道路上值得信赖的引路人。|私たちが学生の未来を決めることはできません。自分の道を探すときに、安心して頼れる案内役でありたいと思っています。|We cannot decide our students’ futures for them. We hope to be guides they can trust as they explore the possibilities ahead.|Kami tidak boleh menentukan masa hadapan pelajar bagi pihak mereka. Kami berharap dapat menjadi pembimbing yang boleh dipercayai sepanjang mereka meneroka haluan hidup sendiri.")
];
const who=()=>({
 founder:t("创始人|創設者|Founder|Pengasas"),
 teacher:t("Panda 老师|Panda 先生|Panda|Cikgu Panda"),
 director:t("教务总监|教務責任者|Academic director|Pengarah akademik"),
 note:t("我曾因此耽误了整整一年的时间。|進学までに丸一年、余分に時間がかかってしまいました。|It cost me a whole year.|Akibatnya, pengajian saya tertangguh selama setahun."),
 bio:t("2010 年赴日，先读语言学校，后毕业于早稻田大学理工科。|2010年に来日。日本語学校を経て、早稲田大学の理工系を卒業しました。|Panda moved to Japan in 2010, first studying at a Japanese language school and later graduating in science and engineering from Waseda University.|Panda ke Jepun pada 2010 untuk belajar di sekolah bahasa Jepun dan kemudian memperoleh ijazah dalam bidang sains dan kejuruteraan dari Universiti Waseda."),
 teaching:t("2011 年开始在日本私塾从事升学辅导，曾负责文科、理科和艺术方向的教学。|2011年に日本の進学塾で受験指導を始め、文系・理系・芸術系の各分野で指導を担当しました。|Panda began tutoring at a preparatory school in Japan in 2011 and has taught students in the humanities, sciences and arts.|Panda mula membimbing pelajar di pusat tuisyen di Jepun pada 2011 dan pernah mengajar dalam bidang kemanusiaan, sains dan seni."),
 job:t("在望屿承学负责课程设计、师资安排与升学规划。为回答学生「考试一定要去日本吗」，团队查阅了 151 所日本大学的招生资料，把授课语言、考核方式和考试地点分开核对。|当塾でカリキュラム作成、講師の配置、進路指導を担当。「受験のために日本へ行く必要があるのか」という疑問に答えるため、チームで日本の大学151校の入試資料を調べ、授業言語、選考方法、受験地を分けて確認しました。|At Nozoshima, Panda oversees course design, teaching staff and study plans. To answer “Do I have to fly to Japan for the exam?”, the team reviewed admissions information from 151 Japanese universities, checking the teaching language, selection method and exam location separately.|Di Nozoshima, Panda menyelia reka bentuk kursus, penugasan guru dan perancangan pengajian. Bagi menjawab soalan “Perlukah saya ke Jepun untuk peperiksaan?”, pasukan kami menyemak maklumat kemasukan 151 universiti di Jepun, termasuk bahasa pengantar, kaedah pemilihan dan lokasi peperiksaan."),
 scope:t("151 所是查阅资料的院校数，不代表合作院校或录取成绩。|151校は調査対象の大学数です。提携校数や合格実績を示すものではありません。|The count covers institutions researched. It does not represent partnerships or acceptances.|Angka ini merujuk kepada universiti yang dikaji, bukan bilangan rakan kerjasama atau tawaran kemasukan.")
});
const courseGroups=()=>[
 t("全部课程|すべて|All|Semua"),
 t("英文项目|英語学位|English degrees|Ijazah bahasa Inggeris"),
 t("日语与 EJU|日本語とEJU|Japanese & EJU|Bahasa Jepun & EJU"),
 t("出愿与校内考|出願・大学別対策|Applications & tests|Permohonan & ujian")
];
const courses=()=>[
{ id:'english',group:1,photo:'library',ref:['wasedaEn','pearl'],icon:'globe',
 name:t("英文授课项目申请|英語学位プログラムへの出願|English-taught degrees|Program ijazah dalam bahasa Inggeris"),
 short:t("英文项目申请|英語学位への出願|English degrees|Ijazah dalam bahasa Inggeris"),
 lead:t("用英语读日本大学，从选专业、核对考试到英文文书与面试。|英語で学べる学部選びから、必要な試験、英文エッセイ、面接の準備まで。|Find a degree taught in English and prepare for its tests, essays and interviews.|Pilih program, semak ujian yang diperlukan dan sediakan esei serta temu duga dalam bahasa Inggeris."),
 fit:t("习惯用英语学习，正在读独中、国际学校或大学预科，想先用已有的学科优势申请日本大学。|英語で学ぶことに慣れていて、独立中学・インターナショナルスクール・大学進学前の課程などで学んだことを生かしたい方。|You are comfortable studying in English and want to apply using your independent school, international school or pre-university background.|Anda selesa belajar dalam bahasa Inggeris dan mahu memanfaatkan latar belakang sekolah persendirian, sekolah antarabangsa atau prauniversiti."),
 steps:[
 t("选两门名字相似的专业，比较一年级必修课、校区和毕业要求。|名前の似た二つの専攻を選び、1年次の必修科目、キャンパス、卒業要件を比較します。|Compare the first-year core modules, location and graduation requirements of two similarly named degrees.|Bandingkan subjek wajib tahun pertama, kampus dan syarat bergraduat bagi dua program yang namanya hampir sama."),
 t("把学术成绩、英语证明、推荐信和各自的截止时间列成表，确认谁负责送分。|学業成績、英語スコア、推薦状の締切を表にし、提出者も確認します。|Record academic results, English scores and references with their deadlines and who must send each item.|Catat keputusan akademik, skor bahasa Inggeris, surat sokongan, tarikh akhir dan pihak yang perlu menghantarnya."),
 t("用中文梳理经历，自己写第一稿。老师追问细节，再用英文练习回答。|経験を中国語で整理し、自分で初稿を書きます。講師が具体的に質問し、英語で答える練習をします。|Discuss an experience in Mandarin, write your first draft, then answer follow-up questions in English.|Bincangkan pengalaman anda dalam bahasa Mandarin, tulis draf pertama sendiri dan jawab soalan susulan dalam bahasa Inggeris.")],
 output:t("一张项目要求对照表和一份自己能解释的英文文书提纲。|プログラムの比較表と、自分の言葉で説明できる英文エッセイの構成案。|A requirements table and an essay outline you can explain in your own words.|Jadual perbandingan syarat dan rangka esei yang boleh anda jelaskan sendiri."),
 quiz:[t("申请环境方向，要用亲身观察开头。哪句更具体？|環境分野を志望するきっかけとして、自分の観察が具体的に伝わるのはどちらですか。|Which opening gives a more concrete personal reason to study the environment?|Ayat manakah yang menunjukkan sebab peribadi yang lebih khusus untuk mengkaji alam sekitar?"),"I have always cared about our planet.","I measured how long the shade lasted at our school bus stop.",1,
 t("第二句有地点、有行动。下一步写下你观察到的差异，再联系想修的课程。示例只供练习，请使用自己的真实经历。|場所と行動が分かります。次は観察した違いを志望先の授業と結び付けましょう。例文をそのまま使わず、自分の実体験を書いてください。|The second sentence shows a place and an action. Explain what you noticed and connect it to a module. Use only your own experiences in an application.|Ayat kedua menyebut tempat dan tindakan. Terangkan pemerhatian anda dan kaitkannya dengan subjek pilihan. Gunakan pengalaman sebenar anda dalam permohonan.")]},
{ id:'nihongo',group:2,photo:'notes',icon:'kana',ref:['starter'],
 name:t("从零开始的日语课|はじめての日本語|Japanese from the beginning|Asas bahasa Jepun"),
 short:t("基础日语|基礎日本語|Japanese basics|Asas bahasa Jepun"),
 lead:t("从五十音到听懂课堂指令，用中文讲清句型和用法。|五十音から教室でのやり取りまで、中国語で文法や使い方を解説します。|From kana to classroom instructions, with grammar explained in Mandarin.|Daripada kana hingga arahan di kelas, dengan penjelasan tatabahasa dalam bahasa Mandarin."),
 fit:t("刚开始学日语，或看得懂汉字、开口时却组织不好句子。|日本語を始めたばかりの方や、漢字は読めても話すときに文を組み立てにくい方。|You are starting from scratch, or can recognise kanji but struggle to form sentences aloud.|Anda baru bermula atau boleh mengenali kanji tetapi sukar membina ayat ketika bercakap."),
 steps:[t("听辨长短音和促音，把容易混淆的词录下来对比。|長音と促音を聞き分け、間違いやすい言葉を録音して比べます。|Listen for vowel length and doubled consonants. Record commonly confused words and compare them.|Bezakan vokal panjang dan konsonan berganda. Rakam dan bandingkan perkataan yang mudah dikelirukan."),
 t("用通学、借书、约时间等情境，练习助词和动词变化。|通学、図書館の利用、予定の相談を題材に助詞や動詞の活用を練習します。|Practise particles and verb forms in conversations about commuting, borrowing books and making plans.|Latih partikel dan bentuk kata kerja semasa berbual tentang perjalanan, meminjam buku dan membuat janji."),
 t("把熟悉的一天讲给老师听，改完再讲一次。|いつもの一日を講師に話し、訂正したところを意識してもう一度話します。|Describe an ordinary day, work through corrections and tell the story again.|Ceritakan hari biasa anda, semak pembetulan dan cuba sekali lagi.")],
 output:t("一段能说出口的日语自我介绍和一页易错音笔记。|声に出せる自己紹介と、発音の注意点をまとめたノート。|A spoken introduction and a personal pronunciation list.|Pengenalan diri secara lisan dan senarai sebutan untuk diperbaiki."),
 quiz:[t("「図書館（　）勉強します。」在哪里学习，用哪个助词？|「図書館（　）勉強します。」どの助詞を入れますか。|Which particle completes 「図書館（　）勉強します。」?|Pilih partikel yang sesuai untuk 「図書館（　）勉強します。」"),"で","に",0,
 t("动作发生的场所用「で」。对照读一遍「図書館に行きます」，这里的「に」表示目的地。|動作の場所には「で」を使います。「図書館に行きます」の「に」は行き先です。|Use で for the location of an action. Compare 図書館に行きます, where に marks a destination.|Gunakan で untuk tempat berlakunya tindakan. Dalam 図書館に行きます pula, に menandakan destinasi.")]},
{ id:'ejujp',group:2,photo:'study',icon:'book',ref:['syllabus','past','kl'],
 name:t("EJU 留考日语|EJU 日本語対策|EJU Japanese|Bahasa Jepun untuk EJU"),
 short:t("留考日语|EJU 日本語|EJU Japanese|Bahasa Jepun EJU"),
 lead:t("读解、听解、听读解和记述，练习在时间内找到依据、写出观点。|読解・聴解・聴読解・記述で、根拠を見つけ、時間内に考えを伝える力を磨きます。|Read, listen, integrate charts and audio, and state a position under time pressure.|Berlatih membaca, mendengar, memadankan audio dengan rajah dan menulis pendapat dalam masa terhad."),
 fit:t("已有基础日语，读长文容易反复回看，听到数字或转折常跟不上。|基礎を学び終え、長文の読み戻りや、数字・話の転換を聞き取ることに課題を感じる方。|You know the basics but keep rereading long passages or miss numbers and shifts in an argument.|Anda sudah mempunyai asas tetapi kerap membaca semula petikan panjang atau terlepas angka dan perubahan hujah."),
 steps:[t("给每段写一句短标题，用线标出主张和例子。|段落ごとに見出しを付け、主張と例を区別します。|Add a heading to each paragraph and separate the main point from examples.|Berikan tajuk bagi setiap perenggan dan asingkan hujah utama daripada contoh."),
 t("先看图表的单位，再听说话人修正了哪个数字。|図表の単位を見てから、話し手が言い直した数値を聞き取ります。|Check the chart units, then listen for corrections to the numbers.|Semak unit dalam carta, kemudian dengar angka yang dibetulkan oleh penutur."),
 t("限时写一段观点和理由，逐句检查例子是否支持结论。|時間を決めて意見と理由を書き、具体例が結論を支えているかを見直します。|Write a timed paragraph and check whether its example supports the claim.|Tulis perenggan mengikut had masa dan semak sama ada contoh menyokong pendapat.")],
 output:t("一页按错因整理的笔记和一篇修改前后的短文。|間違えた理由を整理したノートと、推敲前後の短文。|An error log and two drafts showing how your argument changed.|Catatan punca kesilapan serta karangan sebelum dan selepas disunting."),
 quiz:[t("「駅からは遠い。とはいえ、毎朝バスが来るので困らない。」作者想强调什么？|「駅からは遠い。とはいえ、毎朝バスが来るので困らない。」筆者が伝えたいことは？|「駅からは遠い。とはいえ、毎朝バスが来るので困らない。」What is the main point?|「駅からは遠い。とはいえ、毎朝バスが来るので困らない。」Apakah isi utama?"),t("车站很远，出行不便。|駅が遠くて不便だ。|The distance is a problem.|Jarak itu menyusahkan."),t("虽然远，有巴士就不成问题。|遠いが、バスがあるので困らない。|The bus makes the distance manageable.|Bas memudahkan perjalanan walaupun jauh."),1,
 t("「とはいえ」表示转折。记下前面的事实，再看作者在后半句怎样评价。|「とはいえ」の後で、前の事実に対する筆者の判断が述べられています。|The turn comes at とはいえ. What follows is the writer’s judgement about the distance.|Peralihan berlaku pada とはいえ. Bahagian selepasnya menunjukkan penilaian penulis.")]},
{ id:'social',group:2,photo:'kl',ref:['syllabus','past','eju'],icon:'world',
 name:t("EJU 文科综合|EJU 総合科目|EJU Japan and the World|Jepun dan Dunia dalam EJU"),
 short:t("文科综合|総合科目|Japan and the World|Jepun dan Dunia"),
 lead:t("结合地图、统计表与事件时间线，理解历史、地理、政治和经济。|地図・統計・年表を使って、地理、歴史、政治、経済をつなげます。|Connect geography, history, politics and economics through maps, charts and timelines.|Hubungkan geografi, sejarah, politik dan ekonomi melalui peta, carta dan garis masa."),
 fit:t("目标学部指定综合科目，希望把记住的知识用在新材料里。|志望学部が総合科目を指定しており、知識を初見の資料問題に生かしたい方。|Your chosen department requires this subject and you want to apply facts to unfamiliar sources.|Fakulti pilihan memerlukan subjek ini dan anda mahu menggunakan pengetahuan untuk mentafsir bahan baharu."),
 steps:[t("从吉隆坡和东京的通勤图出发，区分位置、人口与交通的关系。|クアラルンプールと東京の通勤地図を例に、立地・人口・交通の関係を読みます。|Compare commuting maps of Kuala Lumpur and Tokyo to relate transport to where people live.|Bandingkan peta perjalanan di Kuala Lumpur dan Tokyo untuk memahami hubungan antara pengangkutan dan penduduk."),
 t("读两张统计图时先圈单位、年份和分母。|統計グラフの単位、年、割合の分母を先に確認します。|Check units, dates and the denominator before comparing graphs.|Semak unit, tahun dan penyebut dahulu sebelum membandingkan graf."),
 t("限时选答案，逐条指出其他选项违反了哪项条件。|制限時間内に解き、誤った選択肢がどの条件に反するか説明します。|Answer under time pressure, then explain why each distractor fails.|Jawab dalam had masa dan terangkan kesilapan setiap pilihan lain.")],
 output:t("一张主题关系图和自己的图表读题顺序。|テーマ別の関連図と、自分に合った資料の読み方。|A concept map and a repeatable way to interpret data.|Peta konsep dan kaedah membaca data secara teratur."),
 quiz:[t("假设甲市 100 万人中 40% 搭电车，乙市 60 万人中 60% 搭电车。哪座城市搭电车的人更多？|A市は100万人の40％、B市は60万人の60％が電車を使います。利用者数が多いのは？|40% of City A’s one million people take the train. In City B, 60% of 600,000 do. Which has more rail users?|40% daripada sejuta penduduk A dan 60% daripada 600,000 penduduk B menaiki kereta api. Bandar mana mempunyai lebih ramai pengguna?"),t("甲市|A市|City A|Bandar A"),t("乙市|B市|City B|Bandar B"),0,
 t("甲市 40 万，乙市 36 万。先看题目要比较人数还是比例。|A市は40万人、B市は36万人。人数と割合のどちらを問う問題かを見分けましょう。|400,000 in A and 360,000 in B. Check whether the question asks for a count or a share.|A mempunyai 400,000 orang dan B mempunyai 360,000 orang. Bezakan bilangan dengan peratusan.")]},
{ id:'math',group:2,photo:'notes',ref:['syllabus','past','eju'],icon:'math',
 name:t("EJU 数学 1 与数学 2|EJU 数学コース1・2|EJU Mathematics 1 & 2|Matematik EJU 1 dan 2"),
 short:t("EJU 数学|EJU 数学|EJU Mathematics|Matematik EJU"),
 lead:t("按目标学部指定的考试范围，衔接校内数学和留考题型。|志望学部の指定に沿って、高校で学んだ数学をEJUの問題につなげます。|Match the maths you studied at school to the course your department specifies.|Padankan matematik di sekolah dengan kursus yang ditetapkan oleh fakulti."),
 fit:t("学过相关数学，但还不确定选哪一卷，或卡在日语术语和题目条件。|コースの選び方や、日本語の用語、問題文の条件整理に迷っている方。|You have studied maths but need help with the course choice, terminology or wording.|Anda pernah belajar matematik tetapi memerlukan bantuan memilih kursus dan memahami istilah atau syarat soalan."),
 steps:[t("先查所报学部要求的数学卷别和可用的出题语言。|必要なコースと認められる出題言語を募集要項で確認します。|Check the course and permitted test language in your faculty’s guidelines.|Semak kursus dan bahasa soalan yang diterima dalam panduan fakulti."),
 t("用函数图像理解定义域和最值，把题干条件标在图上。|関数のグラフに条件を書き込み、定義域と最大・最小を考えます。|Mark constraints on a graph and use them to reason about the domain and extrema.|Tandakan syarat pada graf untuk memahami domain, nilai maksimum dan minimum."),
 t("记录每题用时，重做出错的步骤，再换一个条件验证方法。|所要時間を記録し、間違えた箇所を解き直して条件を変えた問題に挑戦します。|Time each problem, repeat the step that went wrong, then change one condition.|Catat masa bagi setiap soalan, ulang langkah yang silap dan cuba dengan satu syarat baharu.")],
 output:t("一份需要补的知识点清单和一组能独立复做的同类题。|補強したい単元一覧と、自分で解き直せる類題。|A list of topics to revisit and similar problems to solve unaided.|Senarai topik ulang kaji dan soalan sejenis untuk diselesaikan sendiri."),
 quiz:[t("当 0 ≤ x ≤ 2 时，y = (x − 3)² 的最小值是多少？|0 ≤ x ≤ 2 のとき、y = (x − 3)² の最小値は？|For 0 ≤ x ≤ 2, what is the minimum of y = (x − 3)²?|Jika 0 ≤ x ≤ 2, apakah nilai minimum y = (x − 3)²?"),"0","1",1,
 t("顶点的横坐标 3 不在区间内。区间里最接近 3 的是 2，代入得 1。|頂点の x 座標は3で範囲外です。範囲内で3に最も近い2を代入すると1です。|The vertex at x = 3 is outside the interval. The closest allowed value is x = 2, giving y = 1.|Puncak pada x = 3 berada di luar julat. Nilai yang dibenarkan paling hampir ialah x = 2 dan menghasilkan y = 1.")]},
{ id:'science',group:2,photo:'library',ref:['syllabus','past','eju'],icon:'science',
 name:t("EJU 理科选科与训练|EJU 理科の選択と演習|EJU science subjects|Subjek sains EJU"),
 short:t("EJU 理科|EJU 理科|EJU Science|Sains EJU"),
 lead:t("先看物理、化学、生物的指定组合，再按学科练读图和计算。|物理・化学・生物の指定の組み合わせを確認し、科目ごとに図の読み取りや計算を練習します。|Check the required pairing of physics, chemistry and biology before practising problems.|Semak gabungan fizik, kimia dan biologi yang diperlukan sebelum membuat latihan."),
 fit:t("目标是理工或生命科学，需要把本校学过的内容和日本大学要求对起来。|理工系・生命科学系を志望し、学校の履修内容と入試の範囲を照らし合わせたい方。|You are considering engineering or life sciences and need to map your school subjects to entrance requirements.|Anda berminat dalam bidang kejuruteraan atau sains hayat dan ingin memadankan subjek sekolah dengan syarat kemasukan."),
 steps:[t("为每个志愿标出必选科目，再找出能同时满足的组合。|各志望先の必須科目を書き出し、共通して使える組み合わせを探します。|Mark required subjects for each choice, then look for a combination accepted by all.|Senaraikan subjek wajib bagi setiap pilihan dan cari gabungan yang diterima oleh semua."),
 t("练习把题目中的单位、图例和实验条件转换成已知量。|単位・凡例・実験条件から、分かっている量を取り出す練習をします。|Extract known quantities from units, legends and experiment conditions.|Kenal pasti kuantiti yang diketahui melalui unit, petunjuk graf dan syarat eksperimen."),
 t("用中文解释自己的解题过程，再回到原题语言重做。|中国語で解法を説明してから、出題言語に戻って解き直します。|Explain your method in Mandarin, then solve it again in the test language.|Terangkan kaedah anda dalam bahasa Mandarin, kemudian jawab semula dalam bahasa ujian.")],
 output:t("一份选科依据和一页按知识点归类的错题记录。|選択科目の根拠と、単元別の復習ノート。|A reasoned subject choice and an error log grouped by topic.|Pilihan subjek dengan alasan serta catatan kesilapan mengikut topik."),
 quiz:[t("假设甲专业必考物理，乙专业必考化学，两者均允许另一科任选。只考一次理科，哪组同时符合？|仮にA専攻は物理、B専攻は化学が必須で、もう1科目は自由です。1回の受験で両方を満たせる組み合わせは？|Suppose A requires physics and B requires chemistry. Each accepts either remaining subject as the second. Which pair covers both?|Andaikan A mewajibkan fizik dan B mewajibkan kimia. Subjek kedua bebas dipilih. Gabungan manakah memenuhi kedua-dua syarat?"),t("物理和化学|物理と化学|Physics and chemistry|Fizik dan kimia"),t("物理和生物|物理と生物|Physics and biology|Fizik dan biologi"),0,
 t("先满足两边的必选科目。EJU 理科从三科里选两科，同一次不能兼考理科和综合科目。|両方の必須科目を優先します。EJU理科は3科目から2科目を選び、総合科目との同時受験はできません。|Cover both compulsory subjects. EJU science uses two of three subjects and cannot be taken alongside Japan and the World in the same sitting.|Utamakan kedua-dua subjek wajib. Sains EJU memerlukan dua daripada tiga subjek dan tidak boleh diambil bersama Jepun dan Dunia pada sesi yang sama.")]},
{ id:'apply',group:3,photo:'letter',ref:['degree','local','rules'],icon:'paper',
 name:t("选校与出愿指导|志望校選びと出願準備|Choosing and applying|Memilih dan memohon"),
 short:t("选校与出愿|志望校と出願|Applications|Permohonan"),
 lead:t("出愿就是正式递交大学申请。读懂募集要项，再安排成绩、证明与送件日期。|募集要項を読み、成績や証明書をいつ、どの方法で提出するか整理します。|Read the official guidelines and plan when to request, send and verify each document.|Baca panduan rasmi dan atur tarikh meminta, menghantar serta menyemak dokumen."),
 fit:t("已有几个志愿，希望先整理好学业经历，向大学确认报考资格和证明文件的开具时间。|候補校があり、出願資格や証明書の依頼時期を整理したい方。|You have a shortlist and want to check eligibility and when to request school records.|Anda sudah menyenarai pendek universiti dan ingin menyemak kelayakan serta masa untuk meminta dokumen sekolah."),
 steps:[t("按毕业年份与入学月份找对简章，标出资格、考试、截止日和材料原文。|卒業時期と入学月に合う要項を探し、資格、試験、締切、提出書類に印を付けます。|Match the guide to your graduation and intake dates. Mark eligibility, tests, deadlines and documents.|Pilih panduan mengikut tarikh tamat sekolah dan sesi kemasukan. Tandakan kelayakan, ujian, tarikh tutup dan dokumen."),
 t("向招生处提问时写清课程全名、起止年月、证书与预计毕业日。|入試担当者への照会には課程の正式名称、在籍期間、資格、卒業予定日を記載します。|Draft an eligibility enquiry with the full qualification name, study dates, certificate and graduation date.|Sediakan pertanyaan dengan nama penuh program, tempoh belajar, sijil dan tarikh tamat."),
 t("逐项核对学校直送、网上上传、纸本寄达与翻译要求，留存回执。|学校からの直送、アップロード、郵送の到着期限、翻訳の要否を分け、控えを残します。|Separate school-sent records, uploads, postal arrival and translation rules. Keep receipts.|Asingkan dokumen yang dihantar oleh sekolah, muat naik, tarikh tiba pos dan keperluan terjemahan. Simpan bukti.")],
 output:t("带负责人和截止日的申请清单，以及需要向大学确认的问题。|担当者と期限を入れた出願リストと、大学に確認したい事項。|An application checklist with owners, deadlines and questions to verify.|Senarai semak dengan pihak bertanggungjawab, tarikh akhir dan soalan untuk universiti."),
 quiz:[t("简章写「10月15日必着」。哪天之前必须完成什么？|募集要項に「10月15日必着」とあります。どちらが正しいですか。|The guide says “10月15日必着”. What does this mean?|Panduan menyatakan “10月15日必着”. Apakah maksudnya?"),t("10 月 15 日寄出即可|10月15日までに発送する|Post by 15 October|Pos selewat-lewatnya pada 15 Oktober"),t("最迟 10 月 15 日送达|10月15日までに届く|Arrive by 15 October|Tiba selewat-lewatnya pada 15 Oktober"),1,
 t("「必着」看送达日。「消印有効」才按邮戳判断，还需查看海外寄件是否有单独规定。|「必着」は到着日、「消印有効」は消印の日付です。海外発送の別規定も確認します。|必着 refers to arrival. 消印有効 refers to the postmark. Check whether international mail has separate rules.|必着 merujuk tarikh tiba, manakala 消印有効 merujuk cap pos. Semak juga peraturan khas pos antarabangsa.")]},
{ id:'interview',group:3,photo:'classroom',ref:['entry','sophiaJa'],icon:'talk',
 name:t("校内考、小论文与面试|大学別試験・小論文・面接|University tests and interviews|Ujian universiti dan temu duga"),
 short:t("校内考与面试|大学別試験と面接|Tests & interviews|Ujian dan temu duga"),
 lead:t("按学部要求练限时写作、志愿理由与追问，用自己的话解释为什么想学。|学部ごとの出題に合わせ、時間内の小論文や志望理由への質問に自分の言葉で答えます。|Practise timed writing and follow-up questions based on your chosen department.|Latih penulisan dalam had masa dan jawab soalan susulan mengikut keperluan fakulti."),
 fit:t("看过目标大学的筛选方式，想把个人经历、学科兴趣和大学课程联系起来。|選考方法を調べ、経験や関心と大学での学びを結び付けたい方。|You know how you will be assessed and want to connect an experience to a university course.|Anda tahu kaedah penilaian dan mahu mengaitkan pengalaman sendiri dengan pengajian yang dipilih."),
 steps:[t("选一篇短文，分清作者的主张和自己的观点。|短い文章を読み、筆者の主張と自分の意見を分けます。|Read a passage and separate the author’s view from your own.|Baca petikan dan bezakan pandangan penulis daripada pandangan anda."),
 t("用一句结论、一个例子和一条限制写出提纲，再限时完成。|結論、具体例、留意点を一つずつ整理し、制限時間内に書き上げます。|Outline a claim, an example and a limitation, then write your response against the clock.|Susun satu hujah, contoh dan batasan, kemudian tulis dalam tempoh yang ditetapkan."),
 t("老师根据回答追问。录下 60 秒的自述，找出含混的句子，再答一次。|講師の追加質問に答えます。60秒の説明を録音し、曖昧なところを直して話し直します。|A tutor follows up on your answer. Record a 60-second response, replace vague phrases and try again.|Guru mengajukan soalan susulan. Rakam jawapan selama 60 saat, perincikan bahagian kabur dan cuba semula.")],
 output:t("一份自己写的小论文提纲和一张需要再练的面试追问表。|自分で書いた小論文の構成案と、練習を続けたい追加質問のリスト。|An essay outline and a list of follow-up questions to practise.|Rangka esei sendiri dan senarai soalan susulan untuk latihan."),
 quiz:[t("面试官问「为什么选这个学部？」哪一项更能让对方了解你的想法？|「なぜこの学部ですか」と聞かれたとき、考えが具体的に伝わるのは？|Which reply to “Why this department?” reveals more about the applicant?|Jawapan manakah lebih jelas apabila ditanya “Mengapa memilih fakulti ini?”"),t("我想用交通规划课的方法，研究家乡的巴士转乘。|交通計画の授業で学ぶ方法を使い、地元のバスの乗り継ぎを研究したいです。|I want to use transport planning to study bus connections in my hometown.|Saya mahu menggunakan kaedah perancangan pengangkutan untuk mengkaji pertukaran bas di tempat asal saya."),t("因为这是一所有名的大学。|有名な大学だからです。|Because the university is famous.|Kerana universiti ini terkenal."),0,
 t("把想解决的问题和具体课程连起来。再准备一件真实的小事，并确认课程表上确实有这门课。|学びたい授業と解決したい問いをつなげましょう。実体験を一つ用意し、実際のシラバスも確かめます。|Connect a question to a specific module. Verify the syllabus and bring in a real experience.|Kaitkan persoalan dengan subjek tertentu. Semak silibus dan gunakan pengalaman sebenar.")]},
];
const lessonLabels=()=>({
 who:t("适合这样的你|こんな方に|Who it suits|Sesuai untuk siapa"),
 how:t("课堂怎么上|授業の進め方|How a lesson works|Cara pembelajaran"),
 takeaway:t("课后能留下什么|取り組んだ成果|What you work towards|Hasil latihan"),
 view:t("查看课程与例题|内容と例題を見る|Explore a lesson|Lihat contoh latihan"),
 test:t("先试一道题|例題に挑戦|Try a question|Cuba satu soalan"),
 self:t("课堂示例，非历年真题。可反复尝试。|授業用のオリジナル問題です。何度でも試せます。|An original practice question. Try as often as you like.|Soalan latihan rekaan sendiri. Cuba seberapa kali yang anda mahu."),
 good:t("答对了|正解です|Correct|Tepat"),
 revise:t("再看一下依据|解き方を見てみよう|Take another look|Mari semak semula"),
 method:t("中文讲解 · 在线直播|中国語で解説・オンライン生授業|Live online · taught in Mandarin|Kelas langsung dalam talian · bahasa Mandarin"),
 next:t("下一门课|次の講座|Next course|Kursus seterusnya"),
 ask:t("咨询这门课|この講座について相談|Ask about this course|Tanya tentang kursus ini"),
 sample:t("课程与练习为教学示例。实际开课科目与进度以开课说明为准。|授業内容は一例です。実際の開講科目や進度は開講時の案内をご確認ください。|These are sample activities. The subjects offered and pace will be confirmed in the course notice.|Ini contoh aktiviti kelas. Subjek yang ditawarkan dan kadar pembelajaran akan disahkan dalam makluman kursus.")
});
const refs=()=>{
 const jp=lang==='ja';
 const study='https://www.studyinjapan.go.jp/en/';
 const jasso='https://www.jasso.go.jp/'+(jp?'':'en/')+'ryugaku/eju/';
 return {
 past:[t("JASSO · EJU 历年试题样本|JASSO・EJU 過去問題サンプル|JASSO · Past EJU questions|JASSO · Contoh soalan EJU lepas"),jasso+'examinee/pastpaper_sample/'],
 syllabus:[t("JASSO · EJU 考试范围（日文）|JASSO・EJU 出題範囲|JASSO · EJU syllabus (Japanese)|JASSO · Sukatan EJU (bahasa Jepun)"),'https://www.jasso.go.jp/ryugaku/eju/examinee/syllabus/'],
 starter:[t("日本国际交流基金 · 生活日语 IRODORI|国際交流基金・いろどり 生活の日本語|Japan Foundation · IRODORI|Japan Foundation · IRODORI"),'https://www.irodori.jpf.go.jp/'+(jp?'':'en/')],
 kpm:['KPM · Matrikulasi','https://www.moe.gov.my/pendidikan/lepas-menengah/matrikulasi'],
 sci:['Waseda · Science and Engineering 2027','https://www.waseda.jp/fsci/en/admissions_us/'],
 rules:[t("日本留学信息网 · 升学资格问答|日本留学情報サイト・進学の条件|Study in Japan · Entry requirements|Study in Japan · Syarat kemasukan"),study+'faq/before/'],
 degree:[t("本科入学资格与学制|学部への入学資格と修業年限|University entry qualifications|Syarat pengajian ijazah"),study+'planning/learn-about-schools/universities/'],
 local:[t("Study in Japan Malaysia · 马来西亚学历|マレーシアの主な資格（英語）|Study in Japan Malaysia · Qualifications|Study in Japan Malaysia · Kelayakan"),'https://www.studyinjapan.org.my/study-in-japan/student-guide-faqs/'],
 eju:[t("JASSO · 2027 年 EJU 实施要项|JASSO・2027年度 日本留学試験 実施要項|JASSO · 2027 EJU guidelines|JASSO · Panduan EJU 2027"),jasso+'about/eju_guide/2027.html'],
 kl:[t("马来西亚 EJU 报考信息|マレーシアでのEJU受験（英語）|EJU in Malaysia|EJU di Malaysia"),'https://www.studyinjapan.org.my/study-in-japan/examination-for-japanese-university-admission-for-international-students-eju/'],
 pre:[t("JASSO · 渡日前入学许可|JASSO・渡日前入学許可|JASSO · Pre-arrival admission|JASSO · Kemasukan sebelum tiba di Jepun"),jasso+'about/prearrival_admission.html'],
 list:[t("JASSO · 利用 EJU 的渡日前录取院校|JASSO・EJU利用 渡日前入学許可校|JASSO · Pre-arrival admission with EJU|JASSO · Kemasukan awal melalui EJU"),'https://www.jasso.go.jp/ryugaku/eju/examinee/prearrival/uni_national.html'],
 fee:[t("日本留学信息网 · 学费|日本留学情報サイト・学費（英語）|Study in Japan · Academic fees|Study in Japan · Yuran"),study+'planning/academic-fees/'],
 rent:[t("日本留学信息网 · 生活费|日本留学情報サイト・生活費（英語）|Study in Japan · Living costs|Study in Japan · Kos sara hidup"),study+'life/cost-of-living/'],
 scholarships:[t("日本留学信息网 · 奖学金|日本留学情報サイト・奨学金（英語）|Study in Japan · Scholarships|Study in Japan · Biasiswa"),study+'planning/scholarships/'],
 wasedaEn:[t("早稻田大学 · 英文授课本科|早稲田大学・英語学位（英語）|Waseda · English-based degrees|Waseda · Ijazah bahasa Inggeris"),'https://www.waseda.jp/inst/admission/en/undergraduate/english/'],
 entry:[t("早稻田 · 外国学生入试要项入口|早稲田大学・外国学生入試要項|Waseda · International admissions|Waseda · Kemasukan antarabangsa"),'https://www.waseda.jp/inst/admission/undergraduate/system/international/'],
 commerce:[t("早稻田 · 入试变更（商学部）|早稲田大学・入試の変更点（商学部）|Waseda · Changes for Commerce|Waseda · Perubahan bagi Perdagangan"),'https://www.waseda.jp/inst/admission/undergraduate/change/'],
 pearl:['Keio · PEARL','https://www.keio.ac.jp/en/admissions/faculty/examinations/pearl/'],
 giga:['Keio · GIGA Winter AO','https://www.keio.ac.jp/en/admissions/faculty/examinations/ao-giga-sfc-pem/'],
 rit:[t("立命馆大学 · 外国留学生入试|立命館大学・外国人留学生入試|Ritsumeikan · International admission|Ritsumeikan · Kemasukan antarabangsa"),'https://admission.ritsumei.ac.jp/admission/international/schedule.html'],
 ritPdf:[t("立命馆 · 选拔方式与面试地点|立命館大学・面接試験会場|Ritsumeikan · Interview venues|Ritsumeikan · Tempat temu duga")+' 2027 (PDF, p.6)','https://admission.ritsumei.ac.jp/assets/file/2027/admission/international/guide.pdf#page=6'],
 sophiaJa:[t("上智大学 · 外国人入试|上智大学・外国人入学試験|Sophia · Foreign student examination|Sophia · Ujian pelajar antarabangsa"),'https://adm.sophia.ac.jp/jpn/gakubu_tokubetsu_ad/gaikokujin/'],
 sophiaPdf:[t("上智 · 考场安排|上智大学・試験場|Sophia · Exam venue|Sophia · Tempat ujian")+' 2027 (PDF, p.15)','https://adm.sophia.ac.jp/assets/uploads/sites/2/2026/05/2027gaikokujin_application_proc_rev.pdf#page=15'],
 spsf:['Sophia · SPSF','https://adm.sophia.ac.jp/eng/admissions/ug_p/en_ug/spsf/w_h/'],
 spsfPdf:['Sophia · SPSF 2027 (PDF)','https://adm.sophia.ac.jp/assets/uploads/sites/2/2026/05/SPSF_2027_Application_Procedure.pdf'],
 hoku:['Hokkaido · ISP','https://www.oia.hokudai.ac.jp/isp/prospective-students/how-to-apply/'],
 g30:['Nagoya · G30','https://admissions.g30.nagoya-u.ac.jp/admissions/undergraduate/'],
 physics:['Nagoya · Physics','https://admissions.g30.nagoya-u.ac.jp/undergraduate/physics/'],
 kyoto:['Kyoto iUP · FAQ','https://www.iup.kyoto-u.ac.jp/faq/program/']
 };
};
const programs=()=>{
 const school={
 k:t("庆应义塾大学|慶應義塾大学|Keio University|Universiti Keio"),
 w:t("早稻田大学|早稲田大学|Waseda University|Universiti Waseda"),
 r:t("立命馆大学|立命館大学|Ritsumeikan University|Universiti Ritsumeikan"),
 s:t("上智大学|上智大学|Sophia University|Universiti Sophia"),
 n:t("名古屋大学|名古屋大学|Nagoya University|Universiti Nagoya"),
 h:t("北海道大学|北海道大学|Hokkaido University|Universiti Hokkaido"),
 y:t("京都大学|京都大学|Kyoto University|Universiti Kyoto")
 };
 return [
 ['pearl','k','en','docs','business',t("经济学部 · PEARL|経済学部・PEARL|Economics · PEARL|Ekonomi · PEARL"),'2027.09',
 t("英文材料选拔，无面试。学术成绩须交 IB Diploma（可用预估分）或 SAT，另须 TOEFL iBT 或 IELTS Academic。|英語で出願し、書類選考のみ。IB Diploma（見込み可）または SAT に加え、TOEFL iBT または IELTS Academic が必要です。|Documents only, no interview. Submit IB Diploma results or predictions, or SAT, plus TOEFL iBT or IELTS Academic.|Penilaian dokumen tanpa temu duga. Hantar Diploma IB atau keputusan ramalan IB, atau SAT, serta TOEFL iBT atau IELTS Academic."),
 t("若持 UEC，请另核对以上学术考试和英语考试要求。|UECだけでは足りません。上記の学力・英語試験が必要です。|UEC alone does not replace these required tests.|UEC sahaja tidak menggantikan ujian yang dinyatakan."),['pearl']],
 ['commerce','w','ja','online','business',t("商学部 · 外国学生入试|商学部・外国学生入試|Commerce · International entry|Perdagangan · Kemasukan antarabangsa"),'2027.04',
 t("先审查申请材料。根据审查结果，部分考生需要参加线上面试。|書類選考の結果に応じて、一部の受験者にオンライン面接を課します。|Document screening comes first. Some applicants are then invited to an online interview.|Dokumen dinilai dahulu. Sebahagian pemohon akan dipanggil untuk temu duga dalam talian."),
 t("确认指定的外部考试，再准备解释选择商学部的理由。|指定の外部試験を調べ、商学部を志望する理由を話せるようにします。|Check external tests and practise explaining your choice of commerce.|Semak ujian luar dan latih penerangan tentang sebab memilih perdagangan."),['entry','commerce']],
 ['physics','n','en','online','stem',t("G30 · 物理学|G30・物理学|G30 · Physics|G30 · Fizik"),'2027',
 t("材料初审通过后，在线面试及口试。物理方向尤其需要练习讲解数学与物理问题。|書類審査の通過者にオンライン面接・口頭試問。数学と物理の問題を説明する練習が大切です。|Shortlisted applicants take an online interview and oral exam. Practise explaining solutions in maths and physics.|Calon yang disenarai pendek menjalani temu duga dan ujian lisan dalam talian. Latih penerangan penyelesaian matematik dan fizik."),
 t("选一道力学题，用英文说出每一步的依据。|力学の問題を一つ選び、各手順の根拠を英語で説明してみましょう。|Explain a mechanics problem step by step in English.|Terangkan langkah menyelesaikan soalan mekanik dalam bahasa Inggeris."),['g30','physics']],
 ['ritbiz','r','ja','docs','business',t("经营学部 · 外国留学生入试|経営学部・外国人留学生入試|Business Administration · International entry|Pentadbiran Perniagaan · Kemasukan antarabangsa"),'2027',
 t("综合评估 EJU 成绩与申请材料，只有一轮选拔，无面试。|EJU成績と出願書類で総合評価する1段階選抜。面接はありません。|A single round assesses EJU scores and application documents. There is no interview.|Satu peringkat penilaian berdasarkan skor EJU dan dokumen permohonan. Tiada temu duga."),
 t("先查当期接受哪几次 EJU 成绩。|どの実施回のEJU成績を使えるか確認します。|Check which EJU sittings the faculty accepts.|Semak sesi EJU yang diterima oleh fakulti."),['rit','ritPdf']],
 ['giga','k','en','docs','society',t("GIGA · 冬季 AO|GIGA・冬AO|GIGA · Winter AO|GIGA · Winter AO"),'2027.09 / 2028.04',
 t("Winter AO 2026 用英语在线提交材料，无需赴日面试。其余季节的 AO 选拔有不同要求。|冬AO 2026では英語でオンライン出願し、面接・受験のための渡日は不要です。他の時期のAOとは条件が異なります。|Winter AO 2026 uses an online application in English, with no interview or travel to Japan for selection. Other AO rounds differ.|Winter AO 2026 menerima permohonan dalam bahasa Inggeris secara dalam talian tanpa temu duga atau perjalanan ke Jepun. Syarat pusingan AO lain berbeza."),
 t("核对招生轮次和入学月份，不要只搜 GIGA。|GIGA という名称だけでなく、募集時期と入学月を確認します。|Match the application round to the intended intake.|Padankan pusingan permohonan dengan sesi kemasukan."),['giga']],
 ['ritstem','r','ja','online','stem',t("理工学部 · 外国留学生入试|理工学部・外国人留学生入試|Science and Engineering · International entry|Sains dan Kejuruteraan · Kemasukan antarabangsa"),'2027',
 t("初选看 EJU。通过后用日语面试，包括理工口试。报名时登记地址类别为日本境外的考生在线面试。|EJUでの第1次選考後、日本語による面接と理系の口頭試問があります。出願時の住所区分が日本国外ならオンライン面接です。|EJU screening is followed by an interview in Japanese including science questions. For applicants registered as resident outside Japan the interview is online.|Selepas saringan EJU, temu duga dalam bahasa Jepun merangkumi ujian lisan sains. Calon beralamat di luar Jepun semasa memohon ditemu duga dalam talian."),
 t("核对地址类别和理科组合。自己不能随意换面试方式。|住所区分と理科の組み合わせを確認。面接方法は自由に選べません。|Check your address category and science pair. You cannot choose the interview format.|Semak kategori alamat dan gabungan sains. Format temu duga tidak boleh dipilih sendiri."),['ritPdf']],
 ['isp','h','en','online','stem',t("综合科学 · ISP|国際総合科学・ISP|Integrated Science Program|Program Sains Bersepadu · ISP"),'2027.10',
 t("英语授课的科学项目，第二轮在线面试。入学年份和线上报名年份不同。|英語で自然科学を学ぶプログラムです。第2次選考はオンライン面接で、出願は入学の前年です。|Science taught in English. The second stage is an online interview. Online registration took place in the previous year.|Program sains dalam bahasa Inggeris. Peringkat kedua ialah temu duga dalam talian. Pendaftaran berlangsung pada tahun sebelumnya."),
 t("查下一届时间表，不要等毕业后才开始查。|卒業を待たず、次の募集日程を確認しましょう。|Look up the next intake before graduation.|Semak sesi seterusnya sebelum tamat sekolah."),['hoku']],
 ['sophiajp','s','ja','campus','society',t("文学部 · 外国人入试|文学部・外国人入学試験|Humanities · International entry|Kemanusiaan · Kemasukan antarabangsa"),'2027',
 t("2027 年度的考试在东京四谷校区举行。需核对学科试问、面试、EJU 科目及所报学科的额外材料。|試験会場は東京の四谷キャンパスです。学科試問、面接、EJU科目、学科ごとの追加書類を確認します。|The exam is on the Yotsuya campus in Tokyo. Check the department test, interview, EJU subjects and any extra documents.|Peperiksaan di Kampus Yotsuya, Tokyo. Semak ujian jabatan, temu duga, subjek EJU dan dokumen tambahan."),
 t("将考试地点与报到时间一起记下，另查下一年度变更。|会場と集合時刻を記録し、次年度の変更予告も確認します。|Note the venue and arrival time. Check for changes next year.|Catat lokasi dan waktu lapor diri. Semak perubahan untuk tahun berikutnya."),['sophiaJa','sophiaPdf']],
 ['cs','w','en','check','stem',t("基干理工学部 · 计算机与通信|基幹理工学部・情報通信|Computer Science and Communications Engineering|Sains Komputer dan Kejuruteraan Komunikasi"),'2027.09',
 t("在早稻田英文授课本科目录中，该专业列在基干理工学部。2027 年 9 月入学的选拔包括材料审查和面试。|英語学位課程の一覧では基幹理工学部にあります。2027年9月入学の選考は書類審査と面接です。|Waseda lists this degree under Fundamental Science and Engineering. Selection for September 2027 includes document screening and an interview.|Program ini disenaraikan di bawah Sains Asas dan Kejuruteraan. Penilaian September 2027 merangkumi saringan dokumen dan temu duga."),
 t("英文授课并不能说明考试地点。按年度核对数学、科学要求及面试。|英語で学べることと受験地は別です。数学・理科・面接の要件を年度ごとに確認します。|Verify mathematics, science and any interview for your intake. Teaching language does not determine exam location.|Semak matematik, sains dan temu duga mengikut sesi. Bahasa pengantar tidak menentukan lokasi ujian."),['wasedaEn','sci']],
 ['spsf','s','en','docs','society',t("可持续未来 · SPSF|SPSF・持続可能な未来|Sustainable Futures · SPSF|Masa Hadapan Lestari · SPSF"),'2027.09',
 t("英文授课，按材料选拔。可从教育学、社会学、新闻学等方向了解可持续发展问题。|英語で学ぶ書類選考のプログラム。教育学、社会学、新聞学などから持続可能性を考えます。|An English-taught programme selected by document screening. Explore sustainability through education, sociology or journalism, among other disciplines.|Program berbahasa Inggeris melalui penilaian dokumen. Kaji kelestarian menerusi pendidikan, sosiologi atau kewartawanan, antara bidang lain."),
 t("先选学科，再用一个实际问题解释兴趣。|学科を選び、具体的な社会課題から志望理由を考えましょう。|Choose a discipline, then explain your interest through one real issue.|Pilih bidang, kemudian jelaskan minat anda melalui satu isu sebenar."),['spsf','spsfPdf']],
 ['ritlaw','r','ja','online','society',t("法学部 · 外国留学生入试|法学部・外国人留学生入試|Law · International entry|Undang-undang · Kemasukan antarabangsa"),'2027',
 t("EJU 初选后进行日语面试。报名时登记地址类别为日本境外的考生在线面试，在日本居住的考生则到衣笠校区。|EJUの第1次選考後に日本語の面接があります。出願時の住所区分が日本国外ならオンライン、国内なら衣笠キャンパスです。|After EJU screening, the Japanese interview is online for those registered as resident abroad and at Kinugasa for residents of Japan.|Selepas saringan EJU, temu duga bahasa Jepun diadakan dalam talian bagi pemohon beralamat di luar Jepun dan di Kinugasa bagi penduduk Jepun."),
 t("确认报名时登记的地址类别，别套用在日本同学的安排。|出願時の居住区分で確認し、日本在住の友人の例と混同しないようにしましょう。|Use your own address category, even if a friend in Japan had a different format.|Semak mengikut kategori alamat sendiri walaupun rakan di Jepun melalui kaedah lain."),['ritPdf']],
 ['kiup','y','mix','check','mixed','Kyoto iUP',t("半年预备＋四年本科|予備教育6か月＋学部4年|6 months + 4 years|6 bulan + 4 tahun"),
 t("起步时不要求日语。前两年半用英日两种语言学习基础科目并强化日语，最后两年用日语学习专业课。|開始時に日本語力は不要です。最初の2年半は英語と日本語で基礎を学び、日本語を集中的に習得。最後の2年間は日本語で専門科目を学びます。|Japanese is not required at the outset. The first 2½ years combine English and Japanese with intensive language study. The last two years are in Japanese.|Bahasa Jepun tidak diperlukan pada peringkat awal. Dua tahun setengah pertama menggunakan bahasa Inggeris dan Jepun, dengan latihan bahasa intensif. Dua tahun terakhir dalam bahasa Jepun."),
 t("对照自己的长期语言计划，并另查选拔与升入本科的条件。|長期の語学計画を立て、選考方法と学部進学条件も確認しましょう。|Plan for Japanese and check the selection and progression requirements.|Rancang penguasaan bahasa Jepun dan semak syarat pemilihan serta kemasukan ke peringkat ijazah."),['kyoto']]
 ].map(([id,name,track,mode,field,title,intake,desc,tip,refs])=>({id,uni:school[name],track,mode,field,title,intake,desc,tip,refs}));
};
const categories=()=>{
 const any=t("全部|すべて|All|Semua");
 return {
  track:{all:any,en:t("英语授课|英語|English|Bahasa Inggeris"),ja:t("日语授课|日本語|Japanese|Bahasa Jepun"),mix:t("英日衔接|英語から日本語へ|English to Japanese|Inggeris ke Jepun")},
  mode:{all:any,docs:t("材料选拔|書類・スコア|Documents & scores|Dokumen dan skor"),online:t("涉及线上面试|オンライン面接あり|Online interview route|Temu duga dalam talian"),campus:t("赴日应试|日本で受験|Test in Japan|Ujian di Jepun"),check:t("需另核对|個別に確認|Verify separately|Semak berasingan")},
  field:{all:any,business:t("商科与经济|商学・経済|Business & economics|Perniagaan dan ekonomi"),stem:t("理工与科学|理工・科学|STEM|STEM"),society:t("人文与社会|人文・社会|Humanities & society|Kemanusiaan dan masyarakat"),mixed:t("跨学科|分野横断|Multiple fields|Pelbagai bidang")}
 }
};
const pathsData=()=>({
 profiles:[
 ['uec',t("独中高中统考 UEC|独立中学・Senior UEC|Senior UEC|UEC Menengah Atas"),'UEC',t("把独中高中毕业证、完整成绩单和高中统考成绩分开准备。|独立中学の高校卒業証明書、成績証明書、Senior UECの結果を別々に用意します。|Prepare your independent school graduation certificate, complete transcripts and Senior UEC results separately.|Asingkan sijil tamat sekolah menengah persendirian, transkrip penuh dan keputusan UEC Menengah Atas."),t("大学是否需要最终统考成绩？放榜前可以先交哪些文件？|最終的なUECの成績が必要ですか。発表前に何を提出できますか。|Are final UEC results required? What can I submit before they are released?|Adakah keputusan akhir UEC diperlukan? Apakah yang boleh dihantar sebelum keputusan keluar?")],
 ['spm','SPM / Form 5','SPM',t("只读到 Form 5、持 SPM 时，先核对正规教育年限。请志愿校确认是否还需中六、其他获认可的课程或指定准备教育课程。|Form 5まででSPMを取得した場合、まず正規の学校教育年数を確認します。Form 6、他の認定課程、指定の準備教育課程などが必要か志望校に照会します。|With Form 5 and SPM alone, check your years of formal schooling. Ask whether Form 6, another recognised qualification or a designated preparatory course is needed.|Jika hanya tamat Tingkatan 5 dan memiliki SPM, semak tempoh persekolahan rasmi. Tanya sama ada Tingkatan 6, kelayakan lain yang diiktiraf atau kursus persediaan yang ditetapkan diperlukan."),t("我计划修读的后续课程是否符合报考资格？若读过预备班，年限怎样计算？|続けて履修する予定の課程は出願資格を満たしますか。Remove Classは年数に含まれますか。|Will my planned next qualification meet the requirement? Does a Remove Class year count in my case?|Adakah kelayakan seterusnya memenuhi syarat? Adakah tahun Kelas Peralihan dikira bagi saya?")],
 ['olevel','IGCSE / O-Level','IGCSE',t("列出就读过的学校、衔接年级和最终证书。只有 IGCSE 或 O-Level 时，先确认大学入学资格再报考语言考试。|在籍校、編入学年、取得資格を整理します。IGCSE・O-Levelのみの場合、語学試験の前に大学入学資格を確認します。|List each school, year of entry and certificate. If IGCSE or O-Level is your final qualification, verify university entry eligibility before booking language tests.|Senaraikan sekolah, tahun kemasukan dan sijil. Jika IGCSE atau O-Level ialah kelayakan terakhir anda, semak dahulu kelayakan masuk universiti sebelum menempah ujian bahasa."),t("衔接 A-Level、IB Diploma 或预科时，需要哪些科目和最终证明？|A-Level、IB Diploma、大学進学前の課程に進む場合、必要な科目と最終証明書は何ですか。|Which subjects and final certificates would I need if I progress to A-Level, IB Diploma or a foundation course?|Apakah subjek dan sijil akhir yang diperlukan jika saya meneruskan A-Level, Diploma IB atau program asasi?")],
 ['stpm','STPM / Form 6','STPM',t("把 Form 5、Form 6 的成绩与修读证明放在一起，记录 STPM 成绩发布日和毕业日。|Form 5とForm 6の成績・在籍証明をまとめ、STPMの結果発表日と卒業日を記録します。|Collect Form 5 and Form 6 results and school records. Note the STPM results date and graduation date.|Kumpulkan keputusan dan rekod Tingkatan 5 dan 6. Catat tarikh keputusan STPM serta tarikh tamat pengajian."),t("若正式成绩晚于报名截止日，能否先用在读证明或预估成绩？|正式な成績発表が締切後の場合、在学証明や予想成績で出願できますか。|If results arrive after the deadline, can I submit proof of enrolment or predicted grades?|Jika keputusan keluar selepas tarikh tutup, bolehkah saya menggunakan surat pengesahan pelajar atau keputusan ramalan?")],
 ['alevel','A-Level','A-Level',t("列出考试局、完整 A-Level 科目、AS 科目和预估或最终成绩。理工方向优先核对数学和科学先修要求。|試験機関、A-LevelとASの科目、予想・確定成績を分けます。理系は数学や理科の履修条件を先に確認します。|Separate the exam board, full A-Level and AS subjects, predictions and final grades. For STEM, check required maths and sciences first.|Asingkan lembaga peperiksaan, subjek A-Level dan AS, serta keputusan ramalan dan akhir. Bagi STEM, semak prasyarat matematik dan sains dahulu."),t("我的科目组合符合要求吗？是否还要另外提交标准化考试成绩？|この科目の組み合わせで条件を満たしますか。別の標準テストの成績も必要ですか。|Is my subject combination accepted? Do I need another standardised test?|Adakah gabungan subjek saya diterima? Perlukah saya mengambil ujian piawai lain?")],
 ['ib','IB Diploma','IB',t("核对申请的是完整文凭还是单科成绩，标出 HL、SL 科目和预估分。事先确认正式成绩怎样送达。|フルディプロマか科目別の成績かを区別し、HL・SLと予想点を整理します。最終結果の送付方法も調べます。|Distinguish a full Diploma from individual course results. List HL, SL and predicted grades and check how final results must be sent.|Bezakan Diploma penuh daripada keputusan subjek individu. Senaraikan HL, SL dan markah ramalan serta semak kaedah menghantar keputusan akhir."),t("学校接受预估分吗？入学前最迟何时需要收到正式文凭？|予想点は使えますか。正式な資格証明の提出期限はいつですか。|Are predicted grades accepted? When must the final Diploma reach you?|Adakah markah ramalan diterima? Bilakah Diploma akhir mesti diterima?")],
 ['matrik','Matrikulasi (KPM)','Matrikulasi',t("列出预科课程、科目、在读或毕业证明，以及 SPM 之前的教育经历。请大学按完整履历确认报考条款。|Matrikulasiの課程・科目・在籍または修了証明に、SPMまでの学歴を添えて大学に確認します。|List your Matrikulasi stream, subjects and proof of enrolment or completion. Ask the university to assess these with your schooling through SPM.|Senaraikan jurusan Matrikulasi, subjek dan bukti pengajian atau sijil tamat. Minta universiti menilainya bersama rekod persekolahan hingga SPM."),t("大学接受我修读的 Matrikulasi 课程吗？要正式成绩单还是结业证书？|このMatrikulasi課程で出願できますか。正式な成績証明書と修了証は必要ですか。|Does my Matrikulasi programme qualify? Do you need the official transcript or completion certificate?|Adakah program Matrikulasi saya diterima? Adakah transkrip rasmi atau sijil tamat diperlukan?")],
 ['foundation','Foundation / Diploma','Foundation',t("列出颁发机构、课程名称、入读条件、学制及毕业资格。不同预科或文凭不能只凭名称判断是否获认可。|授与機関、課程名、入学条件、期間、修了資格を整理します。名称だけで出願の可否は判断できません。|List the institution, course, entry requirement, duration and award. A qualification’s name alone does not establish eligibility.|Senaraikan institusi, nama program, syarat kemasukan, tempoh dan sijil. Nama kelayakan sahaja tidak menentukan kelayakan memohon."),t("能否以这份证书申请本科一年级？是否需要提前办资格审查？|この資格で学部1年次に出願できますか。事前の資格審査が必要ですか。|Can I apply for first-year entry with this award? Do I need an advance eligibility review?|Bolehkah saya memohon tahun pertama dengan sijil ini? Adakah semakan kelayakan awal diperlukan?")],
 ['other',t("其他或尚未决定|その他・未定|Other or undecided|Lain-lain atau belum pasti"),t("其他|その他|Other|Lain-lain"),t("从小学起按年月列出各校、转学、跳级和取得的证书，带着完整时间线询问大学。|小学校からの在籍期間、転校、飛び級、取得資格を時系列でまとめ、大学に相談します。|Build a timeline from primary school, noting transfers, skipped years and certificates, and ask the university to review it.|Sediakan garis masa sejak sekolah rendah termasuk pertukaran sekolah, lompat kelas dan sijil. Minta universiti menyemaknya."),t("我的情况走哪一项资格条款？需要提供什么证明？|どの出願資格に該当しますか。何を証明する必要がありますか。|Which eligibility clause covers my case and what evidence do you need?|Syarat manakah yang terpakai dalam kes saya dan apakah bukti yang diperlukan?")]
 ].map(([id,label,small,detail,question])=>({id,label,small,detail,question})),
 tracks:[
 ['en',t("用英语读本科|英語で学ぶ|Study in English|Belajar dalam bahasa Inggeris"),
 t("已有英语基础，想把精力先放在学科、文书与面试上。|英語力を生かし、専門への関心、エッセイ、面接の準備を進めたい方へ。|Build on your English and focus on subject knowledge, essays and interviews.|Gunakan kemahiran bahasa Inggeris untuk memberi tumpuan kepada subjek, esei dan temu duga."),
 t("按专业查看学术成绩、英语送分、推荐信和面试要求。即使学校用英语授课，也需确认毕业所需的日语和当地生活准备。|専攻ごとに成績、英語スコア、推薦状、面接を確認します。英語学位でも、卒業要件や生活で必要な日本語を調べましょう。|Check academic results, English scores, references and interviews by programme. Check Japanese requirements for graduation and prepare for daily life too.|Semak keputusan akademik, skor bahasa Inggeris, surat sokongan dan temu duga mengikut program. Semak juga keperluan bahasa Jepun untuk bergraduat dan kehidupan harian."),'english'],
 ['ja',t("用日语读本科|日本語で学ぶ|Study in Japanese|Belajar dalam bahasa Jepun"),
 t("希望用日语上专业课，想先在马来西亚准备日语和入学考试。|マレーシアで日本語と入試の準備を進め、大学の専門科目を日本語で学びたい方へ。|Prepare in Malaysia to take entrance tests and follow lectures in Japanese.|Buat persediaan di Malaysia untuk menduduki ujian dan mengikuti kuliah dalam bahasa Jepun."),
 t("核对学部是否要求 EJU、JLPT 或英语成绩。看清 EJU 指定场次、科目组合、出题语言，以及校内考是否需要赴日。|EJU・JLPT・英語スコアの要否を学部ごとに確認。EJUの実施回、科目、出題言語、大学独自の試験のための渡日が必要かも調べます。|Check EJU, JLPT and English requirements by department. Verify EJU sessions, subjects, test language and whether university tests require travel.|Semak syarat EJU, JLPT dan bahasa Inggeris mengikut fakulti. Pastikan sesi EJU, subjek, bahasa soalan dan sama ada ujian universiti memerlukan perjalanan ke Jepun."),'ejujp'],
 ['both',t("两条路都想看|両方を検討中|Compare both|Bandingkan kedua-duanya"),
 t("还没有决定将来用哪种语言学习。|大学で学ぶ言語を決めていない方へ。|You are still deciding which language to study in.|Anda masih memilih bahasa pengantar."),
 t("找同一专业的英文和日文项目各一个。对照一年级必修课、毕业语言要求、接受的考试和第一轮截止日期。|同じ分野から英語と日本語の課程を一つずつ選び、1年次必修科目、卒業時の語学要件、試験、第1回の締切を比べます。|Select an English and a Japanese programme in one field. Compare first-year modules, language requirements for graduation, accepted exams and first deadlines.|Pilih satu program bagi setiap bahasa dalam bidang yang sama. Bandingkan subjek tahun pertama, syarat bahasa untuk bergraduat, ujian dan tarikh tutup pertama."),'apply']
 ].map(([id,label,fit,todo,course])=>({id,label,fit,todo,course})),
 locations:[t("优先在马来西亚完成选拔|マレーシアでの受験を優先|Prefer selection from Malaysia|Utamakan pemilihan dari Malaysia"),t("也可以赴日参加考试|日本での受験も検討|Open to travel for tests|Boleh ke Jepun untuk ujian")],
 tasks:[
 t("把网申、成绩送达、面试和校内考分开列。核对报名时登记的地址类别，查是否有现场笔试、面试或原件核验。|オンライン出願、スコア送付、面接、大学独自試験を分けます。国外居住の要件、対面試験や原本確認の有無も確認します。|Separate online submission, score delivery, interviews and university tests. Verify the overseas residence category, in-person tests and any original document checks.|Asingkan permohonan dalam talian, penghantaran skor, temu duga dan ujian universiti. Semak kategori alamat luar Jepun, ujian bersemuka dan pengesahan dokumen asal."),
 t("列出考试校区、集合时间及前一轮放榜日，再决定是否需要安排住宿和交通。|受験キャンパス、集合時刻、前段階の発表日を書き出し、宿泊や移動の必要性を検討します。|List the exam campus, reporting time and previous round’s results date before planning accommodation and travel.|Catat kampus ujian, waktu lapor diri dan tarikh keputusan pusingan terdahulu sebelum merancang perjalanan dan penginapan.")],
 lead:t("日本大学本科通常以完成 12 年正规学校教育为基本条件之一，也有其他认可途径。请把所有在读及已完成的课程一起考虑。|日本の大学では一般に12年の学校教育修了が出願資格の一つです。ほかの資格で出願できる場合もあります。履修中・修了済みの課程を合わせて見てみましょう。|Completing 12 years of formal education is one common way to qualify. Other recognised routes exist. Consider both completed and current studies.|Tamat 12 tahun persekolahan rasmi ialah salah satu laluan kelayakan yang biasa. Laluan lain juga diiktiraf. Pertimbangkan pengajian semasa dan yang telah tamat."),
 open:t("选择你的学历背景|これまでの学歴を選ぶ|Choose your qualifications|Pilih kelayakan anda"),
 profile:t("就读课程与资格|課程・資格|Qualifications|Kelayakan"),
 add:t("可多选|複数選択可|Select all that apply|Boleh pilih lebih daripada satu"),
 lang:t("希望大学用什么语言授课？|大学で何語で学びたいですか？|Which language for your degree?|Bahasa pengantar pilihan anda?"),
 exam:t("可以在哪里参加选拔？|どこで受験できますか？|Where could you sit tests?|Di manakah anda boleh menduduki ujian?"),
 result:t("我的升学准备单|わたしの受験準備リスト|My preparation list|Senarai persediaan saya"),
 make:t("生成准备单|準備リストを作る|Build my checklist|Bina senarai semak"),
 prompts:t("要向大学确认|大学に聞くこと|Questions for admissions|Soalan untuk pihak universiti"),
 empty:t("请至少选择一个学历选项。|学歴を一つ以上選んでください。|Select at least one qualification.|Pilih sekurang-kurangnya satu kelayakan."),
 scope:t("这张清单帮你准备问题。申请资格由各大学根据完整学历判断。|確認事項を整理するリストです。出願資格は学歴全体をもとに各大学が判断します。|Use the list to prepare questions. Each university decides eligibility from your complete record.|Gunakan senarai ini untuk menyediakan soalan. Universiti menentukan kelayakan berdasarkan rekod lengkap anda."),
 combined:t("你勾选了多项。请把它们作为一段连续的学习经历交给大学，已完成的后续课程也应一起评估。|複数選んだ場合は後から修了した課程を含め、履歴全体を一緒に大学に伝えてください。|You selected several qualifications. Ask the university to consider them together, including later study.|Anda memilih beberapa kelayakan. Minta universiti menilai keseluruhan rekod termasuk pengajian lanjutan anda.")
});
const exams=()=>[
 {no:1,from:'2027.02.15',until:'2027.03.11',date:'2027.06.20'},
 {no:2,from:'2027.07.12',until:'2027.08.05',date:'2027.11.14'}
];
const articles=()=>[
 {id:'eligibility',kind:'01',photo:'kl',ref:['local','degree','rules'],dest:'route',
 head:t("SPM、UEC 之后，第一步要查什么？|SPM・UECの後、最初に調べたいこと|After SPM or UEC, where do I start?|Selepas SPM atau UEC, di mana harus bermula?"),
 intro:t("先确定大学会怎样看你的学历，再决定花时间准备哪种考试。|どの試験を受けるか決める前に、大学がどの資格を認めるか確認します。|Check how your qualifications are assessed before investing time in a test.|Semak cara kelayakan dinilai sebelum meluangkan masa untuk ujian."),
 lines:[
 [t("写下最后一张证书之前的经历|最後の資格までの経歴を書く|Map your full record|Senaraikan rekod pendidikan"),
 t("从小学开始按年月列出每段学业，标注转学、预备班和预计毕业日。只有 Form 5 的 SPM 或 O-Level 时，先不要假定已经满足本科入学资格。|小学校からの履歴を年月で整理し、転校、予備課程、卒業予定日を記します。Form 5のSPMやO-Levelだけで大学入学資格を満たすとは限りません。|Start at primary school. Add transfers, preparatory classes and expected graduation dates. SPM at Form 5 or O-Level alone may not meet the university entry conditions.|Mulakan dari sekolah rendah. Catat pertukaran sekolah, kelas peralihan dan tarikh jangkaan tamat sekolah. SPM Tingkatan 5 atau O-Level sahaja mungkin belum memenuhi syarat universiti.")],
 [t("把资格与成绩拆开|資格と試験成績を分ける|Separate eligibility from scores|Bezakan kelayakan dan skor"),
 t("独中生可以同时有高中毕业证、Senior UEC 和 SPM。保留每份材料，向大学确认用哪一项资格报考、哪一项作为成绩依据。|独立中学の卒業証書、Senior UEC、SPMを併せ持つ方もいます。どれが出願資格の証明で、どれが評価資料になるのか大学に確認してください。|An independent school graduate may have a graduation certificate, Senior UEC and SPM. Keep each record. Ask which establishes eligibility and which is used for selection.|Pelajar sekolah persendirian mungkin memiliki sijil tamat sekolah, UEC Menengah Atas serta SPM. Simpan semuanya. Tanya sijil yang membuktikan kelayakan dan keputusan yang dinilai.")],
 [t("在报考前留出审查时间|出願前の照会に余裕を持つ|Allow time for a review|Sediakan masa untuk semakan"),
 t("在简章中找「出願資格」「個別の入学資格審査」。资格审查可能先于正式申请结束。若学制不足，问清目标大学接受哪一种后续课程再报名。|要項の「出願資格」「個別の入学資格審査」を確認。審査の締切が出願より早い場合があります。年数が足りない場合、進む予定の課程が認められるか先に照会しましょう。|Look for 出願資格 and 個別の入学資格審査. Eligibility reviews may close earlier than applications. Check that the university accepts a planned preparatory course before enrolling.|Cari 出願資格 dan 個別の入学資格審査. Tarikh tutup semakan mungkin lebih awal daripada permohonan. Semak pengiktirafan program persediaan sebelum mendaftar.")]]},
 {id:'eju',kind:'02',photo:'notes',ref:['eju','kl','syllabus','past'],dest:'courses',
 head:t("2027 年在吉隆坡考 EJU|2027年、クアラルンプールで受けるEJU|Taking the 2027 EJU in Kuala Lumpur|Menduduki EJU 2027 di Kuala Lumpur"),
 intro:t("把考试年份、能用的成绩和大学截止日放进同一份日历。|試験日、利用できる成績と出願締切を一つの予定表にまとめましょう。|Put exam dates, accepted sessions and application deadlines on the same calendar.|Gabungkan tarikh ujian, sesi yang diterima dan tarikh tutup dalam satu kalendar."),
 lines:[
 [t("先查学部接受的场次|使える実施回を先に確認|Check the accepted sittings|Semak sesi yang diterima"),
 t("日本留学考试（EJU）2027 年两次考试均列吉隆坡考点。大学可能限定成绩的场次，11 月考完再交未必来得及。报考手续与地点看当地实施机构通知。|日本留学試験（EJU）は2027年の2回ともクアラルンプールで実施予定です。大学によって対象回が異なり、11月では間に合わないこともあります。手続きや会場は現地実施機関で確認してください。|Kuala Lumpur is listed for both 2027 sittings of the Examination for Japanese University Admission for International Students. A November result may be too late. Check local instructions for registration and the venue.|Kuala Lumpur disenaraikan untuk kedua-dua sesi EJU 2027. Keputusan November mungkin terlalu lewat. Semak prosedur pendaftaran dan tempat ujian dengan pihak penganjur tempatan.")],
 [t("科目组合由大学指定|大学の指定に沿って選ぶ|Follow the faculty’s combination|Ikut gabungan yang ditetapkan"),
 t("理科从物理、化学、生物中选两科，同一次不能兼考理科与综合科目。数学分课程 1 和 2。除日语科目外可有日文或英文试卷，需确认目标项目接受哪种。|理科は物理・化学・生物から2科目。理科と総合科目は同時に選べません。数学はコース1か2。日本語科目以外は出題言語の指定も確認します。|Science uses two of physics, chemistry and biology. You cannot take science and Japan and the World in the same sitting. Check Mathematics 1 or 2 and whether Japanese or English papers are accepted outside the Japanese test.|Pilih dua daripada fizik, kimia dan biologi. Sains tidak boleh diambil bersama Jepun dan Dunia pada sesi sama. Semak Matematik 1 atau 2 dan bahasa soalan bagi subjek selain bahasa Jepun.")],
 [t("留一份报考记录|申込内容を記録する|Keep your registration details|Simpan butiran pendaftaran"),
 t("保存报名确认和准考证。核对姓名拼写和证件要求，出愿时按大学要求提供准考证号或成绩资料。|申込記録と受験票を保管し、氏名の表記や本人確認書類の条件を確認。大学の指示に従って受験番号や成績資料を提出します。|Keep your confirmation and exam voucher. Verify spelling and ID requirements and provide your number or results as directed by the university.|Simpan pengesahan dan slip peperiksaan. Semak ejaan nama serta syarat pengenalan diri dan berikan nombor atau keputusan mengikut arahan universiti.")]]},
 {id:'distance',kind:'03',photo:'campus',ref:['pre','list','ritPdf','sophiaJa','sophiaPdf'],dest:'schools',
 head:t("需要飞去日本参加考试吗？|受験のために日本へ行く必要は？|Do I have to fly to Japan for tests?|Perlukah saya ke Jepun untuk ujian?"),
 intro:t("网申、考试和最终录取是三个不同环节。|オンライン出願、試験、入学許可は別の手続きです。|An online application tells you little about the next assessment.|Permohonan dalam talian tidak semestinya bermakna ujian juga dalam talian."),
 lines:[
 [t("先看有没有第二轮|第2次選考の有無を確認|Check for a second round|Semak peringkat kedua"),
 t("找到「選考方法」一栏。材料审查后如果写着「面接」「口頭試問」，继续查「試験会場」以及是否区分境内外居住者。|「選考方法」に書類審査の後の面接・口頭試問があれば、「試験会場」と国内・国外の居住区分を確認します。|Find 選考方法. If an interview or oral exam follows document screening, look for 試験会場 and any residency categories.|Cari 選考方法. Jika ada temu duga atau ujian lisan selepas saringan dokumen, cari 試験会場 dan kategori tempat tinggal.")],
 [t("同一年，学部也有区别|同じ年度でも学部によって違う|Compare faculties within one intake|Bandingkan fakulti dalam sesi sama"),
 t("例如立命馆 2027 年度外国留学生入试，经营学部不面试。法学部则根据报名时登记的地址类别区分面试方式。上智大学同年度的外国人入试要查四谷校区的考场安排。|2027年度の立命館大学外国人留学生入試では経営学部は面接なし。法学部は出願時の住所区分で面接方法が変わります。上智大学の同年度の外国人入試では四谷キャンパスの会場案内を確認しましょう。|In Ritsumeikan’s 2027 international admission, Business Administration has no interview. For Law, the address category matters. Sophia’s 2027 foreign student exam specifies Yotsuya campus.|Bagi kemasukan antarabangsa Ritsumeikan 2027, Pentadbiran Perniagaan tiada temu duga. Untuk Undang-undang, kategori alamat penting. Ujian pelajar antarabangsa Sophia 2027 di Kampus Yotsuya.")],
 [t("查渡日前入学许可|渡日前入学許可を調べる|Look for pre-arrival admission|Cari kemasukan sebelum ke Jepun"),
 t("JASSO 的名单适合找线索。再回到所报学部，看成绩要求、身份条件、结果通知与原件寄达。能在当地完成选拔，录取后仍要安排赴日入学。|JASSOの一覧を手がかりに、学部の要項で試験、出願条件、結果通知、原本の到着期限を確認します。渡日前に合格しても、入学に向けた渡日の準備は必要です。|Use JASSO’s directory as a starting point. Verify tests, eligibility, result dates and originals with the faculty. You still need to prepare to move to Japan for campus study.|Mulakan dengan senarai JASSO. Semak ujian, kelayakan, keputusan dan dokumen asal dengan fakulti. Kemasukan awal masih memerlukan persediaan berpindah ke Jepun untuk belajar.")]]},
 {id:'english',kind:'04',photo:'library',ref:['pearl','wasedaEn','kyoto'],dest:'schools',
 head:t("英语好，怎样选日本的英文项目？|得意な英語を生かせる進学先は？|Choosing an English-taught degree|Memilih ijazah dalam bahasa Inggeris"),
 intro:t("从你真正想上的一门课出发，找到合适的学位项目。|受けてみたい授業を一つ考え、合う学位課程を探しましょう。|Start with a class you really want to take.|Mulakan dengan satu subjek yang anda benar-benar mahu pelajari."),
 lines:[
 [t("看完整学位的授课语言|卒業までの授業言語を確認|Read beyond the first year|Semak bahasa hingga tamat pengajian"),
 t("搜索大学官网的 English-taught degree 或 English-based undergraduate program。只看到英语招生页，还要查高年级必修课。京都 iUP 起步时不要求日语，前两年半用英日两种语言学习，最后两年用日语学专业。|公式サイトで英語学位課程を探し、高学年の必修科目も確認します。京都iUPは当初は日本語力不要ですが、最初の2年半は英日両言語、最後の2年間は日本語で学びます。|Search for an English-taught degree on the university’s site. Read the later core modules too. Kyoto iUP uses English and Japanese for 2½ years before two years of specialised study in Japanese. No Japanese is required at the outset.|Cari ijazah berbahasa Inggeris di laman universiti. Semak subjek wajib tahun akhir. Kyoto iUP tidak memerlukan bahasa Jepun pada awalnya dan menggunakan kedua-dua bahasa selama 2½ tahun, kemudian bahasa Jepun untuk dua tahun terakhir.")],
 [t("英语好还要交什么？|英語以外の試験も調べる|Check the academic evidence|Semak keputusan akademik"),
 t("例如庆应 PEARL 2027 年 9 月入学，英语证明和学术考试是两项要求。不能用英语成绩替代 SAT 或规定的 IB Diploma 成绩。|慶應PEARLの2027年9月入学では、英語と学力試験の両方を求めます。英語スコアでSATや指定のIB成績を代用できません。|Keio PEARL for September 2027 requires academic evidence as well as English. An English score alone cannot replace SAT or qualifying IB Diploma results.|Keio PEARL bagi September 2027 memerlukan bukti akademik serta penguasaan bahasa Inggeris. Skor bahasa Inggeris sahaja tidak menggantikan SAT atau keputusan Diploma IB yang ditetapkan.")],
 [t("回到想解决的问题|自分の問いに戻る|Return to your question|Kembali kepada persoalan anda"),
 t("如果你关心家乡巴士很少，经济学也许让你研究票价，工程学可以研究线路。把两边课程表各选一门课，试写一句想研究的题目。|地元のバスの本数を増やしたいなら、経済学で運賃を、工学で路線を考えることができます。両方から一科目ずつ選び、研究したい問いを書きましょう。|If your town has infrequent buses, economics could help you study fares and engineering could help you redesign a route. Pick a module from each and write a question.|Jika bas di bandar anda jarang beroperasi, ekonomi boleh membantu mengkaji tambang dan kejuruteraan boleh menilai laluan. Pilih satu subjek daripada setiap bidang dan tulis persoalan anda.")]]},
 {id:'documents',kind:'05',photo:'classroom',ref:['entry','sophiaJa','g30','spsf','pearl'],dest:'courses',
 head:t("从申请截止日倒推准备顺序|出願締切から逆算する|Work backwards from a deadline|Rancang dari tarikh tutup"),
 intro:t("学校、考试机构和自己各有一张时间表。|学校、試験機関、自分の予定を照らし合わせます。|Plan around your school, the testing body and your own schedule.|Ambil kira jadual sekolah, badan peperiksaan dan diri sendiri."),
 lines:[
 [t("先锁定学部和年度|学部・年度を確認|Pin down the intake|Tentukan sesi kemasukan"),
 t("写下专业全名、入学月和入试方式。同一所大学的日文选拔和英文项目可能由不同办公室受理。|専攻の正式名称、入学月、入試方式を記録。同じ大学でも日本語と英語の課程で担当窓口が異なる場合があります。|Write the programme, entry month and admission track. Japanese and English routes may have separate offices even at the same university.|Catat program, bulan kemasukan dan kaedah pemilihan. Laluan Jepun dan Inggeris di universiti yang sama mungkin diuruskan oleh pejabat berlainan.")],
 [t("先做需要别人配合的事|人に依頼する書類を先に|Start with documents from others|Dahulukan dokumen daripada pihak lain"),
 t("确认推荐信由谁上传，成绩单是否密封，语言成绩是否直送。问清学校假期，预留签字、翻译和寄件时间。|推薦状の提出者、成績証明書の厳封、語学試験の直送を確認。学校の休業日を調べ、署名・翻訳・郵送の日数を取ります。|Check who submits references, whether transcripts must be sealed and how scores travel. Allow time for signatures, translation, postage and school holidays.|Semak pihak yang menghantar surat sokongan, keperluan sampul bermeterai dan kaedah penghantaran skor. Peruntukkan masa untuk tandatangan, terjemahan, pos dan cuti sekolah.")],
 [t("最后看每一项是否完成|最後に受理状況を確認|Check completion item by item|Semak penerimaan satu per satu"),
 t("区分网申截止、缴费截止和纸本必着。各栏写明时区和完成凭证。先保存提交记录，再按要求查收面试通知。|Web登録、支払い、書類必着の期限を区別し、時差と控えを記録します。送信記録を保存し、面接の連絡を確認しましょう。|Track online submission, payment and postal deadlines separately. Record the time zone and proof of completion, then watch for interview instructions.|Asingkan tarikh tutup borang, bayaran dan dokumen pos. Catat zon waktu dan bukti penghantaran, kemudian semak arahan temu duga.")]]},
 {id:'cost',kind:'06',photo:'coast',ref:['fee','rent','scholarships'],dest:'family',
 head:t("家里先预留哪些费用？|家族で考える初年度の費用|What should a family budget for?|Kos yang perlu dirancang keluarga"),
 intro:t("把一次性开支和每月生活费分开，先算第一年。|一時金と毎月の生活費に分けて、初年度を見積もります。|Separate one-off costs from monthly spending for the first year.|Asingkan kos sekali bayar daripada perbelanjaan bulanan tahun pertama."),
 lines:[
 [t("对照同一种学费口径|学費の内訳をそろえる|Compare like with like|Bandingkan kos yang setara"),
 t("大学的初年度纳付金可能已经包括入学金。分清学费、设施费与实验费，避免把其中一项重复加进去。|初年度納付金には入学金が含まれることがあります。授業料、施設費、実験費などの内訳を読み、重複を防ぎます。|First-year fees may include the admission fee. Check tuition, facilities and lab fees to avoid counting an item twice.|Yuran tahun pertama mungkin sudah merangkumi yuran kemasukan. Semak yuran pengajian, kemudahan dan makmal supaya tiada kos dikira dua kali.")],
 [t("第一笔钱何时需要？|最初の支払いはいつ？|When is the first payment?|Bila bayaran pertama perlu dibuat?"),
 t("把报名考试、录取后的缴费、租房初期费用和机票列在时间线上。如果同时申请几所学校，标记缴费日期是否早于另一所放榜。|受験料、合格後の納付金、住居の初期費用、航空券を時系列に並べます。併願校の発表前に入金が必要かも確認します。|Map exam costs, enrolment payments, move-in costs and flights. One deposit may be due before another university announces results.|Susun kos ujian, bayaran pendaftaran, kos awal sewa dan penerbangan mengikut tarikh. Deposit mungkin perlu dibayar sebelum keputusan universiti lain keluar.")],
 [t("奖学金另外核对|奨学金は別に確認|Track scholarships separately|Semak biasiswa berasingan"),
 t("核对申请时点、国籍、学校推荐和续领条件。奖学金尚未获批时，先按没有奖学金的情况做一版预算。|応募時期、国籍、学校推薦、継続条件を確認します。採用前は奨学金を差し引かずに試算しましょう。|Check timing, nationality, nomination and renewal conditions. Make a first budget without deducting unconfirmed scholarships.|Semak tarikh permohonan, kewarganegaraan, pencalonan dan syarat pembaharuan. Buat bajet tanpa menolak biasiswa yang belum diluluskan.")]]}
];
const faqData=()=>[
 [1,t("老师用什么语言上课？|授業は何語ですか？|What language do tutors use?|Apakah bahasa pengantar kelas?"),
 t("望屿承学的线上直播课用中文讲解。练习会用到日语或英语原文。升入大学后，授课语言由所选学位项目决定。|当塾のオンライン授業では中国語で解説し、日本語や英語の原文を使って練習します。進学後の授業言語は大学の課程ごとに異なります。|Our live online lessons are taught in Mandarin. Practice can involve original Japanese or English material. The degree you choose determines the language at university.|Kelas langsung kami diajar dalam bahasa Mandarin. Latihan menggunakan bahan asal bahasa Jepun atau Inggeris. Bahasa pengantar di universiti bergantung pada ijazah yang dipilih."),'courses'],
 [0,t("只有 SPM 就能申请本科吗？|SPMだけで学部に出願できますか？|Can I apply with SPM alone?|Bolehkah saya memohon dengan SPM sahaja?"),
 t("只读到 Form 5 的学生，应先问目标大学是否还需要后续课程或资格。把完整学业年限和手上的证书列出来。报名私塾本身不会增加正规教育年限。|Form 5までの場合、追加の課程や資格が必要か大学に照会しましょう。在学年数と資格を整理してください。通塾で正規の学校教育年数は増えません。|After Form 5, list all schooling and certificates and ask whether further study or another qualification is required. Our tuition does not count as another year of formal education.|Selepas Tingkatan 5, senaraikan tempoh persekolahan dan sijil. Tanya sama ada pengajian lanjut diperlukan. Kelas kami tidak menambah tahun persekolahan rasmi."),'story/eligibility'],
 [0,t("有统考和 SPM，应该选哪一个？|UECとSPMが両方ある場合は？|I have both UEC and SPM. Which should I select?|Saya mempunyai UEC dan SPM. Mana satu perlu dipilih?"),
 t("在准备单里两项都选。申请大学时，按要求区分高中毕业资格、成绩证明和标准化考试。|準備リストでは両方を選びます。実際の出願時には高校卒業資格、成績証明、標準テストを区別してください。|Choose both for your checklist. For actual applications, distinguish proof of graduation, school grades and standardised tests.|Tandakan kedua-duanya. Untuk permohonan sebenar, bezakan sijil tamat sekolah, keputusan sekolah dan ujian piawai."),'route'],
 [0,t("日语零基础，可以先准备英文项目吗？|日本語が初めてでも英語学位を目指せますか？|Can I start with an English degree if I know no Japanese?|Bolehkah saya memilih ijazah bahasa Inggeris tanpa asas bahasa Jepun?"),
 t("可以先从全英文授课项目看起。核对是不是全程英文、还需要哪些学术成绩，再安排生活日语。|英語で卒業できる課程から調べられます。授業言語と学力証明を確認し、生活に必要な日本語も少しずつ準備します。|Start with degrees taught fully in English. Check the language through graduation and the academic requirements (grades and tests), then plan to learn Japanese for everyday life.|Mulakan dengan ijazah yang diajar sepenuhnya dalam bahasa Inggeris. Semak bahasa hingga tamat pengajian dan syarat akademik. Pelajari juga bahasa Jepun untuk kehidupan harian."),'story/english'],
 [0,t("在吉隆坡考了 EJU，还要去日本吗？|クアラルンプールでEJUを受ければ渡日は不要ですか？|Will I still need to travel to Japan after taking the EJU in Kuala Lumpur?|Selepas EJU di Kuala Lumpur, perlukah saya ke Jepun?"),
 t("要看各学部有没有另设笔试或面试、在哪里举行。某些项目能在赴日前完成选拔，录取后仍需要赴日入学。|学部独自の筆記試験・面接の有無と会場によります。渡日前に選考が終わる課程でも、通学には入学に合わせた渡日が必要です。|Check for separate written tests, interviews and venues. Some decisions are made before you travel. You still move to Japan to attend campus classes.|Semak ujian bertulis tambahan, temu duga dan lokasi. Sesetengah keputusan diperoleh sebelum berlepas. Anda masih perlu ke Jepun untuk belajar di kampus."),'story/distance'],
 [1,t("会帮我代写志愿理由书吗？|志望理由書は代筆してもらえますか？|Will you write my application essay?|Adakah guru akan menulis esei permohonan saya?"),
 t("请自己写。老师可以帮你从真实经历里找素材、追问逻辑、指出哪里需要更具体。最终内容要能由你自己解释，也要遵守大学的写作规定。|本人が書きます。講師は実体験の整理や、論理と具体性の確認をお手伝いします。大学の規定を守り、自分の言葉で説明できる内容にしましょう。|You write the essay. A tutor can help identify experiences, question the reasoning and suggest where details are needed. Follow the university’s rules and use your own words.|Anda menulis sendiri. Guru membantu menyusun pengalaman dan meneliti hujah serta perincian. Ikut peraturan universiti dan gunakan kata-kata sendiri."),'course/english'],
 [2,t("什么时候开班，学费是多少？|開講日と受講料は？|When do courses start and what do they cost?|Bilakah kelas bermula dan berapakah yurannya?"),
 t("班期、课时、费用与退费条款尚未公布。开课前请确认按马来西亚时间几点上课、包含哪些科目、教材如何收费，以及缺课后的安排。家长专区的预算工具只估算赴日读大学的开支，不含望屿承学的课程费。|開講日、授業時間、受講料、返金条件は未発表です。マレーシア時間の授業時刻、科目、教材費、欠席時の扱いをご確認ください。費用試算の対象は日本での大学生活にかかる費用のみで、当塾の受講料は含みません。|Dates, hours, fees and refund terms have yet to be announced. Check class times in Malaysia, subjects, materials and absence policies. The budget tool covers only the cost of studying at university in Japan. It excludes our course fees.|Tarikh, jam, yuran dan syarat bayaran balik belum diumumkan. Semak waktu Malaysia, subjek, bahan dan polisi ketidakhadiran. Kalkulator bajet hanya meliputi kos pengajian universiti di Jepun dan tidak termasuk yuran kelas kami."),'family'],
 [1,t("还不确定专业，先上哪门课？|志望分野が未定なら何から？|What if I haven’t chosen a subject?|Bagaimana jika saya belum memilih bidang?"),
 t("先从选校与出愿的例题开始。拿两个感兴趣的专业，对比第一年必修课，再决定时间优先给哪门语言或学科。|「志望校選びと出願準備」の例題から始めてみましょう。関心のある二つの専攻の１年次の必修科目を比べ、優先する言語や科目を決めます。|Try the application lesson. Compare required first-year subjects in two fields before prioritising a language or exam.|Cuba latihan permohonan. Bandingkan subjek wajib tahun pertama dalam dua bidang sebelum mengutamakan bahasa atau ujian."),'course/apply'],
 [2,t("家长可以怎么参与？|家族はどのように関われますか？|How can a parent help?|Bagaimanakah ibu bapa boleh membantu?"),
 t("让孩子先讲为什么喜欢这个专业，家人再一起查看总预算、材料截止日和赴日考试安排。准备咨询时也可以选择家长身份。|まず本人に専攻を選んだ理由を聞き、費用の総額、書類の提出期限、受験のための渡日を一緒に確認します。相談文は保護者としても作れます。|Ask your child why the subject interests them. Check the total budget, document deadlines and any trips to Japan for exams together. You can prepare an enquiry as a parent.|Tanya anak mengapa mereka meminati bidang itu. Semak jumlah bajet, tarikh akhir penghantaran dokumen dan perjalanan ke Jepun untuk peperiksaan bersama-sama. Ibu bapa juga boleh menyediakan draf pertanyaan."),'family'],
 [2,t("准备单或咨询草稿会传给老师吗？|準備リストや相談文は先生に届きますか？|Are my checklist and draft sent to a tutor?|Adakah senarai dan draf dihantar kepada guru?"),
 t("不会。可先把内容下载或复制到自己的设备，等正式渠道开通后自行联系。请勿填写证件号码和敏感资料。|送信されません。端末に保存またはコピーして、窓口の開設後にご自身で連絡できます。身分証番号や機密情報は入力しないでください。|No. Save or copy the draft on your own device for when channels open. Do not enter identity numbers or sensitive details.|Tidak. Simpan atau salin draf pada peranti sendiri sehingga saluran dibuka. Jangan masukkan nombor pengenalan atau maklumat sensitif."),'contact']
];
const initData=()=>({u:dictionary(),about:who(),refs:refs(),photos:altText(),paths:pathsData(),courses:courses(),group:courseGroups(),programs:programs(),categories:categories(),articles:articles(),labels:lessonLabels(),faqs:faqData()});
const href=(url='home',loc=lang)=>'#'+loc+'/'+url;
const jump=(url,label,klass='go',sym='right',extra='')=>`<a class="${klass}" href="${href(url)}" ${extra}><span>${label}</span>${sym?icon(sym,20):''}</a>`;
const act=(op,label,klass='go',sym='right',extra='')=>`<button type="button" class="${klass}" data-op="${op}" ${extra}><span>${label}</span>${sym?icon(sym,19):''}</button>`;
const img=(key,alt='',eager=false,klass='')=>`<img class="${klass}" width="1536" height="1024" src="${ASSETS[key]}" alt="${esc(alt)}" ${eager?'loading="eager" fetchpriority="high"':'loading="lazy" decoding="async"'}>`;
const photo=(key,klass='',eager=false)=>`<div class="picture ${klass} pic-${key}">${img(key,data.photos[key],eager)}</div>`;
const stamp=txt=>`<span class="eyebrow" lang="en">${txt}</span>`;
const head=(en,title,txt='',url='',label='')=>`<div class="headrow"><div>${stamp(en)}<h2>${title}</h2>${txt?`<p>${txt}</p>`:''}</div>${url?jump(url,label,'text-link'):''}</div>`;
const section=(content,cls='',id='')=>`<section class="module ${cls}" ${id?`id="${id}"`:''}><div class="wrap">${content}</div></section>`;
const external=(key)=>{const entry=data.refs[key];if(!entry)throw Error('missing source '+key);return `<a class="external" href="${entry[1]}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"><span>${entry[0]}</span>${icon('out',16)}</a>`};
const citations=(keys,simple=false)=>`<div class="refs ${simple?'small-refs':''}">${!simple?`<h3>${data.u.sourceCheck}</h3>`:''}${keys.map(external).join('')}${!simple?`<small>${data.u.reviewed}　${nowChecked}</small>`:''}</div>`;
const note=(a,cls='')=>`<aside class="note ${cls}">${a}</aside>`;
const rowLink=(to,big,small,index='')=>`<a class="row-link" href="${href(to)}">${index?`<em>${index}</em>`:''}<span><strong>${big}</strong>${small?`<small>${small}</small>`:''}</span>${icon('right',24)}</a>`;
const cards=(title,body,id='')=>`<article class="text-part" ${id?'id="'+id+'"':''}><h2>${title}</h2>${body}</article>`;
const pageTitles=()=>({home:data.u.tag,course:data.courses.find(x=>x.id===item)?.name,story:data.articles.find(x=>x.id===item)?.head,route:data.u.route,about:data.u.about,courses:data.u.courses,schools:data.u.schools,guide:data.u.guide,faq:data.u.faq,family:data.u.family,contact:data.u.contact,letter:data.u.letter,source:data.u.source+' / '+data.u.privacy});
const parentPage=()=>({course:'courses',story:'guide',letter:'about'}[page]||page);
const crumb=(current='',prev='')=>`<div class="crumb"><a href="${href()}">${data.u.home}</a>${icon('tiny',14)}${prev?`<a href="${href(prev)}">${data.u[prev]}</a>${icon('tiny',14)}`:''}<span aria-current="page">${current||pageTitles()[page]}</span></div>`;
const intro=(en,title,desc='',key='',parent='',bar='')=>`<section class="intro ${key?'with-photo':''}"><div class="wrap">${crumb('',parent)}<div class="intro-body"><div>${stamp(en)}<h1>${title}</h1>${desc?`<p>${desc}</p>`:''}${bar}</div>${key?photo(key,'inner-photo',true):''}</div></div></section>`;
function nzEditions(site,lang,route='home',item=''){
 const [label,letter,version] = {
   zh:['三版对照','Amber 的信','方案'],ja:['デザイン比較','Amberの手紙','デザイン'],
   en:['Compare designs','Amber’s letter','Design'],ms:['Banding reka bentuk','Surat Amber','Reka bentuk']
 }[lang];
 function jumpTo(n){
   if(n===1){
    const id=({about:'about',letter:'founder',course:'courses',courses:'courses',guide:'guide',story:'guide',schools:'guide',route:'routes',faq:'faq',contact:'contact'})[route]||'';
    return '../1/'+(lang==='ja'?'':lang+'.html')+(id?'#'+id:'');
   }
   return '../'+n+'/#'+lang+'/'+route+(item?'/'+encodeURIComponent(item):'');
 }
 const select=[1,2,3].map(n=>n===site?`<b aria-current="page"><span class="nz-hide">${version} </span>0${n}</b>`:`<a href="${jumpTo(n)}" aria-label="${version} 0${n}">0${n}</a>`).join('');
 const home={zh:'首页',ja:'ホーム',en:'Home',ms:'Utama'}[lang];
 const overview='../'+(lang==='zh'?'':'?lang='+lang);
 return `<nav class="nz-editions${route==='letter'?' nz-at-letter':''}" aria-label="${route==='letter'?label+' · '+letter:label}"><div><a class="nz-back" href="${overview}"><span aria-hidden="true">←</span> ${label}</a>${route==='letter'?`<a class="nz-home-link" href="${site===1?'#home':'#'+lang+'/home'}">${home}</a>`:`<a class="nz-letter-link" aria-label="${letter}" href="${site===1?'#founder':'#'+lang+'/letter'}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg><span>${letter}</span></a>`}<span class="nz-numbers">${select}</span></div></nav>`;
}
function nzEnd(lang){
 const name={zh:'返回三版对照',ja:'デザイン比較に戻る',en:'Back to design comparison',ms:'Kembali ke perbandingan'}[lang];
 return `<div class="nz-end"><a href="../${lang==='zh'?'':'?lang='+lang}">← ${name}</a></div>`
}

function header(){
 const u=data.u, m=parentPage(), top=skin==='a'?['about','courses','route','schools','guide','family']:['route','schools','courses','guide','family','about'];
 const link=key=>`<a href="${href(key)}" ${key===m?'aria-current="page"':''}>${u[key]}</a>`;
 return `<a class="skip" href="#main" data-op="skip">${u.skip}</a>${nzEditions(2,lang,page,item)}<header class="mast"><div class="bar">${brand()}<nav aria-label="${u.nav}" class="wide">${top.map(link).join('')}</nav><div class="mast-actions">
 <div class="lang"><button type="button" class="lang-btn" aria-label="${u.language} · ${languageNames[lang]}" aria-expanded="false" data-op="languages" aria-controls="languages">${icon('globe',18)}<span>${{ja:'日本語',zh:'中文',en:'EN',ms:'BM'}[lang]}</span>${icon('down',14)}</button>
 <div id="languages" class="lang-list" hidden>${Object.entries(languageNames).map(([k,l])=>`<a href="${href(page+(item?'/'+item:''),k)}" lang="${htmlLang[k]}" data-lang="${k}" ${k===lang?'aria-current="true"':''}>${l}${k===lang?icon('check',17):''}</a>`).join('')}</div></div>
 <a class="mast-ask" href="${href('contact')}">${icon('talk',18)}<span>${u.contact}</span>${icon('right',16)}</a>
 <button type="button" data-op="menu" class="burger" aria-label="${u.menu}" aria-controls="mobnav" aria-expanded="false">${icon('menu',25)}${icon('close',25)}</button></div></div>
 <nav class="small-nav" id="mobnav" aria-label="${u.menu}" hidden><div>${['home',...top,'letter','faq','contact'].map((k,i)=>`<a href="${href(k)}" ${page===k?'aria-current="page"':''}><small>${pad(i+1)}</small><span>${u[k]}</span>${icon('right')}</a>`).join('')}</div></nav></header>`;
}
function footer(){
 const u=data.u;
 return `<footer class="foot"><div class="wrap">
 <div class="foot-top"><div>${brand()}<p>${u.tag}</p></div><nav aria-label="${u.map}">${['about','letter','courses','route','schools','guide','family','faq','contact'].map(k=>`<a href="${href(k)}">${u[k]}</a>`).join('')}</nav><button data-op="top" class="round" aria-label="${u.top}">${icon('up')}</button></div>
 <div class="foot-base"><a href="${href('source')}">${u.source} · ${u.privacy}</a><span>${u.disclosure}</span><span>© 2026 Nozoshima</span></div></div>${nzEnd(lang)}</footer>`;
}
const cta=()=>section(`<div class="cta-body"><div>${stamp('Contact')}<h2>${data.u.askMore}</h2><p>${data.u.noSend}</p></div>${jump('contact',data.u.ask,'primary','right')}</div>`,'ask-section');
const indexLabels=()=>[t("学历与考试|学歴と試験|Entry & tests|Kelayakan dan ujian"),t("课程与课堂|授業について|Our lessons|Kelas kami"),t("家长与费用|保護者・費用|Parents & fees|Keluarga dan yuran")];
const questions=(list)=>`<div class="questions">${list.map(([key,q,a,url])=>`<details data-question="${data.faqs.findIndex(v=>v[1]===q)}"><summary><i>Q</i><span>${q}</span>${icon('plus',23)}</summary><div><p>${a}</p>${url&&url!==page?jump(url,data.u[({story:'guide',course:'courses'})[url.split('/')[0]]||url.split('/')[0]],'text-link'):''}</div></details>`).join('')}</div>`;
const makeHeading=()=>`<h1 tabindex="-1">${data.u.home}</h1>`;
const slides=()=>[
 {
 photo:'study',
 label:t("马来西亚 · 中文授课的线上私塾|マレーシアの学生のための進学塾|Online tuition in Mandarin|Kelas dalam talian · Bahasa Mandarin"),
 title:t("从马来西亚，~走进日本大学。|マレーシアから、~日本の大学へ。|From Malaysia~to university~in Japan.|Dari Malaysia~ke universiti~di Jepun."),
 copy:t("用熟悉的中文，读懂日本升学。~从日语和 EJU 备考，到英文授课项目申请。|日本語・EJU対策も、英語学位への出願も。~中国語のオンライン授業で準備できます。|Prepare for the EJU, learn Japanese or apply for an English-taught degree with guidance in Mandarin.|Belajar bahasa Jepun, bersedia untuk EJU atau mohon ijazah dalam bahasa Inggeris dengan bimbingan dalam bahasa Mandarin."),
 primary:['courses',data.u.watch],other:['route',t("选择升学路线|進学ルートを探す|Find my route|Cari laluan")]
 },
 {photo:'campus',
 label:t("用英语读日本大学|英語で学ぶ学位課程|An English-taught degree|Ijazah dalam bahasa Inggeris"),
 title:t("用擅长的英语，~申请日本大学。|得意な英語で、~日本で学ぶ。|Study in Japan,~in English.|Belajar di Jepun~dalam bahasa~Inggeris."),
 copy:t("先比较想读的专业，再查录取要求。~用中文梳理思路，用自己的英语写出申请理由。|興味のある専攻と入試条件を見比べて、~中国語で整理した経験を自分の英語で伝えます。|Compare subjects, explore entry requirements and use your own experiences to write an application.|Bandingkan bidang, semak syarat dan tulis permohonan berdasarkan pengalaman anda sendiri."),
 primary:['course/english',data.u.watch],other:['schools',data.u.compare]},
 {photo:'classroom',
 label:t("志愿理由 · 面试训练|志望理由と面接の練習|Interview practice|Latihan temu duga"),
 title:t("为什么想学？~说自己的故事。|志望理由を、~自分の言葉で。|Tell your story~in your words.|Kisah anda,~kata-kata anda."),
 copy:t("从自己做过的一件事说起。~跟着老师的追问，一步步找到答案。|自分が経験した出来事を一つ選び、~先生と対話しながら志望理由を深めます。|Start with one experience. Work through follow-up questions with a tutor to explain why it matters.|Mulakan dengan satu pengalaman. Berlatih bersama guru untuk menerangkan kepentingannya."),
 primary:['course/interview',data.u.try],other:['about',data.u.about]}
];
const lines=(txt,adorn=false)=>txt.split('~').map((a,i,arr)=>`<span>${a}${adorn&&i===arr.length-1?underline():''}</span>`).join(xl()?' ':'');
function slideBody(i){
 const a=slides()[i],u=data.u;
 return `<div class="cover-inner" data-shot="${i}">
 <div class="copy"><div class="eyeline"><b></b><span>${a.label}</span></div>
 <h1>${lines(a.title,true)}</h1>
 <p>${lines(a.copy)}</p>
 <div class="hero-links">${jump(...a.primary,'primary')}${jump(...a.other,'text-link','right')}</div>
 </div>${photo(a.photo,'cover-img',true)}</div>`
}
function heroA(){
 const u=data.u,i=state.slide;
 return `<section class="cover" aria-label="${u.tag}"><div id="cover-content" aria-live="polite" aria-atomic="true">${slideBody(i)}</div>
 <div class="pager">
 <button type="button" data-op="prev" aria-label="${u.prev}">${icon('left',22)}</button>
 <div class="count"><span id="current-number">${pad(i+1)}</span><div class="progress"><i style="--n:${i}"></i></div><span>03</span></div>
 <button type="button" data-op="next" aria-label="${u.next}">${icon('right',22)}</button>
 </div><div class="folio" aria-hidden="true">Nozoshima　 /　 Malaysia to Japan</div></section>`;
}
function heroB(){
 return `<section class="panorama">${photo('coast','splash',true)}<div class="wrap">
 <div class="before-title" lang="en"><i></i>NOZOSHIMA <span></span> MALAYSIA &nbsp; / &nbsp; JAPAN</div>
 <h1>${lines(t("下一站，~日本的大学。|次の目的地は、~日本の大学。|Next stop,~university~in Japan.|Hentian seterusnya,~universiti di Jepun."))}</h1>
 <p>${lines(t("在马来西亚，用中文准备日本升学。~英文项目申请、日语与 EJU 线上直播课。|マレーシアから、中国語で進学準備。~日本語・EJU対策と英語学位への出願をオンラインで。|Live online guidance in Mandarin for students in Malaysia. Prepare for the EJU or apply to study in English.|Kelas langsung dalam bahasa Mandarin untuk pelajar di Malaysia. Bersedia untuk EJU atau mohon program bahasa Inggeris."))}</p>
 <div class="hero-links">${jump('route',data.u.begin,'primary','right')}${jump('courses',data.u.watch,'text-link','right')}</div></div>
 </section>`
}
function profileBand(){
 const d=data.paths;
 return `<section class="choose-bar"><div class="wrap"><div><small>${t("选择学历|学歴から探す|Start here|Mula di sini")}</small><h2>${t("你现在读什么？|今の課程は？|What are you studying?|Anda belajar apa sekarang?")}</h2></div>
 <div class="group-choices">${d.profiles.slice(0,6).map(p=>jump('route/'+p.id,p.small,'profile-link','right')).join('')}${jump('route',t("更多|ほか|More|Lagi"),'profile-link last','right')}</div></div></section>`;
}
function express(){
 const entries=[
 [t("英文授课项目|英語学位プログラム|Degrees in English|Ijazah bahasa Inggeris"),t("选校、文书与英语面试|学部選び・エッセイ・面接|Programmes, essays, interviews|Program, esei dan temu duga"),'course/english','globe'],
 [t("日语与 EJU|日本語とEJU|Japanese & EJU|Bahasa Jepun & EJU"),t("基础日语、文科与理科|基礎日本語・文系・理系|Language, humanities, sciences|Bahasa, kemanusiaan dan sains"),'courses/eju','book'],
 [t("出愿与校内考|出願と大学別対策|University admissions|Kemasukan universiti"),t("申请材料、小论文、面试|出願書類・小論文・面接|Documents, essays and tests|Dokumen, esei dan ujian"),'courses/uni','pencil']
 ];
 return `<nav class="doorways wrap" aria-label="${data.u.courses}">${entries.map(([name,txt,url,art])=>`<a href="${href(url)}">${icon(art,35)}<div><h2>${name}</h2><p>${txt}</p></div>${icon('right',22)}</a>`).join('')}</nav>`;
}
const founderBand=()=>section(`<div class="two story-band"><a class="letter-photo" href="${href('letter')}" aria-label="${data.u.letter}">${photo('letter')}<span class="seal" aria-hidden="true">${emblem()}</span></a><div class="section-copy">
 ${stamp('Letter from Amber')}<h2>${t("为什么创办~望屿承学？|望屿承学を~始めた理由。|Why I started~Nozoshima.|Mengapa saya~menubuhkan Nozoshima.") .split('~').join('<br>')}</h2>
 <p>${founderText()[0]}</p><p class="credit">${data.about.founder} <span>Amber</span></p>${jump('letter',data.u.read,'text-link')}</div></div>`,'story-home');
const pathwayBand=()=>section(head('Two pathways',t("用英语还是日语读大学？|英語で学ぶ？ 日本語で学ぶ？|English or Japanese?|Bahasa Inggeris atau Jepun?"),'', 'route',data.u.begin)+
 `<div class="track-pair">${data.paths.tracks.slice(0,2).map((v,i)=>`<a href="${href('course/'+v.course)}" class="track-cell">${photo(i===0?'library':'study')}<div><em>0${i+1}</em><h3>${v.label}</h3>${icon('right',26)}</div><p>${v.fit}</p></a>`).join('')}</div>`,'track-home');
function sampleCourses(){
 const list=[0,2,4,7].map(i=>data.courses[i]);
 const example=data.courses.find(c=>c.id==='apply');
 return section(head('Inside our classes',t("走进望屿承学的课堂|授業をのぞいてみよう|Inside our lessons|Suasana pembelajaran"),'', 'courses',data.u.allCourses)+`<div class="two sample-block"><section class="practice" id="activity" data-lesson="apply">${activity(example)}</section><div>${list.map((c,i)=>rowLink('course/'+c.id,c.name,'',pad(i+1))).join('')}${jump('story/documents',t("看懂招生简章里的六个词|募集要項の六つの言葉|Six terms in an application guide|Enam istilah dalam panduan permohonan"),'text-link')}</div></div>`,'course-home');
}
const articleList=(list)=>`<div class="story-deck">${list.map(x=>`<a href="${href('story/'+x.id)}" class="article-thumb">${photo(x.photo)}<small lang="en">GUIDE　/　${x.kind}</small><h3>${x.head} ${icon('right',19)}</h3><p>${x.intro}</p></a>`).join('')}</div>`;
const digest=()=>section(head('Student guides',data.u.guide,'','guide',data.u.seeGuides)+articleList(data.articles.slice(0,3).map((v,i)=>i===2?{...v,photo:'classroom'}:v)),'digest');
const faqBand=()=>section(`<div class="two q-block"><div class="section-copy">${stamp('FAQ')}<h2>${data.u.faq}</h2>${jump('faq',t("查看全部问题|すべての質問|All questions|Semua soalan"),'text-link')}</div>${questions([0,4,6,8].map(k=>data.faqs[k]))}</div>`,'faq-home');
const uniBand=()=>section(`<div class="two uni-block"><div class="section-copy">${stamp('University finder')}<h2>${t("这个专业，~要去日本面试吗？|この学部の面接は、~日本まで行くの？|Do you have to fly~to the interview?|Perlu ke Jepun~untuk temu duga?").split('~').join('<br>')}</h2><p>${t("同一所大学，不同学部的考法可能不同。查阅材料选拔、线上面试和到校考试的实例，打开大学简章核对。|同じ大学でも学部によって異なる選考方法。書類審査、オンライン面接、現地試験の例を大学の要項と照らし合わせてみましょう。|One faculty may require a visit while another decides on documents. See real examples with links to admissions offices.|Kaedah pemilihan mungkin berbeza mengikut fakulti. Lihat contoh sebenar berserta pautan ke laman universiti.")}</p>${jump('schools',data.u.compare,'primary')}</div>${photo('campus')}</div>`,'uni-home');
const familyLine=()=>section(`<div class="family-line">${icon('family',37)}<div><h2>${data.u.family}</h2><p>${t("入学费用、每月生活费与家人可以一起核对的事项。|初年度の費用、毎月の生活費、ご家族で確認しておきたいこと。|First-year fees, living expenses and what to check as a family.|Yuran tahun pertama, kos sara hidup dan perkara untuk disemak bersama keluarga.")}</p></div>${jump('family',data.u.costs,'text-link')}</div>`,'parents-home');
const home=()=>skin==='a'?heroA()+express()+founderBand()+sampleCourses()+uniBand()+digest()+familyLine()+faqBand():heroB()+profileBand()+pathwayBand()+uniBand()+sampleCourses()+founderBand()+digest()+familyLine()+faqBand();
function aboutPage(){
 const u=data.u,a=data.about;
 return intro('About Nozoshima',t("望屿承学，在马来西亚陪你准备。|マレーシアで始める日本の大学受験|A starting point in Malaysia|Bermula di Malaysia"),
 t("望屿承学 Nozoshima 是面向马来西亚学生的赴日升学私塾。老师用中文在线直播授课，陪你从自己的学制、兴趣和擅长的语言出发，准备日本大学本科入学。|望屿承学 Nozoshima は、マレーシアの生徒のためのオンライン進学塾です。中国語でのライブ授業を通じて、これまでの学習や興味、得意な言語に合わせて日本の大学受験を一緒に準備します。|Nozoshima is an online school for Malaysian students preparing for undergraduate study in Japan. We teach live in Mandarin, starting with your schooling, interests and language strengths.|Nozoshima ialah pusat bimbingan dalam talian bagi pelajar Malaysia yang ingin mengikuti ijazah pertama di Jepun. Kelas langsung dalam bahasa Mandarin mengambil kira latar pendidikan, minat dan kekuatan bahasa anda."),'kl')+
 section(head('Our approach',t("从你现在的位置开始|今のあなたから始める|Start with your own questions|Mulakan dengan soalan anda"))+
 `<div class="pillars">${[
 [t("先用你熟悉的语言|まずは慣れた言葉で|Begin in a familiar language|Mulakan dengan bahasa yang dikenali"),t("「出愿」「必着」「学部」是什么意思？先用中文对照大学简章，再回到原文，下一次你也能自己查。|「出願」「必着」「学部」をまず中国語で理解し、要項の原文に戻ります。次は自分で調べられるように。|Understand terms such as 出願 and 必着 in Mandarin, then find them in the Japanese guidelines yourself.|Fahami istilah seperti 出願 dan 必着 dalam bahasa Mandarin, kemudian cari sendiri dalam panduan bahasa Jepun."),'story/documents'],
 [t("从英语优势出发|得意な英語を生かす|Make use of your English|Manfaatkan bahasa Inggeris"),t("习惯用英语学习的同学，可以先比较英语学位。我们也会一起查日语项目，看哪边更接近你想学的专业。|英語で学んできた方は、英語学位から探せます。日本語の課程も調べ、学びたい専門に合う方を比較します。|Start with an English degree if that is how you learn best. Compare a Japanese course too, focusing on what you want to study.|Jika anda biasa belajar dalam bahasa Inggeris, terokai ijazah bahasa Inggeris dahulu. Bandingkan juga program Jepun mengikut bidang minat."),'story/english'],
 [t("和家人一起做决定|ご家族と一緒に選ぶ|Make the decision together|Buat keputusan bersama"),t("考试要不要出国，第一年大概要花多少钱？把这些问题拿到家里的餐桌上，和自己的选择一起讨论。|受験のための渡日は必要か、初年度の予算はどれくらいか。進路を選ぶとき、ご家族で話せる形に整理します。|Do you need to travel for a test? What might year one cost? Bring both questions to the family table when comparing options.|Perlukah anda ke luar negara untuk ujian? Berapakah kos tahun pertama? Bincangkan bersama keluarga semasa membandingkan pilihan."),'family']
 ].map(([h,p,url],i)=>`<a href="${href(url)}"><em>${pad(i+1)}</em><h3>${h}</h3><p>${p}</p>${icon('right',23)}</a>`).join('')}</div>`)+founderBand()+
 section(`<div class="two lead-profile">${photo('notes')}<div class="section-copy">${stamp(a.director)}<h2>${a.teacher}</h2><p>${a.bio}</p><p>${a.teaching}</p><p>${a.job}</p><small>${a.scope}</small>${jump('schools',u.compare,'text-link')}</div></div>`)+section(note(u.preU),'tight')
}
function letterPage(){
 const d=data.about;
 return `<div class="wrap">${crumb('','about')}<article class="letter"><aside>${photo('letter','',true)}<div><b>Amber</b><span>${d.founder}　/　Nozoshima</span></div></aside><div class="letter-write">${stamp('A letter from Amber')}<h1>${data.u.letter}</h1>
 ${lang!=='zh'?`<a href="${href('letter','zh')}" data-lang="zh" hreflang="zh-Hans" class="original">${t("中文原文|中国語の原文を読む|Read the original in Chinese|Baca teks asal bahasa Cina")} ${icon('right',15)}</a>`:''}
 <div class="letter-text">${founderText().map(p=>`<p>${esc(p)}</p>`).join('')}</div>
 <div class="sign"><span>${d.founder}　/　望屿承学</span><strong>Amber</strong></div>
 ${jump('about',data.u.about,'text-link')}</div></article></div>`
}
function glossary(){
 const terms=[
  ['出願資格',t("报考资格。查你所读的学制符合哪一条，是否须提前申请资格审查。|どの条件に該当するか、出願前の資格審査が必要かを確認します。|Eligibility. Identify the clause that covers your schooling and check whether an advance assessment is required.|Kelayakan. Cari syarat yang sepadan dengan persekolahan anda dan semak sama ada penilaian awal diperlukan.")],
  ['出願期間',t("提交申请的期限。网申、缴费和材料寄达可能分别截止。|出願を受け付ける期間です。ウェブ登録、支払い、書類提出の締切を別々に調べます。|Application window. Online registration, payment and delivery of documents can have separate deadlines.|Tempoh permohonan. Tarikh akhir pendaftaran, bayaran dan penerimaan dokumen mungkin berbeza.")],
  ['必着',t("材料必须在指定日期前或当天送达。寄出日不等于送达日。|指定日までに相手に届く必要があります。発送日とは異なります。|Must arrive by the stated date. Allow for delivery time.|Dokumen mesti tiba selewat-lewatnya pada tarikh yang dinyatakan. Ambil kira masa penghantaran.")],
  ['消印有効',t("按邮戳上的日期判断。先确认从马来西亚寄件是否适用同一规定。|消印の日付で判定します。マレーシアからの発送にも同じ規定が適用されるか確認します。|The postmark date counts. Check whether this also applies to mail sent from Malaysia.|Berdasarkan tarikh cap pos. Pastikan peraturan ini juga terpakai kepada kiriman dari Malaysia.")],
  ['選考方法',t("选拔方式。找出每一轮的材料、笔试或面试要求，再核对考试地点。|各段階で、書類審査・筆記試験・面接のどれが行われるか、実施場所と併せて調べます。|Selection process. Check the documents, tests, interviews and locations for each round.|Kaedah pemilihan. Semak dokumen, ujian, temu duga dan lokasi bagi setiap peringkat.")],
  ['入学手続',t("录取后的入学手续。另记确认入学、缴费和提交正本的截止日。|合格後の手続きです。入学意思の確認、納付金、原本提出などの期限を書き出します。|Enrolment after an offer. Note deadlines for accepting, paying and sending originals.|Pendaftaran selepas menerima tawaran. Catat tarikh akhir pengesahan, pembayaran dan penghantaran dokumen asal.")]
 ];
 return `<section class="terms">${stamp('Reading an application guide')}<h2>${t("招生简章里的六个词|募集要項の六つの言葉|Six useful Japanese terms|Enam istilah bahasa Jepun")}</h2><dl>${terms.map(([word,copy])=>`<div><dt lang="ja">${word}</dt><dd>${copy}</dd></div>`).join('')}</dl>${jump('course/apply',data.u.try,'text-link')}</section>`
}
const courseFlags=['all','en','eju','uni'];
function coursesPage(){
 const n=Math.max(0,courseFlags.indexOf(item)),cs=data.courses.filter(c=>!n||c.group===n);
 return intro('Courses',data.u.courses,t("从第一次写假名，到把志愿理由说清楚。选一门课，看老师会怎么带你练。|初めてひらがなを書く日から、志望理由を自分で伝える日まで。各講座の練習を一つ体験してみましょう。|From your first kana to your university interview. Open any lesson to try an exercise and see how we teach.|Daripada kana pertama hingga temu duga universiti. Pilih kursus untuk mencuba latihan dan melihat cara kami mengajar."),'classroom','',`<b class="infoline">${data.labels.method}</b>`)+
 section(`<nav class="filters" aria-label="${data.u.courses}">${data.group.map((v,i)=>`<a href="${href('courses'+(i?'/'+courseFlags[i]:''))}" ${n===i?'aria-current="true"':''}>${v}</a>`).join('')}</nav>
 <div class="catalog">${cs.map(c=>`<a href="${href('course/'+c.id)}">${icon(c.icon,35)}<div class="catalog-desc"><small>${data.group[c.group]}</small><h2>${c.name}</h2><p>${c.lead}</p></div><span class="end-arrow">${icon('right',24)}</span></a>`).join('')}</div>
 ${note(data.labels.sample+' '+data.u.price)}${rowLink('route',data.u.route,data.u.begin)}`,'thin-start');
}
function activity(c){
 const [q,a,b,ans,why]=c.quiz,picked=state.answers[c.id],done=picked!==undefined;
 return `<span class="overline">TRY IT　/　${data.labels.test}</span><h2>${q}</h2><div class="answers">${[a,b].map((v,i)=>`<button data-op="answer" data-i="${i}" type="button" class="${done&&i===picked?(ans===i?'right':'retry'):''}" aria-pressed="${i===picked}"><b>${'AB'[i]}</b><span>${v}</span>${i===picked?icon(ans===i?'check':'close'):''}</button>`).join('')}</div>
 <div class="answer-note" role="status">${done?`<strong>${picked===ans?data.labels.good:data.labels.revise}　·　${'AB'[ans]}</strong><p>${why}</p>`:''}</div><small>${data.labels.self}</small>`
}
function coursePage(){
 const n=data.courses.findIndex(c=>c.id===item),c=data.courses[n],b=data.courses[(n+1)%data.courses.length],l=data.labels,u=data.u;
 return intro('Course　/　'+pad(n+1),c.name,c.lead,c.photo,'courses',`<b class="infoline">${l.method}</b>`)+
 section(`<div class="column"><aside class="indexpane">${data.courses.map(x=>`<a href="${href('course/'+x.id)}" ${x.id===item?'aria-current="page"':''}>${x.short} ${icon('tiny',15)}</a>`).join('')}</aside>
 <div class="content-body">${cards(l.who,`<p>${c.fit}</p>`)}${cards(l.how,`<ol class="nums">${c.steps.map((x,i)=>`<li><i>${pad(i+1)}</i>${x}</li>`).join('')}</ol>`)}
 <section class="practice" id="activity">${activity(c)}</section>${cards(l.takeaway,`<p>${c.output}</p>`)}
 ${citations(c.ref,true)}${note(l.sample+' '+u.price)}<div class="actions">${jump('contact',l.ask,'primary','right',`data-course="${c.id}"`)}${jump('courses',u.allCourses,'text-link')}</div>
 ${rowLink('course/'+b.id,b.name,l.next)}</div></div>`,'article-body')
}
function dates(){
 return `<div class="dates"><h2>2027　EJU · Kuala Lumpur</h2>
 ${exams().map(x=>`<div><b>${t("第"+x.no+"次|第"+x.no+"回|Session "+x.no+"|Sesi "+x.no)}</b><div><small>${t("海外报名期|海外の出願期間|Overseas applications|Pendaftaran luar Jepun")}</small>${x.from} – ${x.until.slice(5)}</div><div><small>${t("考试日|試験日|Exam day|Tarikh ujian")}</small><strong>${x.date}</strong></div></div>`).join('')}
 <p>${t("这里的 2027 指考试年份。能用哪次成绩，要看目标大学接受的场次。请同时核对马来西亚当地通知的年份。|2027は試験の実施年です。利用できる回は大学の要項で確認し、マレーシアの現地案内も対象年を確かめましょう。|2027 is the test year. Verify accepted sittings with the university. Check the year on the Malaysian registration notice too.|2027 ialah tahun ujian. Semak sesi yang diterima dengan universiti serta tahun pada notis pendaftaran Malaysia.")}</p>${external('eju')}</div>`
}
function guidePage(){
 return intro('Student guides',data.u.guide,t("从马来西亚出发，读手里的简章，排出自己的准备顺序。|マレーシアから出願する前に、要項の読み方と準備の順序を確認しましょう。|Practical reading for Malaysian students planning their next application.|Panduan untuk pelajar Malaysia yang merancang permohonan ke Jepun."))+
 section(articleList(data.articles),'thin-start')+section(dates(),'tight')+faqBand();
}
function storyPage(){
 const a=data.articles.find(e=>e.id===item);
 return intro('Guide　/　'+a.kind,a.head,a.intro,a.photo,'guide')+
 section(`<div class="column"><aside class="indexpane"><h2>${data.u.guide}</h2>${data.articles.map(x=>`<a href="${href('story/'+x.id)}" ${x.id===item?'aria-current="page"':''}>${x.head}${icon('tiny',15)}</a>`).join('')}</aside>
 <article class="content-body">${item==='eju'?dates():''}${a.lines.map(([title,line],i)=>cards(`<i>${pad(i+1)}</i>${title}`,`<p>${line}</p>`)).join('')}${item==='eligibility'?note(data.u.preU):item==='documents'?glossary():''}
 ${citations(a.ref)}<p class="fine">${data.u.official}</p><div class="actions">${jump(a.dest,data.u[a.dest],'primary')}${jump('guide',data.u.seeGuides,'text-link')}</div></article></div>`,'article-body')
}
function faqPage(){
 return intro('Questions & answers',data.u.faq)+section(`<div class="column"><aside class="indexpane">${indexLabels().map((e,i)=>`<button type="button" data-op="scroll" data-id="qa${i}">${e}${icon('down',16)}</button>`).join('')}</aside><div>${indexLabels().map((e,i)=>`<section class="qgroup" id="qa${i}"><h2>${e}</h2>${questions(data.faqs.filter(x=>x[0]===i))}</section>`).join('')}</div></div>`,'thin-start')
}
function sourcePage(){
 return intro('Information & privacy',data.u.source+' · '+data.u.privacy)+section(`<div class="readbox">${cards(data.u.privacy,`<p>${data.u.quiet}${xl()?' ':''}${data.u.noSend}</p><p>${t("我们没有在页面中加入第三方跟踪脚本。复制、下载或打印的内容会留在你所选的设备或位置。访问外部资料时，请参照相应网站的隐私说明。|第三者のトラッキング機能は設置していません。コピー、保存、印刷をした内容は端末や保存先に残ります。外部サイトでは各サイトの方針をご確認ください。|No third-party tracking scripts are embedded. Copies, downloads and prints can remain on your device or chosen destination. External sites have their own privacy policies.|Tiada skrip penjejakan pihak ketiga disertakan. Salinan, muat turun dan cetakan boleh kekal pada peranti atau lokasi pilihan anda. Laman luar mempunyai dasar privasi sendiri.")}</p><p>${data.u.disclosure}</p>`)}
 ${cards(data.u.source,`<p>${data.u.official}</p>${citations(Object.keys(data.refs))}`)}</div>`,'thin-start')
}
const initial=()=>({slide:0,answers:{},profile:[],track:'both',loc:0,prepared:false,filters:{track:'all',field:'all',mode:'all'},query:'',picks:[],budget:['','','',''],role:0,topic:0,focus:'',notes:'',draft:null,dirty:false});
let state=initial();
const optionGroup=(name,entries,val,kind='radio')=>`<div class="choices ${kind}">${entries.map(([v,label])=>`<label><input type="${kind}" name="${name}" value="${v}" ${(Array.isArray(val)?val.includes(String(v)):String(val)===String(v))?'checked':''}><span>${label}</span></label>`).join('')}</div>`;
const field=(text,entries,name,val,kind='radio',sub='')=>`<fieldset><legend>${text}${sub?`<small>${sub}</small>`:''}</legend>${optionGroup(name,entries,val,kind)}</fieldset>`;
const entries=a=>a.map((s,i)=>[i,s]);
const profiles=(name,heading='')=>field(heading||data.paths.profile,data.paths.profiles.map(x=>[x.id,x.label]),name,state.profile,'checkbox',data.paths.add);
const printButtons=(mode)=>`<div class="actions noprint">${act('export',data.u.save,'secondary','save',`data-file="${mode}"`)}${act('print',data.u.print,'secondary','print',`data-file="${mode}"`)}</div>`;
function routePage(){
 const p=data.paths;
 return intro('Your pathway',data.u.route,p.lead,'notes','',`<div class="actions">${act('scroll',p.open,'text-link','down','data-id="planner"')}</div>`)+
 section(`<div class="track-explain">${p.tracks.slice(0,2).map((a,i)=>`<article><span>${pad(i+1)} / ${i?'JAPANESE':'ENGLISH'}</span><h2>${a.label}</h2><p>${a.todo}</p>${jump('course/'+a.course,data.u.watch,'text-link')}</article>`).join('')}</div>`,'thin-start')+
 section(`<div class="form-side"><div class="section-copy">${stamp('Planning sheet')}<h2>${p.result}</h2><p>${p.scope}</p><small>${data.u.quiet}</small></div>
 <form id="plan-form" class="form-body">${profiles('profile',p.open)}<div class="warn" id="profile-warning" role="alert"></div>
 ${field(p.lang,p.tracks.map(a=>[a.id,a.label]),'track',state.track)}${field(p.exam,entries(p.locations),'loc',state.loc)}
 <div class="actions"><button type="submit" class="primary"><span>${p.make}</span>${icon('down')}</button>${act('plan-reset',data.u.reset,'minor','')}</div></form></div>
 <div id="plan-result">${state.prepared?planResult():''}</div>`,'form-shade','planner')+
 section(note(data.u.preU)+citations(['degree','local','kpm']),'tight')
}
function getChecks(){
 const p=data.paths,v=p.tracks.find(x=>x.id===state.track),chosen=p.profiles.filter(a=>state.profile.includes(a.id));
 return {v,chosen,info:chosen.map(x=>[x.label,x.detail]).concat([[v.label,v.todo],[p.locations[state.loc],p.tasks[state.loc]]])}
}
function planResult(){
 const u=data.u,p=data.paths,{chosen,info,v}=getChecks();
 return `<section class="result-box" id="mylist" tabindex="-1"><div class="print-head">望屿承学　Nozoshima</div>${stamp('Checklist')}<h2>${p.result}</h2>
 ${chosen.length>1?note(p.combined):''}
 ${info.map(([title,x],i)=>`<div class="planned"><h3><em>${pad(i+1)}</em>${title}</h3><p>${x}</p></div>`).join('')}
 <h3>${p.prompts}</h3><ul>${chosen.map(x=>`<li>${x.question}</li>`).join('')}</ul><small>${p.scope} ${u.preU}</small><div class="print-sources">${citations(['degree','local','kpm'],true)}<small>${data.u.reviewed} ${nowChecked}</small></div>
 <div class="actions noprint">${jump('contact',u.ask,'primary','right')}${jump('course/'+v.course,u.watch,'text-link')}${jump('schools',u.compare,'text-link','right','data-shortlist="1"')}</div>
 ${printButtons('mylist')}</section>`
}
const schoolCopy=()=>({
 title:t("看学部，比较考法。|学部ごとに入試を比べる|Compare admissions by programme|Bandingkan kaedah pemilihan"),
 lead:t("7 所大学，12 个本科项目示例。选同一兴趣方向，看哪些审核材料、哪些会面试，哪些需要到校。|7大学の12の学部・プログラムを例に、書類審査、オンライン面接、現地受験を比べます。|Explore 12 examples from seven universities, from document screening to online interviews or on-campus tests.|Terokai 12 contoh daripada tujuh universiti, termasuk semakan dokumen, temu duga dalam talian dan ujian di kampus."),
 period:t("以下是选拔方式示例，包含已结束的申请轮次。所示年份为入学年度，和 EJU 考试年份可能不同。学生所在地按报名时登记的地址类别核对。|募集を終了した回を含む選考例です。表示は入学年度で、EJUの実施年とは異なる場合があります。出願時に登録する住所区分もご確認ください。|These examples include closed rounds. Intake years can differ from EJU test years. Check the address category you register under when applying.|Contoh ini termasuk pusingan yang telah ditutup. Tahun kemasukan mungkin berbeza daripada tahun EJU. Semak kategori alamat semasa memohon."),
 filter:t("筛选|絞り込み|Filters|Tapis"),
 track:t("大学授课语言|授業言語|Teaching language|Bahasa pengantar"),
 mode:t("选拔方式|選考方法|Selection|Pemilihan"),
 field:t("专业方向|専攻分野|Subject area|Bidang pengajian"),
 text:t("输入大学或项目名称|大学名や課程名で検索|Search by university or degree|Cari universiti atau program"),
 add:t("加入比较|比較に追加|Compare|Bandingkan"),
 remove:t("已加入|選択中|Selected|Dipilih"),
 removeOne:t("移除|外す|Remove|Keluarkan"),
 count:t("符合条件的项目|該当する例|Matches|Padanan"),
 none:t("没有符合的示例。试试清除一项筛选，或直接查大学官网。|該当する例がありません。条件を減らすか、大学の公式サイトでお調べください。|No matching examples. Remove a filter or check the university site directly.|Tiada contoh yang padan. Kurangkan penapis atau semak laman universiti."),
 basket:t("我的比较表|比較リスト|My comparison|Perbandingan saya"),
 peek:t("查看比较|比較を見る|View selection|Lihat perbandingan"),
 limit:t("最多选 3 个。请先移除一个再添加。|3件まで選べます。1件外してから追加してください。|Choose up to three. Remove one before adding another.|Pilih sehingga tiga. Keluarkan satu sebelum menambah yang lain."),
 hint:t("最多选 3 个，可带入咨询草稿。|3件まで選択し、相談文にも反映できます。|Choose up to three for your enquiry.|Pilih sehingga tiga untuk pertanyaan."),
 tip:t("准备建议|準備のヒント|Preparation tip|Cadangan persediaan"),
 year:t("入学时间或学制|入学時期・期間|Intake or duration|Kemasukan atau tempoh"),
 title2:t("选拔要点|選考のポイント|What they assess|Kaedah penilaian")
});
const universityAliases={pearl:'keio 庆应 慶應 economics',commerce:'waseda 早稻田 早稲田 商科 commerce',physics:'nagoya 名大 名古屋 physics',ritbiz:'ritsumeikan 立命馆 立命館 management',giga:'keio 庆应 慶應 sfc',ritstem:'ritsumeikan 立命馆 立命館 engineering',isp:'hokkaido 北海道',sophiajp:'sophia 上智',cs:'waseda 早稻田 早稲田 cs computer science',spsf:'sophia 上智',ritlaw:'ritsumeikan 立命馆 立命館 law',kiup:'kyoto 京都'};
const screenPrograms=()=>data.programs.filter(p=>Object.entries(state.filters).every(([k,v])=>v==='all'||p[k]===v)&&state.query.toLowerCase().trim().split(/\s+/).every(x=>(p.uni+' '+p.title+' '+universityAliases[p.id]).toLowerCase().includes(x)));
const picks=()=>state.picks.map(id=>data.programs.find(p=>p.id===id)).filter(Boolean);
function programCards(){
 const s=schoolCopy(),items=screenPrograms(),c=data.categories;
 return `<div class="result-title"><span>${s.count}　<b>${items.length}</b> / 12</span><span>${s.hint}</span></div>
 <div class="p-cards">${items.map(v=>{
 const has=state.picks.includes(v.id);
 return `<article id="p-${v.id}"><header><span>${c.track[v.track]}</span><small>${v.intake}</small></header>
 <h2>${v.uni}</h2><h3>${v.title}</h3><p>${v.desc}</p>
 <div class="p-foot"><span>${icon('pin',17)}${c.mode[v.mode]}</span>${act('pick',has?s.remove:s.add,'compare-btn',has?'check':'plus',`data-id="${v.id}" aria-label="${has?s.remove+' · '+s.removeOne:s.add} · ${v.uni} · ${v.title}" data-picked="${has}"`)}</div>
 ${citations(v.refs,true)}</article>`}).join('')}</div>
 ${!items.length?`<section class="no-result"><p>${s.none}</p>${act('filters',data.u.reset,'text-link')}</section>`:''}`
}
function comparison(){
 const s=schoolCopy(),c=data.categories;
 return state.picks.length?`<section class="result-box comparison" id="mycompare" tabindex="-1">
 <div class="print-head">望屿承学　Nozoshima</div>${stamp('My shortlist')}<h2>${s.basket}</h2>
 <div class="compare-columns" style="--cols:${state.picks.length}">${picks().map(v=>`<article><h3>${v.uni}</h3><strong>${v.title}</strong>
 <dl>${[[s.year,v.intake],[s.track,c.track[v.track]],[s.mode,c.mode[v.mode]],[s.title2,v.desc],[s.tip,v.tip]].map(([k,a])=>`<div><dt>${k}</dt><dd>${a}</dd></div>`).join('')}</dl>
 ${citations(v.refs,true)}${act('unpick',s.removeOne,'minor noprint','close',`data-id="${v.id}"`)}</article>`).join('')}</div><small>${s.period} ${data.u.official} ${data.u.reviewed} ${nowChecked}</small>
 <div class="actions noprint">${jump('contact',data.u.ask,'primary','right')}${act('print',data.u.print,'secondary','print','data-file="mycompare"')}${act('scroll',s.filter,'text-link','up','data-id="finder"')}</div></section>`:''
}
function universityPage(){
 const s=schoolCopy(),u=data.u;
 return intro('University finder',s.title,s.lead,'campus')+section(`${note(s.period)}
 <div class="finder" id="finder">
 <form id="unifilter"><label class="search">${icon('search',21)}<input id="uni-query" type="search" value="${esc(state.query)}" autocomplete="off" maxlength="90" placeholder="${s.text}" aria-label="${s.text}"></label>
 ${['track','field','mode'].map(k=>`<label>${s[k]}<select name="${k}">${Object.entries(data.categories[k]).map(([a,name])=>`<option value="${a}" ${state.filters[k]===a?'selected':''}>${name}</option>`).join('')}</select></label>`).join('')}${act('filters',u.reset,'minor','')}</form>
 <span class="sr-only" role="status" aria-atomic="true" id="match-status"></span><div id="unimatches">${programCards()}</div></div><div id="compare-shell">${comparison()}</div>
 <div id="selection-bar" ${state.picks.length?'':'hidden'}>${act('compare',s.peek+'　'+state.picks.length+' / 3','primary','down')}</div>
 ${note(u.official)}${citations(['pre','list'])}`,'thin-start uni-find')
}
const familyWords=()=>({
 annual:t("赴日第一年预算|留学1年目の予算|First-year budget|Bajet tahun pertama"),
 lead:t("先听听孩子为什么喜欢这个专业，再拿着校方的缴费表，看看第一年要准备多少钱。|まず本人がその専攻にひかれた理由を聞いてみましょう。次は大学の納付金一覧を見ながら、初年度の費用を一緒に考えます。|Ask what draws your child to this subject. Then sit down with the university’s fee schedule to plan for the first year.|Tanya anak tentang sebab memilih bidang itu. Kemudian semak jadual yuran universiti bersama untuk merancang tahun pertama."),
 items:[t("首年学校费用（日元）|初年度の学費（円）|First-year academic fees (JPY)|Yuran tahun pertama (JPY)"),t("每月生活费，含房租（日元）|家賃を含む月の生活費（円）|Monthly living costs incl. rent (JPY)|Kos bulanan termasuk sewa (JPY)"),t("其他一次性支出（日元）|その他の一時費用（円）|Other one-off costs (JPY)|Kos sekali bayar lain (JPY)"),t("可选 · 每 100 日元折合多少 RM|任意・100円あたりのRM|Optional · RM per 100 JPY|Pilihan · RM bagi 100 JPY")],
 avg:t("官方平均值仅供参考|公表された平均額の目安|Published averages for context|Purata rasmi sebagai rujukan"),
 desc:t("请填入目标学校和家庭的实际估算。以下不含私塾费用。汇率由你填写，页面不获取实时牌价。|志望校の費用とご家庭での見積もりを入力してください。塾の費用は含みません。為替レートは自動取得しません。|Enter your family’s own estimates. Tuition at Nozoshima is excluded. Enter an exchange rate yourself if you wish to convert to RM.|Masukkan anggaran keluarga sendiri. Yuran Nozoshima tidak termasuk. Masukkan sendiri kadar pertukaran jika mahu mengira dalam RM."),
 empty:t("请填前三项金额，没有的项目填 0。|最初の3項目を入力。該当しない費用は0にしてください。|Fill in the first three fields. Use 0 where a cost does not apply.|Isi tiga ruangan pertama. Masukkan 0 untuk kos yang tidak berkenaan."),
 invalid:t("前三项请填 0 至 99999999 的整数，汇率如填写须为正数，最多四位小数。|費用は0〜99999999の整数、レートは正の数で小数点以下4桁までです。|Costs must be whole numbers from 0 to 99999999. Rates must be positive with up to four decimal places.|Masukkan kos antara 0 hingga 99999999 dalam nombor bulat. Kadar mesti positif dengan sehingga empat tempat perpuluhan."),
 formula:t("首年学校费用 ＋ 月生活费 × 12 ＋ 一次性支出|学費 ＋ 月の生活費 × 12 ＋ 一時費用|Academic fees + 12 months’ living costs + one-off costs|Yuran + kos sara hidup 12 bulan + kos sekali bayar"),
 total:t("第一年估算|初年度の概算|Estimated first year|Anggaran tahun pertama"),
 caption:t("可把机票、考试费、押金与购置家具等算在一次性支出里。若首年费用已含入学金，请勿重复计算。|航空券、受験料、敷金、家具などは一時費用に。入学金が学費に含まれる場合は二重に計上しないでください。|One-off costs can include flights, exam fees, deposits and furniture. If admission is in the academic total, count it only once.|Kos sekali bayar boleh merangkumi penerbangan, ujian, deposit dan perabot. Elakkan mengira yuran kemasukan dua kali."),
 amounts:[t("国立大学|国立大学|National university|Universiti kebangsaan"),t("公立大学|公立大学|Local public university|Universiti awam tempatan"),t("私立大学（不含医、齿、药）|私立大学（医歯薬を除く）|Private, excluding medicine, dentistry and pharmacy|Swasta, kecuali perubatan, pergigian dan farmasi"),t("每月生活费|月々の生活費|Monthly living costs|Kos sara hidup bulanan")],
 details:t("前三项为日本本科首年入学金和学费的大致平均值。生活费来自 JASSO 2023 年度私费留学生调查的全国月均数，不含学习研究费用。城市和专业会影响实际开支。|上の3つは学部の初年度入学金・授業料の平均額の目安です。生活費はJASSO令和5年度私費外国人留学生生活実態調査の全国月額平均で、学習研究費を除きます。地域・専攻で変わります。|The first three figures are approximate average first-year admission and tuition fees for undergraduate study. Monthly living costs are a national average excluding study and research, from JASSO’s 2023 survey of privately financed international students. Costs vary by city and subject.|Tiga angka pertama ialah purata anggaran yuran masuk dan pengajian tahun pertama ijazah. Kos sara hidup bulanan ialah purata negara, tidak termasuk kos pembelajaran dan penyelidikan, daripada tinjauan JASSO 2023 bagi pelajar antarabangsa biaya sendiri. Kos berbeza mengikut bandar dan bidang.")
});
function calcBudget(){
 const w=familyWords(),p=state.budget.map(x=>x.normalize('NFKC').trim()),n=p.map(x=>Number(x)),complete=p.slice(0,3).every(x=>x!=='');
 const invalid=p.slice(0,3).some(x=>x!==''&&!/^\d{1,8}$/.test(x))||(p[3]!==''&&(!/^\d{1,6}([.]\d{1,4})?$/.test(p[3])||!(n[3]>0)));
 const total=n[0]+12*n[1]+n[2];
 return `<span>${w.total}</span>${invalid||!complete?`<p class="${invalid?'err':''}">${invalid?w.invalid:w.empty}</p>`:`<strong>¥ ${sumStr(total)}</strong>${p[3]?`<b>≈ RM ${(total*n[3]/100).toLocaleString('en-MY',{minimumFractionDigits:2,maximumFractionDigits:2})}</b>`:''}<small>¥ ${sumStr(n[0])} + ¥ ${sumStr(n[1])} × 12 + ¥ ${sumStr(n[2])}</small>`}`
}
function familyPage(){
 const w=familyWords(),u=data.u;
 return intro('For families',u.family,w.lead,'kl')+
 section(`<div class="two guide-fees"><div class="section-copy">${stamp('Costs in Japan')}<h2>${w.avg}</h2><p>${w.details}</p>${citations(['fee','rent','scholarships'])}</div>
 <dl class="fee-rows">${w.amounts.map((s,i)=>`<div><dt>${s}</dt><dd>≈ ¥ ${sumStr([820000,910000,1300000,105000][i])}</dd></div>`).join('')}</dl></div>`,'thin-start')+
 section(`<div class="form-side" id="mybudget"><div class="section-copy"><div class="print-head">望屿承学 Nozoshima</div>${stamp('Budget calculator')}<h2>${w.annual}</h2><p>${w.desc}</p><p>${w.caption}</p></div><div class="form-body">
 <div class="money-fields">${w.items.map((x,i)=>`<label>${x}<input data-money="${i}" autocomplete="off" type="text" inputmode="${i===3?'decimal':'numeric'}" maxlength="12" placeholder="${i===3?'RM':'JPY'}" value="${esc(state.budget[i])}"></label>`).join('')}</div><small>${w.formula}</small>
 <div class="money-result" id="budget-total" aria-live="polite">${calcBudget()}</div><div class="actions noprint">${act('print',u.print,'secondary','print','data-file="mybudget"')}${act('budget-reset',u.reset,'minor','')}</div>
 </div></div>`,'form-shade','budget')+section(head('Planning together',indexLabels()[2])+questions(data.faqs.filter(x=>x[0]===2))+rowLink('story/cost',data.articles[5].head,u.guide),'family-qs')
}
const contactText=()=>({
 caller:t("我是|ご相談者|I am|Saya ialah"), roles:[t("学生|生徒本人|Student|Pelajar"),t("家长|保護者|Parent or guardian|Ibu bapa atau penjaga"),t("学校老师|学校の先生|School teacher|Guru sekolah")],
 want:t("想了解的内容|相談したいこと|Topic|Topik"),
 topic:[t("学历资格和选校|出願資格と志望校選び|Qualifications and programmes|Kelayakan dan pilihan program"),t("英语授课本科|英語学位課程|English degrees|Ijazah dalam bahasa Inggeris"),t("日语与 EJU|日本語とEJU|Japanese and EJU|Bahasa Jepun dan EJU"),t("在马来西亚考试|マレーシアでの受験|Taking tests in Malaysia|Ujian di Malaysia"),t("申请材料和面试|出願書類・面接|Documents and interviews|Dokumen dan temu duga"),t("上课时间和费用|授業時間と受講料|Class times and fees|Waktu kelas dan yuran")],
 prompts:[
 t("应该先核对哪些入学条件，怎样缩小志愿校范围？|最初に確認する出願条件と、志望校の絞り方を教えてください。|Which entry requirements should we check first, and how can we narrow the shortlist?|Syarat manakah yang patut kami semak dahulu dan bagaimana kami boleh menyenarai pendek universiti?"),
 t("希望用英语读本科。需要哪些学术成绩和英语证明？|英語で学べる学部にはどのような学業成績や英語資格が必要でしょうか。|What academic and English results should we prepare for an English-taught degree?|Apakah keputusan akademik dan bahasa Inggeris yang diperlukan untuk program ijazah dalam bahasa Inggeris?"),
 t("怎样安排日语学习和 EJU 科目，先从哪里开始？|日本語とEJU各科目の勉強は何から始めるとよいでしょうか。|How should we organise Japanese and EJU preparation? Where should we start?|Bagaimanakah cara merancang persediaan bahasa Jepun dan EJU? Apakah langkah pertama?"),
 t("哪些考试可以在马来西亚参加？哪些环节需要在日本完成？|マレーシアで受けられる試験と、日本に行く必要がある選考を確認したいです。|Which assessments can be completed in Malaysia, and which would require travel to Japan?|Penilaian manakah boleh dibuat di Malaysia dan yang mana memerlukan perjalanan ke Jepun?"),
 t("申请材料该按什么顺序准备，怎样安排面试练习？|出願書類をそろえる順序と面接練習の進め方を教えていただけますか。|What documents should we prepare first and how should we practise for interviews?|Dokumen apakah yang perlu disediakan dahulu dan bagaimana kami boleh berlatih untuk temu duga?"),
 t("请问哪天开班？按马来西亚时间是几点上课？含教材在内的总费用是多少？|開講日、マレーシア時間の授業時刻、教材を含めた費用を教えてください。|Could you share the start date, schedule in Malaysian time and costs including materials?|Bolehkah pihak tuan berkongsi tarikh mula, jadual waktu Malaysia dan kos termasuk bahan?")],
 intro:[
 t("老师好，我想了解赴日本读本科的准备。|はじめまして。日本の大学への進学を考えています。|Hello, I’m considering an undergraduate degree in Japan.|Salam sejahtera. Saya sedang mempertimbangkan ijazah sarjana muda di Jepun."),
 t("老师好，我想为孩子了解去日本读本科的安排。|はじめまして。保護者として、子どもの日本留学について伺いたいです。|Hello, I’d like to learn about university options in Japan for my child.|Salam sejahtera. Saya ingin mengetahui pilihan pengajian di Jepun untuk anak saya."),
 t("老师好，我想了解怎样向学生介绍赴日升学的选择。|学校での進路指導のため、日本の大学への進学について伺いたいです。|Hello, I’m a teacher looking into university options in Japan for my students.|Salam sejahtera. Saya seorang guru yang ingin mendapatkan maklumat tentang pengajian di Jepun untuk pelajar saya.")],
 footer:t("谢谢老师！|よろしくお願いいたします。|Thank you for your guidance.|Terima kasih atas panduan anda."),
 detail:t("补充问题（选填）|補足の質問（任意）|Additional question (optional)|Soalan tambahan (pilihan)"),
 warning:t("请勿填写姓名、联系方式或证件号码。切换语言时，自己填写的文字会原样保留。|氏名、連絡先、身分証番号は入力しないでください。ご自身の入力文は言語を変えても原文のまま残ります。|Leave out names, contact details and ID numbers. Your own notes stay as written when switching language.|Jangan masukkan nama, maklumat hubungan atau nombor pengenalan. Catatan anda kekal dalam bahasa asal apabila bahasa ditukar."),
 draft:t("咨询草稿|相談文の下書き|Enquiry draft|Draf pertanyaan"), clear:t("清空本页和准备单|相談文と準備リストを消去|Clear draft and plan|Padam draf dan senarai"),
 confirm:t("清空草稿、学历选项和项目比较？已另存的文件不会改动。|下書き、学歴の選択、比較リストを消去しますか。保存済みのファイルは残ります。|Clear the draft, qualifications and comparison? Saved files are unaffected.|Padam draf, kelayakan dan perbandingan? Fail yang disimpan tidak akan terjejas."),
});
function makeMessage(){
 const c=contactText(),p=data.paths;
 const chosen=p.profiles.filter(x=>state.profile.includes(x.id));
 const course=data.courses.find(x=>x.id===state.focus);
 const rows=[c.intro[state.role],chosen.length?p.profile+'　'+chosen.map(x=>x.label).join(' / '):'',state.prepared?p.tracks.find(x=>x.id===state.track).label+' · '+p.locations[state.loc]:'',course?data.u.courses+'　'+course.name:'',...picks().map(x=>'• '+x.uni+' / '+x.title),c.prompts[state.topic],state.notes.trim(),c.footer];
 return rows.filter(Boolean).join('\n')
}
function contactPage(){
 const c=contactText(),u=data.u;
 return intro('Enquiries',u.contact,u.noSend)+
 section(`<div class="draft-layout"><div class="form-body">
 ${field(c.caller,entries(c.roles),'role',state.role)}${profiles('contact-bg')}
 <label class="line-label">${c.want}<select name="topic">${c.topic.map((v,k)=>`<option value="${k}" ${k===state.topic?'selected':''}>${v}</option>`).join('')}</select></label>
 <label class="line-label">${data.u.courses}<select name="focus"><option value="">${t("暂不指定|未定|No preference|Belum pasti")}</option>${data.courses.map(v=>`<option value="${v.id}" ${v.id===state.focus?'selected':''}>${v.name}</option>`).join('')}</select></label>
 <label class="line-label">${c.detail}<textarea id="note" maxlength="300" rows="4" autocomplete="off" aria-describedby="note-warn">${esc(state.notes)}</textarea></label>
 <small id="note-warn">${c.warning}</small><div class="actions">${act('scroll',c.draft,'primary draft-jump','down','data-id="mydraft"')}${act('clear',c.clear,'minor','')}</div>
 </div>
 <section class="draft-box" id="mydraft" tabindex="-1"><div class="print-head">望屿承学　Nozoshima</div>
 ${stamp('Nozoshima')}<h2>${c.draft}</h2><p class="transcript" id="draft-body">${esc(makeMessage())}</p>
 <small>${u.noSend}</small><div class="actions noprint">${act('copy',u.copy,'primary','copy')}${act('export',u.save,'secondary','save','data-file="mydraft"')}${act('print',u.print,'minor','print','data-file="mydraft"')}</div>
 <div class="form-foot noprint"><small>${u.quiet}</small>${jump('schools',schoolCopy().basket+' ('+state.picks.length+')','text-link','right')}</div>
 </section></div>`,'draft-area thin-start')
}
const routes={home,about:aboutPage,courses:coursesPage,course:coursePage,letter:letterPage,story:storyPage,route:routePage,family:familyPage,faq:faqPage,contact:contactPage,guide:guidePage,schools:universityPage,source:sourcePage};
function readRoute(hash){
 const parts=hash.replace(/^#/,'').split('/');
 const l=langs.includes(parts[0])?parts.shift():'ja';
 if(l!==lang||!data){lang=l;data=initData()}
 const name=Object.prototype.hasOwnProperty.call(routes,parts[0])?parts[0]:'home',sub=parts[1]||'';
 if(name==='course'&&!data.courses.some(c=>c.id===sub))return ['courses',''];
 if(name==='story'&&!data.articles.some(c=>c.id===sub))return ['guide',''];
 return [name,(['course','story'].includes(name)||name==='courses'&&courseFlags.includes(sub)||name==='route'&&data.paths.profiles.some(p=>p.id===sub))?sub:''];
}
function layout(){
 return header()+'<main id="main" tabindex="-1">'+routes[page]()+(['contact','source'].includes(page)?'':cta())+'</main>'+footer()
}
function start(){
 const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)], by=k=>document.getElementById(k);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const move=(el,animate=true,focus=true)=>{
  if(!el)return;
  if(focus){if(!el.matches('input,button,a,textarea,select,[tabindex]'))el.tabIndex=-1;el.focus({preventScroll:true})}
  el.scrollIntoView({block:'start',behavior:animate&&!motion.matches?'smooth':'instant'});
 };
 const quietFocus=el=>el?.focus({preventScroll:true});
 let toastId,matchTimer,compareObserver,keyboard=false;
 document.addEventListener('pointerdown',()=>keyboard=false,true);
 document.addEventListener('keydown',()=>keyboard=true,true);
 function matchNotice(){
  clearTimeout(matchTimer);matchTimer=setTimeout(()=>{const e=by('match-status');if(e){const v=screenPrograms().length;e.textContent=v?schoolCopy().count+' '+v+' / 12':schoolCopy().none}},350)
 }
 function say(str){
  clearTimeout(toastId);const el=by('toast');el.textContent=str;
  toastId=setTimeout(()=>el.textContent='',4200)
 }
 function closeNav(keep='',focus=false){
  for(const [id,op] of [['languages','languages'],['mobnav','menu']]){
   if(op===keep||!by(id)||by(id).hidden)continue;
   by(id).hidden=true;const toggle=$(`[data-op="${op}"]`);toggle.setAttribute('aria-expanded','false');
   if(focus)quietFocus(toggle)
  }
 }
 function toggle(op,button){
  const dropdown=by(button.getAttribute('aria-controls'));closeNav(op);
  button.setAttribute('aria-expanded',String(dropdown.hidden));dropdown.hidden=!dropdown.hidden;
  if(!dropdown.hidden&&op==='menu')quietFocus($('a',dropdown))
 }
 function selection(){
  compareObserver?.disconnect();
  const bar=by('selection-bar'),v=by('mycompare');if(!bar)return;
  bar.hidden=!v;
  if(!v)return;
  $('button span',bar).textContent=schoolCopy().peek+'　'+state.picks.length+' / 3';
  if('IntersectionObserver'in window){
   compareObserver=new IntersectionObserver(e=>{bar.hidden=e[0].isIntersecting||!state.picks.length},{rootMargin:'-65px 0px 0px'});
   compareObserver.observe(v)
  }
 }
 function render(init=false,force=false){
  clearPrint();
  const oldLang=lang,oldPage=page,oldItem=item;
  [page,item]=readRoute(location.hash);
  const translating=oldLang!==lang&&page===oldPage&&item===oldItem&&!init;
  const tabs=!init&&!translating&&oldPage==='courses'&&page==='courses'&&oldItem!==item;
  const opened=translating?$$('details[open]').map(e=>e.dataset.question):[];
  const spots='main .module, main .text-part, main .qgroup, main .practice, main details, .p-cards article, .result-box, .letter-text p, .letter-write, .track-pair, main .story-deck a, .catalog a, .form-body fieldset, .draft-box, .choices, main .dates, main .refs';
  let index=-1,offset=0;
  if(translating&&scrollY>125){
   let high=Infinity; $$(spots).forEach((el,i)=>{const a=el.getBoundingClientRect(),diff=Math.abs(a.top-95);if(a.bottom>80&&diff<high){index=i;offset=a.top;high=diff}})
  }
  const preset=page==='route'&&item&&!translating&&(init||force||oldPage!==page||oldItem!==item);
  if(preset){
   if(!state.profile.includes(item)){state.profile.push(item);state.prepared=false}
   item='';history.replaceState(null,'',href('route'))
  }
  compareObserver?.disconnect();
  document.documentElement.lang=htmlLang[lang];document.body.dataset.skin=skin;document.body.dataset.page=page;
  document.title=pageTitles()[page]+' | 望屿承学 Nozoshima';
  document.querySelector('meta[name="description"]').content=data.u.tag;
  by('toast').textContent='';
  by('root').innerHTML=layout();
  if(page==='schools')selection();
  opened.forEach(v=>{const q=$(`details[data-question="${v}"]`);if(q)q.open=true});
  if(!init&&!translating)quietFocus(by('main'));
  const ref=index>=0?$$(spots)[index]:null;
  if(translating){
   scrollTo(0,ref?Math.max(0,ref.getBoundingClientRect().top+scrollY-offset):0);
   if(ref&&!ref.matches('a,button,input,select,textarea,[tabindex]'))ref.tabIndex=-1;
   if(ref||keyboard)quietFocus(ref||$('.lang-btn'))
  }
  else if(preset)move(by('planner'),false);
  else if(tabs)move($('.filters'),false);
  else scrollTo(0,0)
 }
 const changeSlide=dir=>{
  if(page!=='home'||skin!=='a')return;
  const i=state.slide=(state.slide+dir+3)%3;
  by('cover-content').innerHTML=slideBody(i);by('current-number').textContent=pad(i+1);
  $('.progress i').style.setProperty('--n',i)
 };
 function pick(id){
  const i=state.picks.indexOf(id),view=!!by('mycompare')&&by('mycompare').matches(':focus-within');
  if(i>=0)state.picks.splice(i,1);
  else if(state.picks.length<3)state.picks.push(id);
  else {say(schoolCopy().limit);return}
  const focusNode=$(`[data-op="pick"][data-id="${id}"]`),y=focusNode?.getBoundingClientRect().top;
  by('unimatches').innerHTML=programCards();by('compare-shell').innerHTML=comparison();selection();
  if(view)move(by('mycompare')||by('finder'),false);
  else{
   const el=$(`[data-op="pick"][data-id="${id}"]`);quietFocus(el);
   if(el&&y!=null)scrollBy(0,el.getBoundingClientRect().top-y)
  }
 }
 function draft(){if(by('draft-body'))by('draft-body').textContent=makeMessage()}
 function clearPrint(){document.body.classList.remove('printing');by('print-only').replaceChildren()}
 window.addEventListener('afterprint',clearPrint);
 matchMedia('print').addEventListener('change',e=>{if(!e.matches)clearPrint()});
 function print(id){
  const src=by(id),area=by('print-only');
  area.replaceChildren();
  const clone=src.cloneNode(true);
  clone.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));clone.removeAttribute('id');
  clone.querySelectorAll('.noprint').forEach(n=>n.remove());
  clone.querySelectorAll('input').forEach(n=>{const b=document.createElement('b');b.textContent=n.value||'—';n.replaceWith(b)});
  area.append(clone);
  document.body.classList.add('printing');
  try{window.print()}catch(err){clearPrint();throw err}
 }
 function download(id){
  const src=by(id),out=id==='mydraft'?makeMessage():[data.paths.result,'望屿承学 Nozoshima',...$$('.planned',src).map(a=>$('h3',a).innerText+' \n'+$('p',a).innerText),data.paths.prompts,...$$('li',src).map(li=>'• '+li.innerText),$('small',src).innerText,data.u.reviewed+' '+nowChecked,...['degree','local','kpm'].map(k=>data.refs[k].join('  '))].join('\n\n');
  const file=new Blob(['\uFEFF'+out.replace(/\r?\n/g,'\r\n')],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='Nozoshima-'+(id==='mydraft'?'enquiry':'plan')+'-'+lang+'.txt';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000);say(data.u.saved)
 }
 async function copy(){
  const p=by('draft-body');
  try{await navigator.clipboard.writeText(makeMessage());say(data.u.copied)}
  catch{
   if(!p.isConnected)return;
   const r=document.createRange();r.selectNodeContents(p);
   const v=window.getSelection();v.removeAllRanges();v.addRange(r);
   let ok=false;try{ok=document.execCommand('copy')}catch{}
   if(ok)v.removeAllRanges();say(ok?data.u.copied:data.u.manual)
  }
 }
 document.addEventListener('click',e=>{
  if(document.body.classList.contains('printing'))clearPrint();
  const b=e.target.closest('[data-op],a[href]');
  if(!b){if(!e.target.closest('.lang,.small-nav'))closeNav();return}
  const {op,id,course,shortlist,file}=b.dataset;
  if(op==='languages'||op==='menu'){toggle(op,b);return}
  closeNav();
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
  if(!op){
   if(course){
    state.focus=course;
    state.topic=course==='english'?1:['interview','apply'].includes(course)?4:2
   }
   if(shortlist){state.filters={...initial().filters,track:state.track==='both'?'all':state.track};state.query=''}
   if(b.getAttribute('href')===location.hash){e.preventDefault();if(!b.dataset.lang)render(false,true)}
   return
  }
  e.preventDefault();
  switch(op){
   case 'skip':move(by('main'));break;
   case 'prev':case 'next':changeSlide(op==='prev'?-1:1);break;
   case 'top':scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});quietFocus($('.brand'));break;
   case 'scroll':move(by(id));break;
   case 'answer': {
    const n=by('activity'),lesson=n.dataset.lesson||item;
    state.answers[lesson]=Number(b.dataset.i);n.innerHTML=activity(data.courses.find(c=>c.id===lesson));
    quietFocus($('[aria-pressed="true"]',n));break
   }
   case 'plan-reset':
    Object.assign(state,{profile:[],track:'both',loc:0,prepared:false});
    if(item){item='';history.replaceState(null,'',href('route'))}
    render(false);move(by('planner'),false);break;
   case 'filters':
    state.filters=initial().filters;state.query='';by('uni-query').value='';
    $$('#unifilter select').forEach(e=>e.value='all');
    by('unimatches').innerHTML=programCards();matchNotice();move(by('finder'),false);quietFocus(by('uni-query'));break;
   case 'pick':case 'unpick':pick(id);break;
   case 'compare':by('toast').textContent='';move(by('mycompare'));break;
   case 'print':print(file);break;
   case 'export':download(file);break;
   case 'copy':copy();break;
   case 'clear':
    if(confirm(contactText().confirm)){const {profile,track,loc,prepared,role,topic,focus,notes,picks}=initial();Object.assign(state,{profile,track,loc,prepared,role,topic,focus,notes,picks});render(false);move($('.draft-layout'),false)}break;
   case 'budget-reset':
    state.budget=initial().budget;$$('[data-money]').forEach(el=>el.value='');by('budget-total').innerHTML=calcBudget();move(by('mybudget'),false);quietFocus($('[data-money]'));break;
  }
 });
 document.addEventListener('change',e=>{
  const el=e.target,{name,value}=el;
  if(el.form?.id==='unifilter'&&el.matches('select')){state.filters[name]=value;by('unimatches').innerHTML=programCards();matchNotice();return}
  if(['profile','contact-bg'].includes(name)){
   state.profile=$$(`input[name="${name}"]:checked`).map(a=>a.value);
   if(!state.profile.length)state.prepared=false;
   if(by('profile-warning')&&state.profile.length)by('profile-warning').textContent=''
  }else if(['loc','role','topic'].includes(name))state[name]=Number(value);
  else if(['focus','track'].includes(name))state[name]=value;
  if(el.form?.id==='plan-form')by('plan-result').innerHTML=state.prepared?planResult():'';
  draft()
 });
 document.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='note'){state.notes=el.value;draft()}
  if(el.id==='uni-query'){state.query=el.value;by('unimatches').innerHTML=programCards();matchNotice()}
  if(el.hasAttribute('data-money')){state.budget[Number(el.dataset.money)]=el.value;by('budget-total').innerHTML=calcBudget()}
 });
 document.addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.id==='plan-form'){
   if(!state.profile.length){by('profile-warning').textContent=data.paths.empty;move($('input[name="profile"]'));return}
   state.prepared=true;by('plan-result').innerHTML=planResult();move(by('mylist'))
  }else if(e.target.id==='unifilter')move(by('unimatches'))
 });
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')closeNav('',true);
  if(e.target.closest('.pager')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();changeSlide(e.key==='ArrowRight'?1:-1)}
 });
 document.addEventListener('focusin',e=>{if(!e.target.closest('.lang,.small-nav,.burger'))closeNav()});
 let touch;
 document.addEventListener('touchstart',e=>{touch=e.touches.length===1&&e.target.closest('.cover-img')?e.touches[0]:null},{passive:true});
 document.addEventListener('touchend',e=>{if(!touch)return;const a=e.changedTouches[0],dx=a.clientX-touch.clientX;
  if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(a.clientY-touch.clientY))changeSlide(dx<0?1:-1);touch=null
 },{passive:true});
 window.addEventListener('resize',()=>{if(by('mobnav')&&!by('mobnav').hidden&&getComputedStyle($('.burger')).display==='none')closeNav()});
 history.scrollRestoration='manual';window.addEventListener('hashchange',()=>render());
 render(true)
}
skin='a';
start();
})();
