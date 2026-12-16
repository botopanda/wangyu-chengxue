(()=>{'use strict';

const logoArt="<svg aria-hidden=\"true\" focusable=\"false\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 76 64\" fill=\"none\">\n<circle cx=\"47.65\" cy=\"14.1\" r=\"9\" fill=\"#d4794b\"/>\n<g fill=\"#234e48\">\n<path d=\"M6.2 34.5C10.4 33.3 14.7 30.2 18.1 26c2.8-3.4 4.6-3.7 7.2-1.1l4.8 4.8c2.1 2.1 3.2 1.6 6.3-.7l5.8-4.3C48 21 49 26.3 54 27.1c5.4 1 6 3.3 14.9 7C60.7 34.2 48 35.3 38 42 29.8 36.5 15.4 34.5 6.2 34.5Z\"/>\n<path d=\"M6.1 38.6q19.3.6 31.8 8.6Q51 39.1 70 38.4l-1.2 6.4Q50 45.5 38 53q-12-7.5-30.6-8.2Z\"/>\n<path d=\"M2.9 48.1C15.7 48 27.3 51.8 38 57c13.9-6.6 23.6-8.5 35.3-9.1L71 52c-11.9 1-23.4 3.3-33 8.5-9.3-5.3-22.5-8-32.6-8.3Z\"/>\n<path d=\"M19.5 26.9 21 14.6l5.3-.1 1.4 13.4-8.2-1Z\"/>\n<path d=\"m19.1 11.2 4.4-4.4 4.8 4.4zm1.6.8h1.5v2.9h-1.5zm4.4 0h1.5v2.9h-1.5z\"/>\n<path d=\"M31.4 16.1q3-1.2 4.9.3 1.3-2 3.9-1.7-2.3.9-3.6 3.4-2.5-1.6-5.2-2Z\"/>\n</g><path d=\"M23.9 17.5v3.1\" stroke=\"#faf8f1\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n</svg>\n";function imageURL(name){return "assets/"+name+".webp"}
// 只在联系方式获确认后填写。WhatsApp 使用含国家码的数字。两个值留空时不提供任何发送入口。
const settings = {
  version: '2.1',
  email: '',
  whatsapp: '',
  // 日语、简体中文、英语、马来语。
  languages: {ja: '日本語', zh: '简体中文', en: 'English', ms: 'Bahasa Melayu'},
  date: '2026-12-15'
};
const sources = {
  rules: ['Study in Japan', 'https://www.studyinjapan.go.jp/en/faq/before/'],
  local: ['Study in Japan Malaysia', 'https://www.studyinjapan.org.my/study-in-japan/student-guide-faqs/'],
  degree: ['Study in Japan', 'https://www.studyinjapan.go.jp/en/planning/learn-about-schools/universities/'],
  eju: ['JASSO · EJU 2027', 'https://www.jasso.go.jp/en/ryugaku/eju/about/eju_guide/2027.html'],
  before: ['JASSO', 'https://www.jasso.go.jp/en/ryugaku/eju/about/prearrival_admission.html'],
  beforelist: ['JASSO', 'https://www.jasso.go.jp/en/ryugaku/eju/examinee/prearrival/uni_national.html'],
  wasedaEn: ['Waseda University', 'https://www.waseda.jp/inst/admission/en/undergraduate/english/'],
  wasedaHub: ['Waseda University', 'https://www.waseda.jp/inst/admission/undergraduate/system/international/'],
  waseda: ['Waseda University', 'https://www.waseda.jp/inst/admission/assets/uploads/2026/02/01_2027_gaikokugakusei_nyushiyoukou.pdf#page=5'],
  wasedaComm: ['Waseda · Commerce (2026+)', 'https://www.waseda.jp/fcom/soc/assets/uploads/2024/12/4c24200d7ca0be247227e6cce259dfd1.pdf'],
  ritsu: ['Ritsumeikan University', 'https://admission.ritsumei.ac.jp/admission/international/schedule.html'],
  apuHub: ['APU', 'https://apu-admissions.jp/en/downloads/'],
  apu: ['APU · 2027', 'https://s3-ap-northeast-1.amazonaws.com/apumate-doc/international/ApplicationHandbook_UG_ENG_27_5_revised_linked%20%281%29.pdf#page=4']
};

// The root is Japanese. Use the same mapping for static pages and client-side changes.
const languagePages=Object.freeze({ja:"./",zh:"zh.html",en:"en.html",ms:"ms.html"});
const japaneseSources={
  "rules": [
    "日本留学情報サイト",
    "https://www.studyinjapan.go.jp/ja/faq/before/"
  ],
  "degree": [
    "日本留学情報サイト",
    "https://www.studyinjapan.go.jp/ja/planning/learn-about-schools/universities/"
  ],
  "eju": [
    "JASSO　日本留学試験 2027",
    "https://www.jasso.go.jp/ryugaku/eju/about/eju_guide/2027.html"
  ],
  "before": [
    "JASSO",
    "https://www.jasso.go.jp/ryugaku/eju/about/prearrival_admission.html"
  ],
  "beforelist": [
    "JASSO",
    "https://www.jasso.go.jp/ryugaku/eju/examinee/prearrival/uni_national.html"
  ]
};
const sourceTitlesJA={
  "local": "マレーシアの主な資格（英語）",
  "wasedaHub": "早稲田大学　外国学生向け入試情報",
  "eju": "JASSO　日本留学試験 2027",
  "wasedaEn": "早稲田大学　英語学位プログラム（英語）",
  "waseda": "早稲田大学　2027年度入試要項（PDF）",
  "wasedaComm": "早稲田大学　商学部（PDF）",
  "ritsu": "立命館大学　2027年度入試",
  "apu": "APU　2027年度入試要項（英語・PDF）",
  "apuHub": "APU　入学試験要項（英語）"
};

/* Public copy in Chinese, English, Bahasa Melayu and Japanese, in the same order throughout. */
function language(lang) {
  const t=(zh,en,ms,ja)=>lang==='ja'?ja:lang==='zh'?zh:lang==='ms'?ms:en;
  const title=t('望屿承学 Nozoshima｜马来西亚赴日升学私塾','Nozoshima (望屿承学) | Study in Japan from Malaysia','Nozoshima (望屿承学) | Dari Malaysia ke universiti di Jepun',"望屿承学 Nozoshima｜マレーシアから日本の大学を目指すオンライン進学塾");
  return {t,title,lang,
    desc:t('望屿承学为马来西亚学生提供日本本科升学辅导。了解英语授课项目申请、日语与 EJU 线上直播课、选校和面试准备。','Online classes and application guidance for students in Malaysia planning an undergraduate degree in Japan. Explore English-taught programmes, Japanese and EJU preparation.','Kelas dalam talian dan bimbingan permohonan untuk pelajar di Malaysia yang ingin melanjutkan pengajian ijazah sarjana muda di Jepun.',"マレーシアから日本の大学への進学を目指す方へ。望屿承学では、英語で学べる学位プログラムの出願準備、日本語・日本留学試験（EJU）の対策、志望校選びから面接練習まで、オンラインでサポートします。"),
    menu:t('菜单','Menu','Menu',"メニュー"), close:t('关闭','Close','Tutup',"閉じる"),
    language:t('选择语言','Language','Bahasa',"言語を選ぶ"),
    home:t('回到首页','Home','Utama',"ホームに戻る"), top:t('回到顶部','Back to top','Kembali ke atas',"ページ上部へ"),
    skip:t('跳到正文','Skip to content','Langkau ke kandungan',"本文へ移動"),
    nav:[['about',t('关于私塾','About us','Tentang kami',"当塾について")],['routes',t('升学路线','Pathways','Laluan',"進学ルート")],['courses',t('课程介绍','Courses','Kursus',"講座案内")],['guide',t('报考指南','Admissions','Kemasukan',"受験ガイド")],['faq',t('常见问题','FAQ','Soalan lazim',"よくある質問")]],
    talk:t('升学咨询','Enquire','Pertanyaan',"進学相談"),
    intro:t('马来西亚赴日升学私塾','Japan study prep','Persediaan ke Jepun',"日本進学のオンライン塾"),
    heroName:t('望屿承学画册','Our illustrated introduction','Pengenalan bergambar',"イラストで見る望屿承学"),
    prev:t('上一幅','Previous illustration','Ilustrasi sebelumnya',"前のイラストへ"), next:t('下一幅','Next illustration','Ilustrasi seterusnya',"次のイラストへ"),
    find:t('探索升学路线','Find my pathway','Cari laluan saya',"進学ルートを探す"),
    courseLink:t('了解课程','View courses','Lihat kursus',"講座を見る"),
    slides:[
      {a:t('从马来西亚，','From Malaysia','Dari Malaysia',"マレーシアから、"),b:t('走进日本大学。','to university in Japan.','ke universiti di Jepun.',"日本の大学へ。"),
      blurb:t('想用英语还是日语读大学？\\n用中文上课，一起选校、备考、申请。','Prepare for a degree taught in English or Japanese with live online classes in Mandarin.','Bersedia untuk pengajian dalam bahasa Inggeris atau Jepun melalui kelas dalam talian dalam bahasa Mandarin.',"英語で学ぶ？ それとも日本語で？\\n志望校選びから出願まで中国語でサポート。"),
      action:'plan', secondary:'#courses',
      alt:t('背着书包的学生望向海湾对岸的校园，一列绿色电车驶过海边。','A student looks across the bay towards a campus as a green train passes.','Seorang pelajar memandang ke arah kampus di seberang teluk semasa kereta api hijau melintas.',"海辺を緑の電車が走る中、リュックを背負った生徒が対岸のキャンパスを眺めている。")},
      {a:t('放学回家，','Your classroom,','Belajar dari rumah,',"放課後は、"),b:t('就能跟老师上课。','right here at home.','bersama guru anda.',"自宅が教室に。"),
      blurb:t('在槟城的书桌前，跟老师学日语。\\n一起练留考题，把错题一道道弄懂。','Study Japanese and work through EJU questions with a teacher, live from your own desk in Malaysia.','Belajar bahasa Jepun dan bincangkan soalan EJU bersama guru secara langsung, dari meja belajar anda di Malaysia.',"ペナンの自宅で、日本語の授業。\\n先生と一緒にEJUの問題を解き直そう。"),
      action:'#courses',secondary:'#about',
      alt:t('槟城街屋的窗边，一名学生坐在电脑前上直播课。','A student joins an online lesson beside an open window in Penang.','Pelajar di Pulau Pinang mengikuti kelas dalam talian di tepi tingkap.',"ペナンのショップハウスの窓辺で、生徒がパソコンでオンライン授業を受けている。")},
      {a:t('想读的专业，','Your chosen course.','Bidang pilihan,',"志望学部の試験、"),b:t('要去哪里考？','Where’s the exam?','di mana ujiannya?',"どこで受ける？"),
      blurb:t('即使同一所大学，面试地点也可能不同。\\n翻开招生简章，看哪些考试能在本地完成。','Even within one university, interview locations can vary. See which steps you can take without leaving Malaysia.','Dalam universiti yang sama pun, lokasi temu duga boleh berbeza. Semak langkah yang boleh dibuat dari Malaysia.',"学部によって面接会場が違うことも。\\nマレーシアで受けられる試験を確認しよう。"),
      action:'#guide',secondary:'plan',
      alt:t('秋日的日本校园里，学生穿过银杏树走向红砖钟楼。','Students walk beneath golden ginkgo trees towards a brick clock tower.','Pelajar berjalan di bawah pokok ginkgo ke menara jam bata merah.',"秋のキャンパス。学生たちがイチョウ並木を抜けて赤れんがの時計台へ向かう。")},
    ],
    shortcuts:[
      [t('英语授课项目','English-taught degrees','Ijazah dalam bahasa Inggeris',"英語で学ぶ学位課程"),t('选校、文书与面试','Programmes, essays and interviews','Pilihan program, esei dan temu duga',"志望校選び・出願書類・面接"),'#course-english'],
      [t('日语与 EJU','Japanese & EJU','Bahasa Jepun & EJU',"日本語と留学試験"),t('日语基础与文理科备考','Language and subject preparation','Bahasa dan persediaan subjek',"基礎日本語・文理別対策"),'#course-japanese'],
      [t('在马来西亚报考','Applying from Malaysia','Mohon dari Malaysia',"マレーシアでの受験"),t('本地考点与线上选拔','Local exams and online selection','Ujian tempatan dan pemilihan dalam talian',"現地受験とオンライン選考"),'#guide']
    ],
    aboutTitle:t('一间跨海的升学私塾','A small school across the sea','Bimbingan merentasi lautan',"海を越えてつながる進学塾"),
    about:[
      t('在日本，学生放学后去补习、准备升学的地方，叫作「塾」。望屿承学把这间课室搬到线上，让马来西亚的同学在家就能跟着老师准备日本本科升学。','In Japan, a juku is a place students go after school to study with a tutor. At Nozoshima (望屿承学), our classroom is online, so you can prepare for a degree in Japan while living in Malaysia.','Di Jepun, juku ialah pusat tuisyen tempat pelajar belajar selepas waktu sekolah. Di Nozoshima (望屿承学), kelas kami dijalankan dalam talian supaya anda boleh bersedia untuk pengajian di Jepun dari Malaysia.',"放課後に先生と机を囲み、行きたい大学のことを話したり、難しい問題を一緒に解いたり。望屿承学は、そんな塾の教室をオンラインで開いています。マレーシアの自宅から、日本の大学への進学を目指せます。"),
      t('第一次和你聊，我们会先问三个问题。你现在读什么课程？想在大学学什么？希望哪些考试能留在马来西亚完成？有了这些答案，再一起翻开大学的招生简章。','We start with three questions. What are you studying now? What would you like to study next? Which exams would you prefer to take in Malaysia? Then we open the university’s admissions guide together.','Kami mulakan dengan tiga soalan. Apakah kelayakan yang anda sedang usahakan? Apakah bidang pilihan anda? Ujian mana yang anda mahu duduki di Malaysia? Kemudian kita semak panduan kemasukan universiti bersama-sama.',"初めての面談では、今どんな課程で勉強しているか、大学で何を学びたいか、どの試験をマレーシアで受けたいかを伺います。それから、一緒に志望校の募集要項を開きましょう。")
    ],
    noteAlt:t('摊开的速写本里，一页是南洋街屋，一页是日本大学。','Sketches of a Malaysian shophouse and a Japanese university on facing pages.','Lakaran rumah kedai di Malaysia dan universiti di Jepun pada dua halaman buku lakaran.',"開いたスケッチブックの片方のページにはマレーシアの街並み、もう片方には日本の大学が描かれている。"),
    profileLink:t('认识 Panda 老师','Meet Panda, our academic director','Kenali Cikgu Panda',"Panda先生の紹介"),
    profileTitle:t('Panda 老师','Panda','Cikgu Panda',"Panda先生"),
    profileRole:t('教务总监','Academic Director','Pengarah Akademik',"教務責任者"),
    profileAlt:t('戴圆眼镜的熊猫老师手持铅笔，桌上放着翻开的笔记本。','Our illustrated panda tutor with round glasses, a pencil and a notebook.','Ilustrasi cikgu panda berkaca mata bulat, dengan pensel dan buku catatan.',"丸眼鏡をかけたパンダの先生が、ノートを広げて鉛筆を持っている。"),
    profile:[
      t('2010 年赴日，从语言学校起步，毕业于早稻田大学理工科。2011 年起在日本私塾从事升学教育，曾分别负责文科、理科和艺术方向的教学工作。','Panda moved to Japan in 2010, started at a language school and graduated in science and engineering from Waseda University. In Japanese preparatory education since 2011, Panda has led teaching in the humanities, sciences and arts.','Cikgu Panda ke Jepun pada 2010, bermula di sekolah bahasa dan kemudian bergraduat dalam bidang sains dan kejuruteraan di Universiti Waseda. Sejak 2011, beliau terlibat dalam pendidikan persediaan di Jepun dan pernah mengetuai pengajaran kemanusiaan, sains dan seni.',"2010年に来日。日本語学校を経て、早稲田大学の理工系学部を卒業しました。2011年から日本の進学塾で受験指導に携わり、文系・理系・芸術系の各分野で指導を担当してきました。"),
      t('在望屿承学，Panda 老师负责课程设计、教师安排和升学规划。带领团队查阅了 151 所日本大学的留学生招生资料，逐项整理授课语言、选拔方式与考试地点。','At Nozoshima, Panda oversees course design, teaching staff and university planning. The team has reviewed international admissions information from 151 Japanese universities, comparing teaching languages, selection methods and exam locations.','Di Nozoshima, Cikgu Panda menyelia reka bentuk kursus, tenaga pengajar dan perancangan pengajian. Pasukan beliau telah meneliti maklumat kemasukan pelajar antarabangsa di 151 universiti Jepun, termasuk bahasa pengantar, kaedah pemilihan dan lokasi ujian.',"望屿承学では、カリキュラムの設計、講師の配置、進学計画の作成を担当しています。日本の大学151校の留学生向け入試資料をチームで調べ、授業で使う言語や選考方法、試験会場を整理しました。"),
    ],
    routesTitle:t('英语还是日语，怎么选？','English or Japanese?','Bahasa Inggeris atau bahasa Jepun?',"英語で学ぶ？ 日本語で学ぶ？"),
    routeIntro:t('先看心仪的专业用什么语言上课，再看这所大学怎么选学生。','Start with the language of your chosen degree. Then check how that programme selects its students.','Semak bahasa pengantar bidang pilihan anda dahulu, kemudian lihat cara program itu memilih pelajar.',"まずは、学びたい分野の授業が何語で行われるかを調べましょう。次に、学部ごとの選考方法を確認します。"),
    routeHead:[t('适合谁','Starting point','Titik permulaan',"対象"),t('准备什么','What to prepare','Persediaan',"出願準備"),t('怎么考','Selection','Pemilihan',"選考方法")],
    paths:[
     {title:t('英语授课路线','Degree taught in English','Pengajian dalam bahasa Inggeris',"英語で学ぶ"),
      sub:t('英语申请','In English','Bahasa Inggeris',"英語学位課程"),
      body:[
       t('希望用英语读本科，想先找到开设目标专业的英语项目。','You want to study in English and find a programme that offers your subject.','Anda mahu mengikuti ijazah dalam bahasa Inggeris dan mencari program yang menawarkan bidang pilihan anda.',"英語で学位を取りたい方。希望する専攻を英語で学べる大学を探している方。"),
       t('先核对学历与科目要求，再按项目准备成绩单、英语成绩、申请文书或推荐信。','Check qualifications and subject requirements first. You may need transcripts, an English test, essays or references.','Semak kelayakan dan prasyarat subjek. Anda mungkin perlu menyediakan transkrip, keputusan ujian bahasa Inggeris, esei atau surat sokongan.',"出願資格と履修科目の条件を確認し、課程に応じて成績証明書、英語試験のスコア、エッセイ、推薦状などを準備します。"),
       t('有的项目审查材料后会安排面试。是否需要标准化考试或到场应试，要按项目确认。','Some programmes interview shortlisted applicants. Check whether you need standardised tests or an in-person assessment.','Sesetengah program menemu duga calon yang disenarai pendek. Semak sama ada ujian piawai atau penilaian bersemuka diperlukan.',"書類選考の後に面接を行う課程もあります。SATなどの標準テストの成績提出や、会場での受験が必要かどうかも、課程ごとに確かめましょう。")
      ],to:'#course-english',cta:t('看英语项目辅导','Explore application support','Lihat bimbingan permohonan',"英語学位課程の出願対策を見る")},
     {title:t('日语授课路线','Degree taught in Japanese','Pengajian dalam bahasa Jepun',"日本語で学ぶ"),
      sub:t('日语留考','In Japanese','Bahasa Jepun',"日本語・EJU"),
      body:[
       t('希望用日语上大学，愿意同时准备学术日语和专业所需的基础科目。','You want to study in Japanese and build both academic Japanese and the foundations of your subject.','Anda ingin belajar dalam bahasa Jepun dan mengukuhkan penguasaan bahasa akademik serta subjek asas.',"日本語で大学の授業を受けたい方。大学で必要な日本語と、専攻の基礎となる科目を並行して学びたい方。"),
       t('按学部要求选择日本留学考试（EJU）的日语、数学、综合科目或理科，另查英语要求。','Check which EJU subjects your faculty requires, from Japanese and mathematics to science or Japan and the World. Look for English requirements too.','Semak subjek EJU yang diperlukan oleh fakulti seperti bahasa Jepun, matematik, sains atau Japan and the World. Semak juga syarat bahasa Inggeris.',"学部の指定に合わせ、日本留学試験（EJU）の日本語、数学、総合科目、理科から受験科目を選びます。英語の要件も確認します。"),
       t('大学可能结合考试成绩与申请材料选拔，也可能另设笔试、小论文或面试。','Universities may assess exam results and documents, or add a written test, an essay or an interview.','Universiti mungkin menilai keputusan ujian dan dokumen, atau turut mengadakan ujian bertulis, esei atau temu duga.',"試験の成績と出願書類を総合的に評価する大学も、独自の筆記試験、小論文、面接を課す大学もあります。")
      ],to:'#course-eju',cta:t('看日语与留考课程','Explore Japanese and EJU','Lihat kelas bahasa Jepun dan EJU',"日本語・EJU対策を見る")}
    ],
    academic:t('制作升学准备单','Make my checklist','Sediakan senarai saya',"受験準備リストを作る"),
    planHint:t('读独中、国中或国际学校，从哪里开始？','Where should I start with my school background?','Di manakah patut saya bermula berdasarkan latar pendidikan saya?',"今通っている学校から、日本の大学を目指すには？"),
    ...classes(t),...journal(t),...plannerCopy(t)
  };
}

function classes(t){
  return {
    courseTitle:t('和老师一起，怎么学？','Inside a lesson','Belajar bersama guru',"授業では何をするの？"),
    courseIntro:t('你在马来西亚，老师在屏幕另一端。直播课上，我们按你想读的专业和目前的进度，一起读简章、做练习、改错题。','Join live online lessons from Malaysia. Your course choices and practice tasks depend on your target faculty and current stage.','Ikuti kelas langsung dalam talian dari Malaysia. Pilihan kursus dan latihan bergantung pada fakulti sasaran dan tahap persediaan anda.',"マレーシアの自宅から参加できる双方向のオンライン授業です。希望する専攻や学習の進み具合に合わせて、先生と一緒に募集要項を読み、問題を解き、間違えた理由を考えます。"),
    try:t('试做一道课堂练习','Try a class exercise','Cuba satu latihan',"練習問題に挑戦"),
    show:t('看老师怎么讲','See the explanation','Lihat penerangan guru',"先生の解説を読む"),
    lesson:t('课堂练习','Class exercise','Latihan kelas',"練習問題"),
    beforeLesson:t('适合','For','Untuk',"対象"),inLesson:t('课堂内容','In class','Dalam kelas',"授業内容"),
    courseStages:t('查看学习安排示例','See a sample study plan','Lihat contoh rancangan belajar',"学習プランの例を見る"),
    stepsHead:t('从选校到面试','From your shortlist to the interview','Daripada pemilihan universiti hingga temu duga',"志望校選びから面接まで"),
    stageNote:t('以下为学习安排示例。实际上课日期和每周课时，按学生进度和目标项目另行确认。','This is a sample sequence. Lesson dates and weekly hours are confirmed separately for your plans and level.','Ini contoh susunan pembelajaran. Tarikh dan jumlah jam kelas mingguan akan disahkan mengikut tahap dan program pilihan anda.',"学習の進め方の一例です。授業日や週あたりの授業時間は、学習の進み具合や志望先に合わせて個別に確認します。"),
    stages:[
      [t('确定方向','Choose a direction','Tentukan hala tuju',"学びたい分野を絞る"), t('写下感兴趣的两个专业，比较课程内容。核对学历、授课语言和考试地点，做出第一份选校表。','List two subjects that interest you and compare their syllabuses. Check qualifications, teaching language and exam location for your first shortlist.','Senaraikan dua bidang yang anda minati dan bandingkan sukatan pelajaran. Semak kelayakan, bahasa pengantar dan tempat ujian bagi senarai awal anda.',"興味のある分野を二つ挙げ、授業内容を比べます。出願資格、授業で使う言語、試験会場を確認し、志望校の候補を一覧にまとめます。")],
      [t('排好备考次序','Prioritise your preparation','Susun keutamaan',"出願締切から逆算する"),t('从申请截止日往前排。英语路线先看成绩寄送和文书要求，日语路线先查 EJU 科目、场次及日语基础。','Work back from application deadlines. For English, start with score reporting and essay requirements. For Japanese, check EJU subjects, accepted sessions and your language level.','Kira mundur daripada tarikh tutup. Untuk laluan bahasa Inggeris, semak penghantaran keputusan dan esei. Untuk laluan bahasa Jepun, semak subjek, sesi EJU dan tahap bahasa anda.',"英語で学ぶ場合は、試験のスコアの送付方法やエッセイの課題を確認します。日本語で学ぶ場合は、必要なEJUの科目や受験回を調べ、今の日本語力を確かめます。")],
      [t('用自己的经历回答追问','Make your story consistent','Selaraskan dokumen dan jawapan',"自分の経験をもとに答える"),t('按校方清单逐项检查材料。若有面试，用申请中写过的真实经历练习追问，再确认线上设备或赴日行程。','Check each document against the university list. If there is an interview, practise follow-up questions on the experiences in your application. Check your equipment or travel arrangements.','Semak setiap dokumen berdasarkan senarai universiti. Jika ada temu duga, latih jawapan susulan tentang pengalaman dalam permohonan. Sediakan peralatan atau rancangan perjalanan.',"大学の提出書類一覧と照らし合わせ、漏れがないか確認します。面接があれば、書類に書いた経験を掘り下げて話す練習をし、オンライン面接の機材や渡日の日程を確認します。")]
    ],
    courses:[
      {id:'english',name:t('英语授课项目申请','English-taught applications','Permohonan ijazah dalam bahasa Inggeris',"英語学位課程への出願対策"),
      who:t('想用英语读日本本科的同学。','Students looking for a degree taught in English.','Pelajar yang ingin mengikuti ijazah dalam bahasa Inggeris.',"日本の大学で英語による学位取得を目指す方。"),
      body:t('对照专业课程表筛选项目，把申请材料和截止日期排成清单。用自己的学习经历写出选专业的理由，再练习面试追问。','Compare degree modules, track required documents and deadlines, and explain your choice of subject through your own experiences. Practise interview follow-ups.','Bandingkan kandungan program, senaraikan dokumen dan tarikh tutup. Gunakan pengalaman sendiri untuk menjelaskan pilihan bidang dan berlatih menjawab soalan susulan.',"各大学のカリキュラムを比べて志望先を絞り、必要書類と提出期限を一覧にします。これまでの学びをもとに志望理由を書き、面接でさらに詳しく聞かれたときの答え方を練習します。"),
      question:t('文书里写着「我想读环境科学，因为我关心大海」。下一句怎样写，才能让老师看懂你的兴趣？','Your essay says “I want to study environmental science because I care about the sea.” What could you write next to make that interest specific?','Esei anda berbunyi “Saya mahu belajar sains alam sekitar kerana saya sayang akan laut.” Bagaimana anda boleh menerangkan minat itu dengan lebih khusus?',"志望理由書に「海に関心があるので、環境科学を学びたい」と書きました。どんな一文を続ければ、関心の中身が伝わるでしょうか。"),
      answer:t('从你亲自观察过的现象写起。在哪里看到了什么？你做过什么记录？还有哪个问题想在大学继续研究？如果还没做过调查，就把它写成想探究的问题。','Start with something you actually observed. Where was it? What did you record? Which question would you pursue at university? If you haven’t investigated it yet, describe the question you want to explore.','Mulakan dengan sesuatu yang benar-benar anda perhatikan. Di mana? Apa yang anda catat? Apakah soalan yang ingin anda kaji di universiti? Jika belum membuat kajian, nyatakan perkara yang ingin diterokai.',"自分の目で見たことから書いてみましょう。どこで何を見て、どんな記録を取りましたか。大学でさらに調べたいことは何ですか。まだ調査をしていないなら、これから確かめたい問いとして書きましょう。")},
      {id:'japanese',name:t('基础日语与留考日语','Japanese from basics to EJU','Asas bahasa Jepun hingga EJU',"基礎日本語とEJU日本語"),
      who:t('刚开始学日语，或准备从日常会话转向学术阅读的同学。','Beginners and learners moving from conversation to academic reading.','Pelajar baharu dan mereka yang beralih daripada perbualan harian kepada bacaan akademik.',"日本語を初めて学ぶ方や、日常会話から大学で必要な文章の読解に進みたい方。"),
      body:t('从词汇和句型读懂短句，再练习 EJU 阅读、听力、听读解和记述。课堂上一起找转折、辨认作者的观点。','Build vocabulary and sentence patterns, then work on EJU reading, listening, listening with visuals, and writing. Learn how to spot a shift in an author’s argument.','Kuasai kosa kata dan pola ayat, kemudian berlatih membaca, mendengar, mentafsir bahan visual sambil mendengar dan menulis untuk EJU. Kenal pasti perubahan hujah penulis.',"語彙や文型を学び、短い文を読むところから始めます。EJUの読解・聴解・聴読解・記述を練習し、話の流れが変わる箇所や筆者の主張を見つけます。"),
      question:t('「この町は小さい。しかし、図書館は三つもある。」作者更想让你注意小镇的大小，还是图书馆的数量？','「この町は小さい。しかし、図書館は三つもある。」Is the writer drawing attention to the size of the town or the number of libraries?','「この町は小さい。しかし、図書館は三つもある。」Adakah penulis menekankan saiz bandar atau bilangan perpustakaan?',"「この町は小さい。しかし、図書館は三つもある。」筆者が読み手に伝えたいのは、町の小ささでしょうか。それとも図書館の多さでしょうか。"),
      answer:t('重点在图书馆的数量。「しかし」引出转折，「三つも」带有「竟然有三座」的语气。先抓到这两个信号，再读长文章会更容易。','The number of libraries. 「しかし」 signals a contrast, and 「三つも」 conveys surprise that there are as many as three. These cues help with longer passages too.','Bilangan perpustakaan. 「しかし」 menunjukkan pertentangan, manakala 「三つも」 menyampaikan rasa hairan kerana terdapat sebanyak tiga perpustakaan. Petunjuk begini juga membantu dalam petikan panjang.',"図書館の多さです。「しかし」で話の流れが変わり、「三つも」に、予想以上に多いという驚きが表れています。こうした表現に注目すると、長い文章でも大切な部分を捉えやすくなります。")},
      {id:'eju',name:t('EJU 文科与理科','EJU subject preparation','Subjek EJU',"EJU対策（文系・理系）"),
      who:t('需要提交日本留学考试成绩的同学。','Students who need EJU results.','Pelajar yang perlu mengemukakan keputusan EJU.',"日本留学試験（EJU）の成績を提出する方。"),
      body:t('文科侧重综合科目与数学，理科侧重数学和物理、化学、生物中的指定组合。先核对学部要求，再安排专题练习和错题讲解。','Humanities preparation focuses on Japan and the World and maths. Science routes combine maths with the required choices of physics, chemistry and biology. Check your faculty before choosing practice topics.','Laluan kemanusiaan menumpukan Japan and the World serta matematik. Laluan sains merangkumi matematik dan gabungan fizik, kimia atau biologi yang ditetapkan. Semak syarat fakulti sebelum memilih latihan.',"文系は総合科目と数学、理系は数学に加え、物理・化学・生物のうち学部が指定する科目を中心に学びます。志望学部の要件を確認し、分野別の演習と間違えた問題の復習に取り組みます。"),
      question:t('一位同学想申请两所大学的理工科。一所要求物理和化学，另一所要求物理，再从化学和生物中选一门。想保留两种选择，理科怎么选？','One course requires physics and chemistry. Another requires physics plus chemistry or biology. Which two science subjects keep both options open?','Satu program memerlukan fizik dan kimia. Satu lagi memerlukan fizik serta sama ada kimia atau biologi. Dua subjek manakah yang memenuhi kedua-dua syarat?',"理工系の大学を2校受ける予定です。A大学は物理と化学が必須。B大学は物理が必須で、もう1科目は化学か生物を選べます。両方に出願するには、理科のどの2科目を選びますか。"),
      answer:t('物理和化学。把每所大学的必选科目先圈出来，再看哪些组合同时适用。这里的两所学校是练习情境，报考时还要另查数学课程、作答语言与有效场次。','Physics and chemistry. Mark each compulsory subject before comparing the combinations. These are hypothetical examples. In a real application, check the maths course, test language and accepted sessions too.','Fizik dan kimia. Tandakan subjek wajib dahulu sebelum membandingkan kombinasi. Ini hanya contoh latihan. Semak juga kursus matematik, bahasa ujian dan sesi yang diterima.',"物理と化学です。各大学の必須科目に印をつけてから、両方の条件を満たす組み合わせを探しましょう。これは架空の2校を使った練習です。実際の出願では、数学のコース、出題言語、利用できる受験回も確認します。")},
      {id:'interview',name:t('校内考与面试','University tests and interviews','Ujian universiti dan temu duga',"大学独自の試験・面接対策"),
      who:t('已选定目标学部，需要准备大学单独选拔的同学。','Students who have shortlisted a faculty with its own assessment.','Pelajar yang menyasarkan fakulti dengan penilaian tersendiri.',"志望学部が決まり、大学ごとの選考に備えたい方。"),
      body:t('按目标学部的选拔形式，练习小论文、志望理由和面试。对照申请材料逐段追问，练习把自己的想法说清楚。','Prepare for the faculty’s actual tasks, from a short essay to a statement of purpose or interview. Practise explaining what you wrote, in your own words.','Berlatih untuk tugasan fakulti seperti esei pendek, pernyataan tujuan dan temu duga. Terangkan isi permohonan menggunakan kata-kata sendiri.',"志望学部の選考方法に合わせて、小論文、志望理由書、面接の対策をします。出願書類の各段落について質問を重ね、自分の考えを自分の言葉で伝える練習をします。"),
      question:t('面试官问「同样是经营学，为什么选择本校？」你准备先谈大学排名，还是一门具体的课？','The interviewer asks “Why study business here?” Would you start with the university’s ranking or a specific module?','Penemu duga bertanya “Mengapa belajar perniagaan di sini?” Adakah anda akan bermula dengan kedudukan universiti atau satu kursus tertentu?',"面接で「経営学を学べる大学はほかにもあります。なぜ本学なのですか」と聞かれました。大学のランキングと、具体的な授業のどちらから話しますか。"),
      answer:t('先谈一门你查过的课。说清它研究什么、和你的一个真实问题有什么关系、你希望用什么方法继续学习。这样就能接住「为什么偏偏是这门课」的追问。','Start with a module you’ve looked up. Explain what it covers, how that relates to a real question you have, and how you want to study it. That also prepares you for “Why this module?”','Mulakan dengan kursus yang telah anda semak. Terangkan kandungannya, kaitannya dengan persoalan sebenar anda dan cara anda ingin mendalaminya. Anda juga bersedia untuk soalan “Mengapa kursus ini?”',"自分で調べた授業を一つ挙げましょう。そこで扱うテーマが、自分の抱いた疑問とどう結びつくのか、どんな方法で学びたいのかを説明します。「なぜその授業なのですか」と聞かれたときにも答えやすくなります。")}
    ]
  }
}

function journal(t){
  return {
    guideTitle:t('报考前，先弄清这三件事','Three checks before you apply','Tiga semakan sebelum memohon',"出願前に確かめたい3つのこと"),
    checked:t('资料核对日 · 2026 年 12 月 15 日','Checked 15 December 2026','Disemak pada 15 Disember 2026',"情報確認日　2026年12月15日"),
    localRule:t('申请前，请按大学、学部和入学年度核对最新招生简章。','These examples show how to read a guide. Check the current rules for your university, faculty and intake before you apply.','Contoh ini menunjukkan cara membaca panduan. Semak syarat rasmi universiti, fakulti dan sesi kemasukan sebelum memohon.',"出願の際は、志望する大学・学部・入学年度の最新の募集要項を必ず確認してください。"),
    articles:[
      {
        title:t('我的学历能申请吗？','Can I apply with my qualification?','Adakah kelayakan saya diterima?',"今の学歴で出願できますか？"),
        sub:t('独中统考、SPM、IGCSE 与大学预科','UEC, SPM, IGCSE and pre-university study','UEC, SPM, IGCSE dan prauniversiti',"UEC・SPM・IGCSEと大学進学前の課程"),
        head:t('先把从小学到毕业的课程列出来。','Start with your full school history.','Senaraikan riwayat persekolahan anda.',"小学校から卒業までの学歴を、順に書き出しましょう。"),
        intro:t('日本本科通常要求完成 12 年正规学校教育，另有认可资格和例外。校方会看你读过的完整课程、毕业情况和各项证明。','A Japanese undergraduate degree usually requires 12 years of formal schooling. Other recognised qualifications and exceptions exist. Universities check your complete school record and graduation documents.','Untuk kemasukan ijazah sarjana muda di Jepun, lazimnya anda perlu menamatkan 12 tahun persekolahan formal. Kelayakan lain dan pengecualian juga wujud. Universiti akan menyemak riwayat persekolahan dan bukti tamat pengajian anda.',"日本の大学の学部に入学するには、原則として正規の学校教育を12年修了する必要があります。ほかに認められる資格や例外もあります。大学は、これまでの教育課程や卒業状況を証明書類と照らし合わせて判断します。"),
        rows:[
          [t('独中高中统考 UEC','Senior UEC','UEC Menengah Atas',"華文独立中学の統一試験（Senior UEC）"),t('把高中毕业或预计毕业证明、校内成绩和统考成绩分开列出。确认大学是否另有指定科目或寄送要求。','List your school-leaving or expected graduation certificate, transcripts and UEC results separately. Check required subjects and how each document must be sent.','Asingkan sijil tamat sekolah atau surat jangkaan tamat pengajian, transkrip dan keputusan UEC. Semak subjek wajib serta cara penyerahan dokumen.',"高校の卒業証明書または卒業見込証明書、校内の成績証明書、UECの成績を分けて整理します。大学が指定する科目や書類の送付方法も確かめましょう。")],
          ['SPM / IGCSE / O-Level',t('若目前只有这一阶段的成绩，先确认总学年和后续课程。学年不足时，应向目标大学核实可接受的升学资格或指定预备教育课程。','If this is your highest qualification, check total years of schooling and any planned further study. Ask the university which additional qualifications or designated preparatory courses it accepts.','Jika ini kelayakan tertinggi anda, semak jumlah tahun persekolahan dan rancangan pengajian seterusnya. Tanya universiti tentang kelayakan tambahan atau kursus persediaan yang diiktiraf.',"この段階までの成績しかない場合は、まず修了した学校教育の年数と今後の進学先を確認します。年数が足りない場合は、どの資格や指定準備教育課程が認められるかを志望校に問い合わせましょう。")],
          ['STPM / A-Level / IB',t('逐个项目核对科目、成绩要求、预估分是否可用，以及正式成绩的最迟提交日。','Check subject combinations, grades, acceptance of predicted scores and the deadline for final results for each programme.','Semak gabungan subjek, gred, penerimaan keputusan ramalan dan tarikh akhir keputusan rasmi untuk setiap program.',"必要な履修科目や成績の条件、予測成績での出願が認められるかどうか、最終成績の提出期限を、志望先ごとに調べます。")],
          ['Foundation / Diploma',t('准备颁发机构、学制、课程说明和成绩单。请目标大学确认认定方式与可申请的入学年级。','Prepare the awarding institution, duration, syllabus and transcript. Ask the university how it assesses your course and what year of entry is possible.','Sediakan nama institusi penganugerah, tempoh, sukatan kursus dan transkrip. Tanya universiti cara kelayakan itu dinilai serta tahun kemasukan yang dibenarkan.',"資格を授与する機関の名称、修業年限、履修内容が分かる資料、成績証明書を用意します。資格の扱いと何年次に出願できるかを志望校に確認しましょう。")]
        ],
        links:[['rules',t('日本留学官方问答 · 第 20 题','Study in Japan · Q20','Study in Japan · Soalan 20',"日本留学情報サイト「留学準備」Q20")],['local',t('马来西亚留日升学问答','Qualifications in Malaysia','Kelayakan di Malaysia',"マレーシアでの進学準備について（英語）")]]
      },
      {
        title:t('在吉隆坡能考 EJU 吗？','Can I take the EJU in Kuala Lumpur?','Bolehkah saya menduduki EJU di Kuala Lumpur?',"クアラルンプールでEJUを受けられますか？"),
        sub:t('2027 年报名与考试日期','2027 registration and exam dates','Tarikh pendaftaran dan ujian 2027',"2027年の出願期間と試験日"),
        head:t('可以。吉隆坡列在 2027 年海外考点中。','Yes. Kuala Lumpur is listed for 2027.','Ya. Kuala Lumpur tersenarai untuk 2027.',"はい。2027年の日本国外の実施都市に、クアラルンプールが含まれています。"),
        intro:t('EJU 是日本留学考试。先查大学接受哪一场成绩、要求哪些科目、用什么语言答题，再按马来西亚考区的通知报名。','The EJU is the Examination for Japanese University Admission for International Students. Check which sessions, subjects and exam languages your faculty accepts before following the local registration instructions.','EJU ialah peperiksaan kemasukan universiti Jepun untuk pelajar antarabangsa. Semak sesi, mata pelajaran dan bahasa ujian yang diterima oleh fakulti sebelum mendaftar mengikut arahan tempatan.',"EJUは日本留学試験の略称です。志望学部が認める受験回、必要な科目、出題言語を確認してから、マレーシアの実施機関の案内に従って出願します。"),
        rows:[
          [t('第一场 · 6 月 20 日','First sitting · 20 June','Sesi pertama · 20 Jun',"第1回　6月20日"), t('海外报名期为 2027 年 2 月 15 日至 3 月 11 日。考试在 6 月 20 日（星期日）举行。','Registration outside Japan runs from 15 February to 11 March 2027. The exam is on Sunday, 20 June.','Pendaftaran di luar Jepun dibuka dari 15 Februari hingga 11 Mac 2027. Ujian berlangsung pada Ahad, 20 Jun.',"日本国外での出願期間は2027年2月15日から3月11日まで。試験日は6月20日（日）です。")],
          [t('第二场 · 11 月 14 日','Second sitting · 14 November','Sesi kedua · 14 November',"第2回　11月14日"),t('海外报名期为 2027 年 7 月 12 日至 8 月 5 日。考试在 11 月 14 日（星期日）举行。','Registration outside Japan runs from 12 July to 5 August 2027. The exam is on Sunday, 14 November.','Pendaftaran di luar Jepun dibuka dari 12 Julai hingga 5 Ogos 2027. Ujian berlangsung pada Ahad, 14 November.',"日本国外での出願期間は2027年7月12日から8月5日まで。試験日は11月14日（日）です。")],
          [t('报名前再查一次','One last check','Semakan akhir',"出願前のチェックポイント"),t('理科在物理、化学、生物中按要求选两科。综合科目和理科不可同时报考。具体试场、收件方式和截止时间，请查当地当次通知。','For science, choose the required two of physics, chemistry and biology. Science and Japan and the World cannot be taken together. Check the local venue, submission method and closing time.','Untuk sains, pilih dua subjek yang diperlukan daripada fizik, kimia dan biologi. Sains dan Japan and the World tidak boleh diambil serentak. Semak tempat ujian, cara pendaftaran dan waktu tutup tempatan.',"理科は志望校の指定に従い、物理・化学・生物から2科目を選びます。総合科目と理科は同時に受験できません。試験会場、出願方法、締切時刻は、受験する回の現地の案内で確認してください。")]
        ],
        links:[['eju',t('JASSO · 2027 年实施简章','JASSO · 2027 examination guidelines','JASSO · Panduan peperiksaan 2027',"JASSO　2027年度 日本留学試験 実施要項")]]
      },
      {
        title:t('一定要飞去日本考试吗？','Will I need to fly to Japan for an exam?','Perlukah saya ke Jepun untuk ujian?',"受験のために日本へ行く必要はありますか？"),
        sub:t('从三所大学的简章看选拔方式','Selection methods at three universities','Kaedah pemilihan di tiga universiti',"3大学の募集要項で見る選考方法の違い"),
        head:t('同一所大学，答案也可能不同。','Even two faculties can have different answers.','Jawapannya boleh berbeza mengikut fakulti.',"同じ大学でも、学部によって異なることがあります。"),
        intro:t('大学授课语言、EJU 考点和校方面试地点是三个不同的问题。下面用 2027 年度简章做比较，只说明选拔方式，不代表当前仍可报名，也不代表合作或录取实绩。','Teaching language, the EJU venue and the university’s interview location are separate questions. These 2027 examples illustrate selection methods only. They do not imply open applications, partnerships or past admissions.','Bahasa pengantar, tempat EJU dan lokasi temu duga universiti ialah tiga perkara berbeza. Contoh 2027 ini hanya menerangkan kaedah pemilihan. Contoh ini tidak menunjukkan permohonan masih dibuka, kerjasama rasmi atau rekod kemasukan.',"授業で使う言語、EJUの試験会場、大学の面接会場は個別に確認しましょう。以下は2027年度の募集要項を使った選考方法の比較です。現在の出願受付状況や、当塾との提携・合格実績を示すものではありません。"),
        rows:[
          [t('立命馆大学 · 经营学部','Ritsumeikan · Business Administration','Ritsumeikan · Pentadbiran Perniagaan',"立命館大学　経営学部"),t('外国留学生入试按 EJU 成绩与申请材料综合选拔，经营学部不设第二轮选拔。','The international admissions route assesses EJU results and application documents in a single stage for this college.','Bagi laluan kemasukan pelajar antarabangsa ini, keputusan EJU dan dokumen permohonan dinilai dalam satu peringkat sahaja.',"外国人留学生入学試験では、EJUの成績と出願書類を総合的に評価します。経営学部では第2次選考は行いません。"),'ritsu'],
          [t('早稻田大学 · 商学部','Waseda · Commerce','Waseda · Perdagangan',"早稲田大学　商学部"),t('外国学生入试先审查材料，需参加面试的申请人通过线上面试。','Under the international student entrance route, documents are screened first. Interviews, where required, are held online.','Bagi laluan pelajar antarabangsa, dokumen disemak dahulu. Calon yang perlu ditemu duga akan menjalani temu duga dalam talian.',"外国学生のための学部入学試験では、書類選考の結果に応じて、一部の受験者にオンラインで面接を行います。"),'wasedaComm'],
          [t('早稻田大学 · 基干理工学部','Waseda · Fundamental Science and Engineering','Waseda · Sains dan Kejuruteraan Asas',"早稲田大学　基幹理工学部"),t('同一年度外国学生入试，通过第一轮的考生须到西早稻田校区参加现场面试。此例不适用于英语授课项目的独立申请。','In the same international student entrance route, first-stage qualifiers attend an in-person interview at the Nishi-Waseda campus. The separate English-based application has its own rules.','Bagi laluan yang sama, calon yang lulus peringkat pertama menghadiri temu duga bersemuka di kampus Nishi-Waseda. Permohonan program dalam bahasa Inggeris mempunyai peraturan tersendiri.',"同じ年度の外国学生のための学部入学試験では、一次選考の合格者は西早稲田キャンパスで対面の面接を受けます。英語学位プログラムの独自入試については、別の募集要項を確認してください。"),'waseda'],
          [t('立命馆亚洲太平洋大学 · APU','Ritsumeikan Asia Pacific University · APU','Universiti Ritsumeikan Asia Pasifik · APU',"立命館アジア太平洋大学（APU）"),t('国际申请手册要求在截止日前完成网上申请与录制面试。申请前还需核对适用的申请类别、材料和其他要求。','The international handbook requires both the online application and a recorded interview by the deadline. Check your applicant category, documents and any additional requirements.','Buku panduan antarabangsa menetapkan permohonan dalam talian dan rakaman temu duga mesti disiapkan sebelum tarikh tutup. Semak kategori, dokumen dan syarat tambahan anda.',"国際学生向けの入学試験要項では、出願締切までにオンライン出願と録画面接の両方を終える必要があります。自分に当てはまる入試区分、提出書類、その他の条件も確認しましょう。"),'apu']
        ],
        links:[['wasedaHub',t('早稻田大学 · 入试简章入口','Waseda · Admissions guides','Waseda · Panduan kemasukan',"早稲田大学　外国学生向け入試情報")],['apuHub',t('APU · 下载招生简章','APU · Download handbooks','APU · Muat turun panduan',"APU　入学試験要項のダウンロード")],['before',t('JASSO · 赴日前取得录取','JASSO · Pre-arrival admission','JASSO · Kemasukan sebelum tiba di Jepun',"JASSO　渡日前入学許可について")]]
      }
    ],
    guideCTA:t('阅读报考笔记','Read the guide','Baca panduan',"受験ガイドを読む"),
    official:t('查看原文','Source','Sumber',"公式資料"),
    moreSource:t('查阅来源','Read the sources','Rujukan',"参考資料"),
    nextArticle:t('下一篇','Next guide','Seterusnya',"次の記事へ"),
    faqTitle:t('同学与家长常问','Questions from families','Soalan pelajar dan ibu bapa',"生徒・保護者の方からのご質問"),
    faq:[
      [t('日语零基础，能开始准备日本留学吗？','Can I start if I don’t speak Japanese?','Bolehkah saya bermula jika belum tahu bahasa Jepun?',"日本語が初めてでも、準備を始められますか？"),t('可以先查英语授课的本科项目。有些项目申请时不要求日语，但要核对英语成绩和学术要求。如果希望用日语上大学，可以从基础日语开始，同时了解目标学部需要的留考科目。','Start by looking at English-taught degrees. Some programmes do not require Japanese for admission, but check English and academic requirements. If you prefer a Japanese-taught degree, begin with the language and check your faculty’s EJU subjects.','Semak program ijazah dalam bahasa Inggeris dahulu. Ada program yang tidak memerlukan bahasa Jepun semasa permohonan. Semak syarat akademik dan bahasa Inggeris. Untuk program dalam bahasa Jepun, mulakan dengan asas bahasa dan semak subjek EJU yang diperlukan.',"はい。英語で学位を取得できる課程には、出願時に日本語力を問わないものもあります。英語力や学力に関する条件を確認しましょう。日本語で学びたい場合は、基礎日本語の勉強を始めながら、志望学部で必要なEJUの科目を調べていきます。"),'wasedaEn'],
      [t('只有 SPM 或 IGCSE，可以直接申请吗？','Can I apply directly with SPM or IGCSE alone?','Bolehkah saya memohon terus dengan SPM atau IGCSE sahaja?',"SPMやIGCSEだけで、大学に直接出願できますか？"),t('先核对完整学年与毕业资格。日本大学本科一般以 12 年正规学校教育为基准，也有其他认定方式。若年限不足，要向目标大学确认可接受的后续课程。私塾补习课不能代替正式学历。','Check your school history and graduation status. A common requirement is 12 years of formal education, with other recognised pathways. If you fall short, ask your target university what additional study it accepts. Tutoring does not replace a formal qualification.','Semak tempoh persekolahan dan kelayakan tamat pengajian. Kebiasaannya 12 tahun persekolahan formal diperlukan, tetapi terdapat laluan lain yang diiktiraf. Jika belum mencukupi, tanya universiti tentang pengajian tambahan yang diterima. Tuisyen tidak menggantikan kelayakan rasmi.',"まず、学校教育の年数と卒業資格を確認してください。日本の大学への入学には原則として12年間の正規の学校教育が必要ですが、ほかの資格が認められる場合もあります。年数が足りないときは、どのような課程を追加で修了すればよいかを志望校に確認しましょう。進学塾の授業は正規の学校教育の代わりにはなりません。"),0],
      [t('可以留在马来西亚完成全部考试吗？','Can I complete the whole selection process in Malaysia?','Bolehkah semua proses pemilihan dibuat dari Malaysia?',"すべての試験をマレーシアで受けられますか？"),t('部分项目可以。要分开确认外部考试、大学笔试和面试三项。即使 EJU 在吉隆坡举行，目标学部仍可能要求本人赴日参加校内考。','For some programmes, yes. Check external exams, university tests and interviews separately. Taking the EJU in Kuala Lumpur does not rule out an on-campus exam in Japan.','Bagi sesetengah program, boleh. Semak peperiksaan luar, ujian universiti dan temu duga secara berasingan. Walaupun anda menduduki EJU di Kuala Lumpur, fakulti mungkin memerlukan ujian di kampus di Jepun.',"志望先によっては可能です。外部試験、大学独自の筆記試験、面接の3つを分けて確認しましょう。クアラルンプールでEJUを受けられても、大学独自の試験を受けるために渡日が必要な場合があります。"),2],
      [t('需要先去日本读语言学校吗？','Must I attend a language school in Japan first?','Perlukah saya ke sekolah bahasa di Jepun dahulu?',"先に日本の日本語学校に通う必要はありますか？"),t('不一定。先确认学历、语言水平和选拔方式。符合目标项目要求时，可以考虑从马来西亚申请。有语言学习或补足学历的需要时，再分别查普通日语课程和获认可的预备教育课程。','Not always. Check academic eligibility, language requirements and selection methods first. You may be able to apply from Malaysia. If you need further study, distinguish general language courses from recognised preparatory programmes.','Tidak semestinya. Semak kelayakan akademik, syarat bahasa dan kaedah pemilihan. Anda mungkin boleh memohon dari Malaysia. Bezakan kursus bahasa biasa dengan program persediaan yang diiktiraf.',"必ずしも必要ではありません。学歴や語学力が志望先の条件を満たしていれば、選考方法によってはマレーシアからの出願も検討できます。日本語を学ぶための一般のコースと、大学入学資格にかかわる指定準備教育課程には違いがあるので、目的に合わせて確認しましょう。"),'before'],
      [t('什么时候上课？学费怎么算？','When are lessons and how much do they cost?','Bilakah kelas diadakan dan berapakah yurannya?',"授業の時間と受講料は？"),t('课程采用线上直播。开课日期、每周课时和学费尚未公布。咨询时可以先列出能上课的马来西亚时间、想申请的入学年份和需要辅导的科目。','Lessons are live online. Start dates, weekly hours and fees have yet to be announced. You can prepare your availability in Malaysian time, intended intake and subjects for your enquiry.','Kelas dijalankan secara langsung dalam talian. Tarikh mula, jam kelas mingguan dan yuran belum diumumkan. Sediakan waktu yang sesuai mengikut waktu Malaysia, tahun kemasukan dan subjek yang diperlukan.',"授業はオンラインでリアルタイムに行います。開講日、週あたりの授業時間、受講料はまだ公表していません。ご相談の際は、受講できる曜日と時間帯（マレーシア時間）、入学を希望する年、学びたい科目をお知らせください。"),'fees'],
      [t('第一次咨询需要准备哪些资料？','What should I prepare for my first enquiry?','Apa yang perlu saya sediakan untuk pertanyaan pertama?',"初めての相談に必要なものは？"),t('说明目前的学制、预计毕业时间、喜欢的专业，以及手上有哪些语言成绩即可。还没决定专业也可以先写下喜欢的两门课。这里不用提交证件、成绩单或个人联络资料。','Start with your school system, expected graduation, subject interests and any language results. If you’re undecided, list two classes you enjoy. You don’t need to submit identification, transcripts or contact details here.','Mulakan dengan sistem persekolahan, jangkaan tamat pengajian, bidang minat dan keputusan bahasa jika ada. Jika belum pasti, senaraikan dua mata pelajaran kegemaran. Anda tidak perlu menyerahkan dokumen pengenalan, transkrip atau butiran hubungan di sini.',"今の教育課程、卒業予定時期、興味のある専攻、語学試験の成績が分かれば十分です。専攻が未定なら、好きな科目を二つ挙げてみてください。このページでは、身分証明書や成績証明書、連絡先の提出は必要ありません。"),'ask']
    ],
    cta:t('想去日本读大学，先聊聊你的打算。','Tell us what you hope to study.','Ceritakan rancangan pengajian anda.',"日本で、何を学びたいですか？"),
    ctaText:t('选好学制和方向，写一份给老师的咨询单。','Turn your qualifications and interests into a short message for a tutor.','Sediakan mesej untuk guru berdasarkan kelayakan dan bidang minat anda.',"「ご相談者」「課程・資格」「相談したいこと」を選んで、先生への質問をまとめましょう。"),
    ctaButton:t('准备升学咨询','Prepare an enquiry','Sediakan pertanyaan',"進学相談の準備をする"),
    credit:t('望屿承学 · 马来西亚赴日升学私塾','Nozoshima · Japan university preparation','Nozoshima · Persediaan ke universiti di Jepun',"望屿承学　日本進学のオンライン塾"),
    privacy:t('资料与隐私','Sources & privacy','Sumber dan privasi',"参考資料とプライバシー"),
    privacyBody:t('本页的选择和咨询单只在当前页面处理。没有后台提交、自动发送或访问统计。关闭窗口或刷新页面后，所填内容会清空。复制或下载的内容由你自行保管。点击学校或机构的外部链接时，将在新页面打开对方的网站。','Choices and enquiries are processed on this page only. There is no automatic submission, sending or tracking. Closing the form or reloading the page clears your entries. Keep any copies or downloads safe. External sources open their own websites in a new tab.','Pilihan dan pertanyaan diproses pada halaman ini sahaja. Tiada penyerahan, penghantaran atau penjejakan automatik. Maklumat dipadam apabila borang ditutup atau halaman dimuat semula. Simpan salinan atau muat turun dengan selamat. Pautan sumber membuka laman luar dalam tab baharu.',"選択した項目と相談文は、このページ内でのみ処理します。入力内容をサーバーに送信する機能や、自動送信・アクセス解析の機能はありません。相談やリスト作成の画面を閉じたときや、ページの再読み込み時に入力内容は消去されます。コピーまたは保存した内容はご自身で管理してください。大学や各機関へのリンクは別のタブで開きます。"),
    artNote:t('本网站的场景插画使用 AI 辅助创作。大学例子仅供阅读简章，不表示合作关系。','Our illustrations depict imagined scenes created with the help of AI. University examples do not imply a partnership.','Ilustrasi dihasilkan dengan bantuan AI. Contoh kemasukan tidak menandakan kerjasama rasmi.',"掲載しているイラストは AI を活用して制作したイメージです。大学の例は募集要項の読み方を説明するために掲載しており、各大学との提携を示すものではありません。")
  }
}

/* This helper prepares questions to ask. It makes no admissions decisions. */
function plannerCopy(t) {
 return {
  planTitle:t('我的升学准备单','My preparation checklist','Senarai persediaan saya',"わたしの受験準備リスト"),
  planLead:t('选出你的情况，看看先查什么、先学什么。','Choose what fits you to see what to check and study first.','Pilih situasi anda untuk mengetahui perkara yang patut disemak dan dipelajari dahulu.',"今の状況に合わせて、最初に調べることと学習の順番を整理しましょう。"),
  questions:[
    t('你读过或正在读哪些课程？','What’s your school background?','Apakah latar pendidikan anda?',"履修中・修了済みの課程は？"),
    t('你想用什么语言读大学？','Which language would you like to study in?','Apakah bahasa pengantar pilihan anda?',"大学では何語で学びたいですか？"),
    t('你对什么方向感兴趣？','What would you like to study?','Apakah bidang yang anda minati?',"興味のある分野は何ですか？")
  ],
  hints:[
    t('可多选。例如，独中生可以同时选择 UEC 和 SPM。','Include current and completed qualifications. You can select both UEC and SPM.','Boleh pilih lebih daripada satu, contohnya UEC dan SPM.',"複数選べます。華文独立中学の方は、例えばSenior UECとSPMを両方選べます。"),
    t('这里指大学的授课语言。面试或笔试地点要另外确认。','This is the degree’s teaching language. Exam and interview locations are a separate question.','Ini bahasa pengantar program. Lokasi ujian dan temu duga perlu disemak berasingan.',"ここで選ぶのは大学の授業で使う言語です。面接や筆記試験の会場は別途確認します。"),
    t('还没定专业也没关系。选一个最想先了解的方向。','A broad interest is enough. Choose the one you’d like to explore first.','Tidak mengapa jika belum pasti. Pilih bidang yang ingin diterokai dahulu.',"専攻がまだ決まっていなくても大丈夫。まず知りたい分野を一つ選んでください。")
  ],
  backgrounds:[t('独中高中统考 UEC','Senior UEC','UEC Menengah Atas',"Senior UEC"), 'SPM','IGCSE / O-Level','STPM','A-Level','IB Diploma','Foundation / Diploma',t('其他或还不确定','Other or unsure','Lain-lain atau belum pasti',"その他・未定")],
  focus:[t('英语授课','English','Bahasa Inggeris',"英語で学ぶ"),t('日语授课','Japanese','Bahasa Jepun',"日本語で学ぶ"),t('两种都想比较','Compare both','Bandingkan kedua-duanya',"両方を比較したい")],
  majors:[t('人文、社会与商科','Humanities, social sciences or business','Kemanusiaan, sains sosial atau perniagaan',"人文・社会科学・ビジネス"),t('理科与工程','Science or engineering','Sains atau kejuruteraan',"理学・工学"),t('艺术与设计','Art or design','Seni atau reka bentuk',"芸術・デザイン"),t('还在探索','Still exploring','Masih meneroka',"まだ検討中")],
  pref:t('优先考虑能从马来西亚完成选拔的项目','Prioritise options I can apply to without travelling to Japan for selection','Utamakan program yang proses pemilihannya boleh diselesaikan dari Malaysia',"マレーシアで選考を終えられる課程を優先する"),
  stageLabel:t('目前进度','Stage of study','Tahap pengajian',"現在の状況"),
  stagesOpt:[t('在读','Still studying','Masih belajar',"在学中"),t('已毕业或等成绩','Graduated or awaiting results','Sudah tamat atau menunggu keputusan',"卒業済み・結果待ち"),t('不确定','Unsure','Belum pasti',"未確認")],
  proceed:t('下一步','Continue','Seterusnya',"次へ"),back:t('上一步','Back','Kembali',"戻る"),result:t('生成准备单','Make my checklist','Sediakan senarai saya',"リストを作成"),revise:t('修改选择','Edit choices','Ubah pilihan',"選択を変更"),
  invalid:t('请先选择一项。','Please select an option first.','Sila pilih satu pilihan dahulu.',"項目を選んでください。"),
  dataNote:t('无需姓名或电话。只在本页生成，不会自动发送。','No name or phone needed. Nothing is sent automatically.','Nama dan telefon tidak diperlukan. Tiada penghantaran automatik.',"氏名や電話番号は不要です。リストはこのページ内で作成し、自動送信はしません。"),
  nextCheck:t('接下来，先做这三件事','Your first three steps','Tiga langkah pertama anda',"まずは、この3つから"),
  caution:t('这是准备建议。报考资格由目标大学按当年简章认定。','This is a planning aid. Each university decides eligibility under its current requirements.','Ini panduan persediaan sahaja. Universiti menentukan kelayakan berdasarkan syarat semasa.',"受験準備の目安です。出願資格は、志望校が該当年度の募集要項に基づいて判断します。"),
  download:t('保存文本','Save text','Simpan teks',"テキストを保存"), print:t('打印','Print','Cetak',"印刷"),copied:t('已复制到剪贴板','Copied to clipboard','Disalin ke papan keratan',"クリップボードにコピーしました。"),
  copyFail:t('已选中草稿，请使用设备的复制功能。','The text is selected. Use Copy on your device.','Teks telah dipilih. Gunakan fungsi salin pada peranti anda.',"下書きを選択しました。お使いの端末のコピー機能をご利用ください。"),
  downloadNote:t('已请求下载文本，请查看浏览器的下载列表。','Text download requested. Check your browser’s downloads.','Muat turun teks diminta. Semak muat turun pelayar anda.',"ダウンロードを開始しました。ブラウザーのダウンロード一覧をご確認ください。"),
  openTalk:t('整理咨询内容','Draft my enquiry','Sediakan mesej',"相談内容をまとめる"),
  askTitle:t('给老师的咨询单','A message for your tutor','Mesej untuk guru',"先生への相談文"),
  caller:t('我是','I’m a','Saya ialah',"ご相談者"),
  roles:[t('学生','Student','Pelajar',"生徒本人"),t('家长','Parent or guardian','Ibu / Bapa / Penjaga',"保護者"),t('学校老师','School teacher','Guru sekolah',"学校の先生")],
  askBg:t('申请背景（可多选）','Qualifications (select all that apply)','Kelayakan (boleh pilih lebih daripada satu)',"課程・資格（複数選択可）"),
  askTopic:t('最想了解','My main question','Soalan utama',"相談したいこと"),
  topics:[t('学历与选校','Eligibility and universities','Kelayakan dan universiti',"出願資格と志望校選び"),t('英语授课申请','English-taught admissions','Kemasukan program dalam bahasa Inggeris',"英語学位課程への出願"),t('日语与 EJU 课程','Japanese and EJU classes','Kelas bahasa Jepun dan EJU',"日本語・EJU対策講座"),t('能否留在马来西亚报考','Applying from Malaysia','Permohonan dari Malaysia',"マレーシアでの受験"),t('开课时间与学费','Schedule and fees','Jadual dan yuran',"開講日と受講料"),t('学校升学交流','School enquiries','Pertanyaan sekolah',"学校での進路指導・情報交換"),t('校内考与面试','University tests and interviews','Ujian dan temu duga universiti',"大学独自の試験と面接")],
  makeDraft:t('生成咨询草稿','Create draft','Hasilkan draf',"相談文の下書きを作る"),
  draftLabel:t('咨询草稿，可直接修改','Your draft is editable','Draf anda boleh disunting',"相談文の下書き（編集できます）"),
  copy:t('复制咨询单','Copy message','Salin mesej',"相談文をコピー"),
  reset:t('重新填写','Start over','Isi semula',"最初からやり直す"),
  discard:t('你手动修改过咨询草稿。确定要放弃这些修改吗？','Discard the edits you made to your draft?','Buang suntingan yang dibuat pada draf anda?',"下書きに加えた変更を破棄しますか？"),
  leave:t('放弃修改','Discard edits','Buang suntingan',"変更を破棄"),
  keep:t('保留修改','Keep my edits','Kekalkan suntingan',"編集を続ける"),
  replace:t('替换草稿','Replace draft','Gantikan draf',"下書きを置き換える"),
  renew:t('根据新选择生成草稿会替换手动修改的内容。要继续吗？','Replace your edits with a new draft based on these choices?','Gantikan suntingan anda dengan draf baharu mengikut pilihan ini?',"新しい選択内容で下書きを作ると、編集した内容は消えます。続けますか？"),
  resume:t('返回原草稿','Back to my draft','Kembali ke draf saya',"元の下書きに戻る"),
  temporary:t('关闭后会清空，记得先复制或保存。','Copy or save before closing. This form clears when closed.','Salin atau simpan sebelum menutup borang. Kandungan akan dipadam apabila ditutup.',"閉じると入力内容は消えます。先にコピーするか、保存してください。"),
  localShort:t('优先在马来西亚完成选拔','Prefer selection from Malaysia','Utamakan pemilihan dari Malaysia',"マレーシアでの選考を優先"),
  waiting:t('咨询渠道筹备中。你可以先保存草稿，等渠道开通后再交给老师。本页不会发送消息。','Our enquiry channel is being set up. Save the draft to give to a tutor when it opens. This page won’t send a message.','Saluran pertanyaan sedang disediakan. Simpan draf ini untuk diberikan kepada guru apabila saluran dibuka. Halaman ini tidak menghantar mesej.',"現在、相談窓口の開設を準備しています。下書きを保存し、受付開始後に先生にお渡しください。このページからの送信はできません。"),
  localOnly:t('草稿只在本页生成。请勿填写身份证、护照或银行卡资料。','The draft stays on this page. Please leave out ID, passport and bank details.','Draf kekal di halaman ini. Jangan sertakan nombor pengenalan, pasport atau maklumat bank.',"下書きはこのページ内で作成します。身分証明書やパスポート、銀行カードの情報は入力しないでください。"),
  aiEdit:t('调整内容','Edit details','Ubah butiran',"選択内容を変更"),
  noText:t('请先填写咨询内容。','Write your enquiry first.','Sila tulis pertanyaan anda dahulu.',"相談内容を入力してください。"),
  email:t('用邮件打开','Open email','Buka e-mel',"メールアプリで開く"),whatsapp:t('在 WhatsApp 打开','Open WhatsApp','Buka WhatsApp',"WhatsAppで開く"),
  publicContact:t('下一步将打开你选择的应用，确认内容后由你发送。','Review the draft in your chosen app before you send it.','Semak draf dalam aplikasi pilihan anda sebelum menghantarnya.',"選択したアプリが開きます。内容をご確認のうえ、ご自身で送信してください。"),
  endNote:t('已选','Selected','Dipilih',"選択した内容"),
  step:t('步骤','Step','Langkah',"ステップ"),
  academicSource:t('查看学历说明','Qualifications guide','Panduan kelayakan',"出願資格の説明を見る")
 }
}
function planResult(c,s){
 const t=c.t, b=s.bg,has=i=>b.includes(i),plus=b.some(x=>x>=3&&x<=6);
 const consider=[];
 if(has(0))consider.push(t('同时备好高中毕业或预毕业证明、校内成绩和 UEC 成绩，分清校方要哪一份。','Keep your school completion or expected graduation letter, internal grades and UEC results separate. Check which ones are required.','Sediakan bukti tamat atau jangkaan tamat sekolah, gred sekolah dan keputusan UEC secara berasingan. Semak dokumen yang diperlukan.',"高校の卒業証明書または卒業見込証明書、校内の成績証明書、UECの成績をそれぞれ用意し、志望校がどれを求めているか確認しましょう。"));
 if((has(1)||has(2))&&!has(0)&&!plus)consider.push(t('列出从小学开始的正式学年。若目前只有 SPM 或 IGCSE / O-Level，先向目标大学确认是否还需后续课程或认可的预备教育。','List all years of formal education. If you have only SPM or IGCSE / O-Level, ask the university what further qualifications or recognised preparation you need.','Senaraikan semua tahun persekolahan formal. Jika anda hanya mempunyai SPM atau IGCSE / O-Level, tanya universiti tentang pengajian lanjutan atau program persediaan yang diiktiraf.',"小学校からの学校教育の年数を書き出しましょう。今の資格がSPMまたはIGCSE・O-Levelのみの場合は、さらに別の課程や指定準備教育課程の修了が必要かを志望校に確認してください。"));
 if([3,4,5].some(has))consider.push(t('列出预科或国际课程的选科，查预测成绩、正式成绩和寄送期限。','List your pre-university or international subjects. Check rules on predicted marks, final grades and score deadlines.','Senaraikan subjek prauniversiti atau antarabangsa. Semak syarat keputusan ramalan, keputusan akhir dan tarikh penyerahan.',"大学進学前の課程や国際カリキュラムで履修した科目を書き出し、予測成績と最終成績の扱い、送付期限を確認しましょう。"));
 if(has(6))consider.push(t('整理 Foundation 或 Diploma 的学制、课程和颁发机构，请大学确认认定方式。','Ask how the university assesses your Foundation or Diploma. Include duration, subjects and awarding body.','Sediakan tempoh, subjek dan institusi penganugerah supaya universiti boleh menilai program Asasi atau Diploma anda.',"FoundationやDiplomaの修業年限、履修内容、資格を授与する機関の名称を整理し、資格の扱いを志望校に確認しましょう。"));
 if(!consider.length)consider.push(t('把学校名称、起止年份和毕业资格列成时间表，再核对大学要求的正规学年或等同资格。','Make a timeline of schools, dates and qualifications. Check required years of schooling or recognised equivalents.','Senaraikan sekolah, tarikh dan kelayakan mengikut urutan. Semak tempoh persekolahan atau kelayakan setara yang diterima.',"学校名、入学・修了年、取得した資格を時系列で整理し、必要な学校教育の年数や同等と認められる資格を志望校の募集要項で確認しましょう。"));
 if(s.stage===0)consider.push(t('标出预计毕业月份。','Add your expected graduation month.','Sertakan bulan jangkaan tamat pengajian.',"卒業予定の年月も記入しましょう。"));
 if(s.stage===1)consider.push(t('记下正式成绩可以寄出的日期。','Note when final results can be sent.','Catat tarikh keputusan rasmi boleh dihantar.',"正式な成績証明書を送付できる日を確認しましょう。"));
 const academic=[
  t('查英语授课的专业目录，对照英语成绩、学术科目和文书题目。','Find degrees taught in English. Compare language tests, academic subjects and essay prompts.','Cari program dalam bahasa Inggeris. Bandingkan ujian bahasa, subjek akademik dan soalan esei.',"英語で学べる専攻を探し、必要な英語試験のスコア、履修科目、エッセイの課題を確認しましょう。"),
  t('确认日语要求和 EJU 的科目、数学课程及可用场次，再订学习计划。','Check Japanese requirements, EJU subjects, maths course and accepted sessions before planning lessons.','Sahkan syarat bahasa Jepun, subjek EJU, kursus matematik dan sesi yang diterima sebelum merancang kelas.',"必要な日本語力とEJUの受験科目、数学のコース、利用できる受験回を確認して、学習計画を立てましょう。"),
  t('为同一专业各找一个英语和日语项目，并排写下必交成绩、文书和考试。','Find an English and a Japanese option for the same subject. Compare test scores, essays and exams side by side.','Cari pilihan dalam bahasa Inggeris dan Jepun bagi bidang yang sama. Bandingkan keputusan, esei dan peperiksaan.',"同じ専攻で英語と日本語の課程を一つずつ探し、提出する成績や書類、必要な試験を並べて比べましょう。")
 ][s.focus];
 const subject=[
  t('比较两个学部的大一必修课，特别留意数学要求。','Compare first-year core modules and maths prerequisites.','Bandingkan kursus teras tahun pertama dan prasyarat matematik.',"二つの学部で1年次の必修科目を比べ、特に数学がどの程度必要かを確認しましょう。"),
  t('尤其要分清必选的数学与理科组合。','Pay close attention to maths and science combinations.','Perhatikan gabungan matematik dan sains yang ditetapkan.',"特に、数学の指定コースと理科の科目の組み合わせに注意しましょう。"),
  t('另查作品集格式、实技考试和现场面试要求。','Check portfolio format, practical tests and on-site interviews.','Semak format portfolio, ujian amali dan temu duga bersemuka.',"作品集の提出形式、実技試験、対面での面接の有無も確認しましょう。"),
  t('可以先从你最喜欢的两门课找相关专业。','Use your two favourite school subjects to explore possible degrees.','Mulakan dengan dua mata pelajaran kegemaran untuk mencari bidang berkaitan.',"好きな科目を二つ挙げ、関連する専攻を探してみましょう。")
 ][s.major];
 const where=s.local?t('优先查赴日前录取和线上选拔。逐项确认外部考试、校内笔试、面试能否在马来西亚完成。','Look for pre-arrival admission or online selection. Verify whether each external test, university exam and interview can be completed from Malaysia.','Cari pilihan kemasukan sebelum ke Jepun atau pemilihan dalam talian. Sahkan sama ada ujian luar, ujian universiti dan temu duga boleh dibuat dari Malaysia.',"渡日前入学許可やオンライン選考のある大学を優先して調べましょう。外部試験、大学独自の筆記試験、面接をそれぞれマレーシアで受けられるか確認してください。"):t('把外部考试、校内笔试和面试分开标注地点。需要赴日时，预留交通和住宿时间。','Mark the location of every external exam, faculty test and interview. If travel is needed, plan time for transport and accommodation.','Tandakan lokasi setiap ujian luar, ujian universiti dan temu duga. Jika perlu ke Jepun, rancang perjalanan dan penginapan.',"外部試験、大学独自の筆記試験、面接の会場を分けて書き出しましょう。渡日が必要な場合は、移動と宿泊も含めて日程を組みます。");
 return [[t('核对申请资格','Check qualifications','Semak syarat kemasukan',"出願資格を確認する"),consider.join(t('',' ',' ',""))],[t('确定准备科目','Choose what to prepare','Tentukan subjek persediaan',"準備する科目を決める"),academic+t('',' ',' ',"")+subject],[t('确认考试地点','Check exam locations','Semak lokasi ujian',"試験会場を確認する"),where]]
}
function composeMessage(c,s){
 const t=c.t;
 const subjects=s.bg.length?s.bg.map(i=>c.backgrounds[i]).join(' / '):c.backgrounds[7];
 const first=[
  t('老师好，我是准备赴日读本科的学生。','Hello, I’m a student considering an undergraduate degree in Japan.','Salam sejahtera, saya pelajar yang berminat untuk melanjutkan pengajian ijazah di Jepun.',"はじめまして。日本の大学への進学を考えており、受験準備について相談させてください。"),
  t('老师好，我想为孩子了解赴日读本科的安排。','Hello, I’m a parent exploring undergraduate study in Japan for my child.','Salam sejahtera, saya ingin mengetahui pilihan pengajian ijazah di Jepun untuk anak saya.',"はじめまして。保護者の立場から、子どもの日本留学についてご相談したく、ご連絡しました。"),
  t('您好，我是学校老师，想了解学生从马来西亚申请日本大学的事。','Hello, I’m a teacher looking into Japanese university options for our students in Malaysia.','Salam sejahtera, saya guru yang ingin mengetahui pilihan universiti Jepun untuk pelajar kami di Malaysia.',"はじめまして。学校の教員です。生徒がマレーシアから日本の大学に出願するにあたり、ご相談したいことがあります。")
 ][s.role];
 const q=[
  t('想请教该如何核对报考资格，以及怎样按专业筛选学校？','How should we check eligibility and shortlist universities by subject?','Bagaimanakah cara menyemak kelayakan dan menyenarai pendek universiti mengikut bidang?',"出願資格の確認方法と、希望する専攻に合わせた志望校の絞り方を教えていただけますか。"),
  t('想了解哪些英语授课项目可以考虑，现阶段该准备哪些成绩和材料？','Which English-taught programmes might be worth exploring, and what scores and documents should we prepare?','Program dalam bahasa Inggeris manakah yang sesuai diterokai? Apakah keputusan dan dokumen yang perlu disediakan?',"英語で学位を取得できる課程にはどのような選択肢がありますか。今から準備しておくとよい試験の成績や書類も教えてください。"),
  t('想请教日语与 EJU 各科如何安排学习顺序，直播课怎样进行？','In what order should we study Japanese and EJU subjects? How do the live lessons work?','Apakah susunan yang sesuai untuk belajar bahasa Jepun dan subjek EJU? Bagaimanakah kelas langsung dijalankan?',"日本語とEJUの各科目は、どの順番で勉強するとよいでしょうか。オンライン授業の進め方についても教えてください。"),
  t('想了解哪些报考步骤可以在马来西亚完成，哪些考试需要赴日？','Which steps can be taken in Malaysia, and which assessments require travel to Japan?','Langkah manakah yang boleh dibuat di Malaysia dan ujian manakah yang memerlukan perjalanan ke Jepun?',"出願から選考までのうち、どの手続きや試験をマレーシアで済ませることができますか。渡日が必要な試験についても教えてください。"),
  t('想了解开课时间、每周的课程安排和分阶段费用，方便的话请按马来西亚时间说明。','Could you share course start dates, weekly hours in Malaysian time and the fees for each stage?','Bolehkah saya tahu tarikh mula, jadual mingguan mengikut waktu Malaysia dan yuran bagi setiap peringkat?',"開講日、週ごとの時間割、段階ごとの受講料を教えていただけますか。授業の時間は、できればマレーシア時間でお知らせください。"),
  t('想了解贵塾的升学指导内容，以及如何向学校和家长介绍日本大学的申请方式。','Could you share your academic guidance approach and how to explain Japanese university applications to schools and families?','Bolehkah pihak tuan menerangkan pendekatan bimbingan dan cara memperkenalkan proses permohonan universiti Jepun kepada sekolah serta keluarga?',"貴塾での進学指導の内容と、日本の大学への出願方法を学校や保護者に説明する際のポイントを教えていただけますか。"),
  t('想请教目标学部的校内考和面试要怎么准备，有哪些练习方法？','What should we practise for faculty tests and interviews, and how can we prepare?','Bagaimanakah cara membuat persediaan dan latihan untuk ujian dan temu duga fakulti?',"志望学部の独自試験や面接に向けて、どのような準備や練習が効果的か教えていただけますか。")
 ][s.topic];
 const sep=t('，',', ',', ',"、");
 return [first,t('课程背景 · ','School background · ','Latar pendidikan · ',"課程・資格　")+subjects+(s.fromPlan&&s.stage!==null ? sep+c.stagesOpt[s.stage]:''),
 s.fromPlan&&s.focus!==null?t('意向授课语言 · ','Language preference · ','Pilihan bahasa · ',"希望する授業言語　")+c.focus[s.focus]:'',
 s.fromPlan&&s.major!==null?t('感兴趣的方向 · ','Field of interest · ','Bidang minat · ',"関心のある分野　")+c.majors[s.major]:'',
 s.fromPlan&&s.local&&s.topic!==3?t('希望优先了解能在马来西亚完成选拔的项目。','We would prefer to complete selection in Malaysia.','Kami mengutamakan proses pemilihan yang boleh diselesaikan di Malaysia.',"できれば、マレーシアで選考を終えられる課程を優先して検討したいです。"):'',
 q,t('谢谢老师！','Thank you.','Terima kasih.',"よろしくお願いいたします。")].filter(Boolean).join('\n');
}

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

const amberLetters={"zh":["在我自己的赴日留学经历中，由于当时对日本升学制度的了解不足，也缺乏获取信息的渠道，我曾因此耽误了整整一年的时间。","那时的我常常在想，如果马来西亚有一家真正了解日本升学制度、能够站在学生的角度提供专业指导的教育机构，或许我就能少走一些弯路，更早地实现自己的目标。","正是这段亲身经历，成为了我创立这家教育机构的初心。","我希望通过整合日本的教育资源，为学生提供更透明、准确且全面的升学信息，让每一位学生都能根据自己的能力、兴趣与未来规划，找到真正适合自己的升学道路。","教育的意义，不仅在于帮助学生进入理想的大学，更在于让他们拥有选择未来的能力。我希望没有任何一位学生，因为信息差而错失机会，也不希望他们因为缺乏正确的指导，而浪费宝贵的青春与时间。","我们无法替学生决定未来，但我们希望成为他们探索未来道路上值得信赖的引路人。"],"ja":["私自身、日本への留学を目指していた頃、日本の進学制度を十分に理解しておらず、必要な情報をどこで得られるのかも分かりませんでした。そのため、進学までに丸一年、余分に時間がかかってしまいました。","当時、よく考えていました。日本の進学制度に詳しく、学生の立場に立って専門的なアドバイスをしてくれる教育機関がマレーシアにあったなら、あれほど遠回りをせず、もっと早く目標をかなえられたかもしれない、と。","この経験が、私がこの塾を立ち上げた原点です。","日本の教育に関する資料や知見を集め、進学に必要な情報を、分かりやすく、正確に、幅広く届けたいと思っています。一人ひとりが自分の力や興味、将来の計画に照らして、本当に自分に合った進路を見つけられるように。","教育には、志望大学への合格を支えるとともに、自分の未来を自分で選ぶ力を育む役割があると考えています。情報が届かなかったために機会を逃したり、適切な助言を得られずにかけがえのない青春の時間を無駄にしたりする学生が、一人もいないようにしたいのです。","私たちが学生の未来を決めることはできません。自分の道を探すときに、安心して頼れる案内役でありたいと思っています。"],"en":["When I was preparing to study in Japan, I knew too little about how university admissions worked and had few ways to find the information I needed. It cost me a whole year.","Back then, I often wished there had been a place in Malaysia where someone who really understood the Japanese admissions system could guide me from a student’s point of view. I might have avoided a few wrong turns and reached my goal sooner.","That experience is what led me to start this school.","I want to bring together educational resources from Japan and make admissions information clearer, more accurate and more complete. Every student should be able to find a path that suits their abilities, interests and plans for the future.","Helping students enter the university they hope for is one part of education. What matters even more is giving them the ability to choose their own future. I hope no one misses an opportunity because they lacked information, or loses precious years of their youth because they could not find sound guidance.","We cannot decide our students’ futures for them. We hope to be guides they can trust as they explore the possibilities ahead."],"ms":["Semasa membuat persediaan untuk melanjutkan pelajaran ke Jepun, saya kurang memahami sistem kemasukan ke universiti di sana. Saya juga tidak tahu di mana hendak mencari maklumat yang diperlukan. Akibatnya, pengajian saya tertangguh selama setahun.","Ketika itu, saya sering terfikir, alangkah baiknya jika di Malaysia ada sebuah institusi pendidikan yang benar-benar memahami sistem kemasukan ke universiti di Jepun dan mampu memberikan bimbingan profesional dari sudut pandang pelajar. Mungkin saya dapat mengelakkan beberapa kesilapan dan mencapai matlamat lebih awal.","Pengalaman itulah yang mendorong saya menubuhkan institusi pendidikan ini.","Saya mahu menghimpunkan sumber pendidikan dari Jepun supaya maklumat tentang peluang pengajian lebih telus, tepat dan menyeluruh. Harapan saya agar setiap pelajar dapat menemukan laluan yang benar-benar sesuai dengan kebolehan, minat dan rancangan masa hadapan mereka.","Pendidikan membantu pelajar memasuki universiti impian mereka. Lebih penting lagi, pendidikan membolehkan mereka memilih masa hadapan sendiri. Saya berharap tiada pelajar yang terlepas peluang kerana tidak mendapat maklumat, atau membazirkan masa muda yang berharga kerana tidak mendapat bimbingan yang tepat.","Kami tidak boleh menentukan masa hadapan pelajar bagi pihak mereka. Kami berharap dapat menjadi pembimbing yang boleh dipercayai sepanjang mereka meneroka haluan hidup sendiri."]};
function nzLetter(c,lang){
 const {t}=c;
 const title=t('创始人寄语','A letter from our founder','Surat daripada pengasas','創立者からの手紙');
 const original=t('中文原文','Read the original in Chinese','Baca teks asal dalam bahasa Cina','中国語の原文を読む');
 return `<section class="nz-stationery" id="founder" aria-labelledby="nz-heading">
  ${nzEditions(1,lang,'letter')}
  <div class="shell nz-paper">
   <div class="nz-aside">
    <div class="nz-seal" aria-hidden="true">${logoArt}<span>Nozoshima</span></div>
    <h2 id="nz-heading">${title}</h2>
    <span class="nz-byline" lang="en">Amber</span>
   </div>
   <div class="nz-body">
    ${amberLetters[lang].map(s=>'<p>'+safe(s)+'</p>').join('')}
    <div class="nz-sign">${lang!=='zh'?`<a href="zh.html#founder" hreflang="zh-Hans" lang="${lang}">${original}</a>`:''}<span lang="en">Amber</span></div>
   </div>
  </div>
 </section>`
}

// Give short Japanese headings a break at a natural phrase boundary.
// Inline boxes can wrap internally at high zoom if a phrase itself is wider than the container.
const jpPhrases=new Map([
 "海を越えて|つながる進学塾",
 "英語で学ぶ？ |日本語で学ぶ？",
 "日本で、|何を学びたいですか？",
 "出願前に|確かめたい|3つのこと",
 "生徒・保護者の方|からのご質問",
 "今の学歴で|出願できますか？",
 "クアラルンプールで|EJUを受けられますか？",
 "受験のために日本へ|行く必要はありますか？",
 "日本語が初めてでも、|準備を始められますか？",
 "SPMやIGCSEだけで、|大学に直接出願できますか？",
 "すべての試験を|マレーシアで|受けられますか？",
 "先に日本の日本語学校に|通う必要はありますか？",
 "初めての相談に|必要なものは？",
 "英語学位課程への|出願対策",
 "基礎日本語と|EJU日本語",
 "EJU対策|（文系・理系）",
 "大学独自の試験・|面接対策",
 "履修中・修了済みの|課程は？",
 "大学では|何語で学びたいですか？",
 "興味のある分野は|何ですか？",
 "今通っている学校から、|日本の大学を目指すには？",
 "同じ大学でも、|学部によって|異なることがあります。",
 "小学校から卒業までの学歴を、|順に書き出しましょう。",
 "はい。2027年の日本国外の|実施都市に、|クアラルンプールが|含まれています。"
].map(s=>[s.replaceAll('|',''),s.split('|')]));
function displayTitle(c,text){
 const parts=c.lang==='ja'&&jpPhrases.get(text);
 if(!parts)return safe(text);
 return parts.map(value=>'<span class="jp-unit">'+safe(value.trim())+'</span>'+(value.endsWith(' ')?' ':'')).join('<wbr>');
}
function sourceTitle(id,lang){
 return lang==='ja'?(sourceTitlesJA[id]||japaneseSources[id]?.[0]||sources[id][0]):sources[id][0]
}


/* The same renderer powers both local single-file and split-resource builds. */
function safe(s) {return String(s).replace(/[&<>"']/g,a=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[a]))}
const two=i=>String(i).padStart(2,'0');
function icon(kind,cls='') {
 const paths={
  go:'<path d="M3 12h17m-6.5-6.5L20 12l-6.5 6.5"/>',
  ext:'<path d="M5.5 18.5l13-13M6 5.5h12.5V18"/>',
  drop:'<path d="m5 8 7 7 7-7"/>', expand:'<path d="M4.5 12h15M12 4.5v15"/>',
  menu:'<path d="M2.5 6.3h19M2.5 12h19M2.5 17.7h19"/>',
  world:'<circle cx="12" cy="12" r="9.2"/><path d="M3 12h18M12 2.8c-5 5-5 13.4 0 18.4m0-18.4c5 5 5 13.4 0 18.4"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>', check:'<path d="m4 12 5.5 5.5L20 6.5"/>',
  print:'<path d="M6 8V3h12v5M6 17H3V8h18v9h-3m-12-3h12v7H6zM17 11h1"/>',
  download:'<path d="M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="1.8"/><path d="M16 5V3H3v13h2"/>',
  chat:'<path d="M4 16.5c-1.6-1.7-2.1-3.7-2-5.6.1-4.4 4.4-8 10-8s10 3.6 10 8-4.1 8.3-10 8.3c-1.6 0-3-.3-4.2-.8L3 21Z"/><path d="M7.5 11h.1m4.3 0h.1m4.3 0h.1" stroke-width="2.4"/>',
  pencil:'<path d="m15 5 4 4M3 21l1-5L17.7 2.3l4 4L8 20l-5 1Zm1-5 4 4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  book:'<path d="M12 6C9 4 5 4 2 4v14c4 0 8 1 10 2 2-1 6-2 10-2V4c-3 0-7 0-10 2v14"/>',
  mail:'<path d="M2 5h20v14H2zm0 0 10 8L22 5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',
  mark:'<path d="M19.5 9c0 5-7.5 12-7.5 12S4.5 14 4.5 9a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="9" r="2.5"/>'
 }
 return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[kind]||''}</svg>`;
}
function brand(c){
 return `<a class="brand" href="#home" aria-label="${c.t('望屿承学','Nozoshima (望屿承学)','Nozoshima (望屿承学)',"望屿承学")} · ${c.home}">${logoArt}<span class="wordmark" lang="zh-Hans"><b>望屿承学</b><small lang="en">Nozoshima</small></span></a>`;
}
function anchorList(c,first=false){
 const pairs=first? [[ 'home', c.t('首页','Home','Utama',"ホーム")],...c.nav]:c.nav;
 return pairs.map(([id,title])=>`<a href="#${id}" data-nav="${id}"${id==='home'?' aria-current="location"':''}>${title}</a>`).join('');
}
function link(url,text,kind='ext',cls='fine-link'){
 return `<a class="${cls}" href="${safe(url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${safe(text)} ${icon(kind)}</a>`
}
function source(id,label,lang){
 const ref=lang==='ja'&&japaneseSources[id]||sources[id];
 const name=sourceTitle(id,lang);
 return link(ref[1],label||name);
}
function inkButton(action,title,cls='btn',ico='go',extra=''){
 const isAnchor=action.startsWith('#');
 return `<${isAnchor?'a':'button'} class="${cls}" ${isAnchor?'href="'+action+'"':'type="button" data-act="'+action+'"'} ${extra}><span>${title}</span>${ico?icon(ico):''}</${isAnchor?'a':'button'}>`;
}
function overline(s,label=''){
 return `<div class="overline"><i></i>${s}${label?'<span>'+label+'</span>':''}</div>`
}
function photo(name,alt,classes='',size=''){
 return `<img class="photo ${classes}" src="${imageURL(name)}" alt="${safe(alt)}" loading="lazy" decoding="async" ${size}>`;
}
function spot(n){
 return `<span class="spot spot-${n}" aria-hidden="true"></span>`;
}
function heroCopy(c,n,lang){
 const item=c.slides[n],lookup={plan:c.find,'#courses':c.courseLink,'#guide':c.guideCTA,'#about':c.nav[0][1]};
 let title2=safe(item.b);
 if(n===0){
   const mark=({ja:'日本の大学',zh:'日本大学',en:'Japan',ms:'Jepun'})[lang];
   title2=title2.replace(mark,`<span class="painted">${mark}<svg viewBox="0 0 259 16" preserveAspectRatio="none" aria-hidden="true"><path d="M4 11Q110-2 254 8.5C257 9 256 12 254 12Q133 5 6 15Z" fill="#dda16a"/><path d="M1.5 12.2C51 6.9 160 2.6 257 8.1" stroke="#c9814b" stroke-width="1.1" fill="none"/></svg></span>`);
 }
 return `<div class="slide-text s-${n}">
  <div class="kicker"><span class="dashsun" aria-hidden="true"></span>${c.intro}</div>
  <h1 id="main-title"><span>${item.a}</span><span>${title2}</span></h1>
  <p>${safe(item.blurb).split('\\n').join('<br>')}</p>
  <div class="action-row">${inkButton(item.action,lookup[item.action],'btn hero-btn')}${inkButton(item.secondary,lookup[item.secondary],'text-btn under','go')}</div></div>`;
}
function frame(c,lang,n=0){
 const {t}=c;
 const nav=anchorList(c,true);
 return `<a href="#main" class="skip">${c.skip}</a>
 <div id="home"></div>${nzEditions(1,lang)}
 <header id="masthead" class="masthead">
  <div class="nav-wrap">
   ${brand(c)}
   <nav class="nav-desktop" aria-label="${c.menu}">${nav}</nav>
   <div class="head-controls">
    <div class="lang-control">
     <button type="button" class="lang-btn" data-act="language" aria-label="${c.language} · ${settings.languages[lang]}" aria-expanded="false" aria-controls="languages">${icon('world')}<span>${({ja:'日本語',zh:'中文',en:'EN',ms:'BM'})[lang]}</span>${icon('drop')}</button>
     <div id="languages" class="switch-list" hidden>${Object.entries(settings.languages).map(([code,label])=>`<button data-act="change" data-lang="${code}" type="button" lang="${code==='zh'?'zh-Hans':code}" aria-pressed="${lang===code}">${label}${code===lang?icon('check'):''}</button>`).join('')}</div>
    </div>
    ${inkButton('ask',c.talk,'btn contact-head','ext')}
    <button type="button" class="nav-mobile-btn" data-act="menu" aria-controls="mobile-menu" aria-expanded="false" aria-label="${c.menu}">${icon('menu')}${icon('close')}</button>
   </div>
  </div>
  <nav id="mobile-menu" aria-label="${c.menu}" hidden>${nav}${inkButton('ask',c.talk,'btn','ext')}</nav>
 </header>
 <main id="main" tabindex="-1">
  <section id="cover" class="cover" aria-label="${c.heroName}" data-slide="${n}">
   <div class="panorama">
    ${['sea','window','campus'].map((name,j)=>`<img class="scenery ${j===n?'show':''}" width="1536" height="1024" src="${imageURL(name)}" alt="${safe(c.slides[j].alt)}" aria-hidden="${j!==n}" fetchpriority="${j===n?'high':'low'}" draggable="false">`).join('')}
   </div>
   <div class="hero-container">
    <div id="cover-copy" aria-live="polite" aria-atomic="true">${heroCopy(c,n,lang)}</div>
    <div class="turn-page">
      <button type="button" data-act="prev" aria-label="${c.prev}">${icon('go','back')}</button>
      <span class="count"><span id="now">${two(n+1)}</span><i><b style="--p:${n}"></b></i><span>03</span></span>
      <button type="button" data-act="next" aria-label="${c.next}">${icon('go')}</button>
    </div>
   </div>
  </section>
  <div class="quick-wrap"><nav class="quick shell" aria-label="${c.t('常用入口','Quick links','Pautan pantas',"よく使うメニュー")}">${c.shortcuts.map(([title,desc,href],i)=>`<a href="${href}">${spot(i)}<span class="quick-text"><b>${title}</b><small>${desc}</small></span>${icon('go')}</a>`).join('')}</nav></div>
  <section id="about" class="shell page-break split about">
    <div class="notebook">${photo('notebook',c.noteAlt,'', 'width="1040" height="780"')}</div>
    <div class="about-text">
     ${overline(c.nav[0][1],'About')}
     <h2>${displayTitle(c,c.aboutTitle)}</h2>
     ${c.about.map(p=>'<p>'+(lang==='ja'?safe(p).replaceAll('望屿承学','<span lang="zh-Hans" class="jp-brand">望屿承学</span>'):p)+'</p>').join('')}
     <a class="nz-invite" href="#founder">${t('读 Amber 的创始人寄语','Read a letter from Amber, our founder','Baca surat daripada Amber, pengasas kami','創立者 Amber の手紙を読む')} ${icon('go')}</a>
     <button type="button" class="person" data-act="profile">
      <span class="avatar">${photo('panda','')}</span><span><b>${c.profileLink}</b><small>${c.profileRole} · ${t('早稻田大学理工科毕业','Waseda University','Universiti Waseda',"早稲田大学理工系学部卒")}</small></span>${icon('go')}
     </button>
    </div>
  </section>
  ${nzLetter(c,lang)}
  <section id="routes" class="routes page-break">
   <div class="shell">
    <div class="centered">${overline(c.nav[1][1],'Pathways')}<h2>${displayTitle(c,c.routesTitle)}</h2><p>${c.routeIntro}</p></div>
    <div class="path-grid">${c.paths.map((p,i)=>`<article class="route route-${i}">
      <header><span class="roman">${i?'B':'A'}</span><h3>${p.title}</h3></header>
      <dl>${p.body.map((p,j)=>`<div><dt>${c.routeHead[j]}</dt><dd>${p}</dd></div>`).join('')}</dl>
      ${inkButton(p.to,p.cta,'text-btn under')}
     </article>`).join('')}</div>
     <div class="route-check"><p>${displayTitle(c,c.planHint)}</p>${inkButton('plan',c.academic,'btn','go')}</div>
   </div>
  </section>
  <section id="courses" class="shell page-break split courses">
   <div class="course-intro">
    ${overline(c.nav[2][1],'Courses')}
    <h2>${displayTitle(c,c.courseTitle)}</h2><p>${c.courseIntro}</p>
    <div class="image-crop lesson-crop">${photo('window',c.slides[1].alt,'','width="1536" height="1024"')}</div>
    ${inkButton('schedule',c.courseStages,'text-btn under')}
   </div>
   <div class="lesson-list fold-list">${c.courses.map((k,i)=>`<details class="lesson" id="course-${k.id}" ${i===0?'open':''}>
    <summary><span class="num">${two(i+1)}</span><h3>${displayTitle(c,k.name)}</h3><span class="plus"></span></summary>
    <div class="lesson-desc"><div class="suitable"><b>${c.beforeLesson}</b> ${k.who}</div><p>${k.body}</p>
     <button type="button" class="try" data-act="example" data-n="${i}">${icon('pencil')}${c.try} ${icon('go')}</button>
    </div></details>`).join('')}
   </div>
  </section>
  <section id="guide" class="page-break guide">
   <div class="shell">
    <div class="guide-head"> <div>${overline(c.nav[3][1],'Field notes')}<h2>${displayTitle(c,c.guideTitle)}</h2></div><span class="asof">${c.checked}</span></div>
    <div class="journal">
    ${c.articles.map((a,i)=>`<button class="journal-item" type="button" data-act="article" data-n="${i}">
     <span class="notehead"><span class="tabnum">${lang==='ja'?'受験ノート':'Note'} &nbsp;${two(i+1)}</span>${icon('ext')}</span>
     <strong>${displayTitle(c,a.title)}</strong><span>${a.sub}</span>
     </button>`).join('')}
    </div>
    <p class="mininote">${c.localRule}</p>
    </div>
  </section>
  <section id="faq" class="shell page-break split faq">
    <div class="faq-intro">${overline(c.nav[4][1],'FAQ')}<h2>${displayTitle(c,c.faqTitle)}</h2>
    <div class="faq-art">${photo('panda',c.profileAlt,'','width="730" height="730"')}</div></div>
    <div class="faqlist fold-list">${c.faq.map(([q,answer,k])=>`<details>
     <summary><span class="q">Q.</span><h3>${displayTitle(c,q)}</h3><span class="plus"></span></summary>
     <div class="faq-answer"><p>${answer}</p>${typeof k==='number'?inkButton('article',c.guideCTA,'text-btn','go','data-n="'+k+'"'):['ask','fees'].includes(k)?inkButton('ask',c.ctaButton,'text-btn','go',k==='fees'?'data-topic="4"':''):source(k,undefined,lang)}</div>
     </details>`).join('')}</div>
  </section>
  <section id="contact" class="contact centered">
   <div class="contact-copy">${overline(c.talk,'Contact')}<h2>${displayTitle(c,c.cta)}</h2><p>${c.ctaText}</p>${inkButton('ask',c.ctaButton,'btn','ext')}</div>
   ${photo('crossing','','coast','width="2040" height="680"')}
  </section>
 </main>
 <footer>
  <div class="nav-wrap"><div class="foot-row">${brand(c)}
   <nav class="footnav">${anchorList(c)}</nav><a class="return" href="#home" aria-label="${c.top}">${icon('go','up')}</a></div>
   <div class="legal"><span>© 2026 ${c.credit}</span><button data-act="privacy" type="button">${c.privacy}</button></div>
  </div>
 ${nzEnd(lang)}</footer>
 <dialog id="popup" aria-labelledby="dialog-title"><div class="dialog-wrapper">
   <button type="button" data-act="close" class="x" aria-label="${c.close}">${icon('close')}</button>
   <div id="inside"></div><div id="guard" hidden></div>
 </div></dialog><div id="sheet" aria-hidden="true"></div>`;
}

function defaultPlan(){ return {bg:[],fromPlan:false,userTopic:false,stage:null,focus:null,major:null,local:false,role:0,topic:0};}
function choices(labels,key,value,kind='radio',cols=2){
 return `<div class="pick-group cols-${cols}">${labels.map((text,i)=>{
  const checked=kind==='checkbox'?value.includes(i):value===i;
  return `<label class="pick"><input type="${kind}" name="${key}" value="${i}" data-bind="${key}" ${checked?'checked':''}><span class="pick-mark">${icon('check')}</span><span>${text}</span></label>`
 }).join('')}</div>`
}
function field(title,control){return `<fieldset><legend>${title}</legend>${control}</fieldset>`}
function choose(label,key,options,current){
 return `<label class="select"><span>${label}</span><span class="select-in"><select name="${key}" data-bind="${key}">${options.map((item,i)=>`<option value="${i}" ${i===current?'selected':''}>${item}</option>`).join('')}</select>${icon('drop')}</span></label>`;
}
function tick(text,key,checked){
 return `<label class="tick"><input type="checkbox" name="${key}" data-bind="${key}" ${checked?'checked':''}><span class="pick-mark">${icon('check')}</span><span>${text}</span></label>`
}
function inquiryStatus(c){
 return contacts(c)?c.publicContact:c.waiting
}
function summarize(c,s,showSchool=true){
 return [showSchool?s.bg.map(i=>c.backgrounds[i]).join(' / '):'',c.stagesOpt[s.stage],c.focus[s.focus],c.majors[s.major],s.local?c.localShort:''].filter(Boolean).join(' · ');
}
function contacts(c){
 let result='';
 if (/^[1-9]\d{6,14}$/.test(settings.whatsapp))result+=inkButton('whatsapp',c.whatsapp,'btn','ext');
 if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(settings.email))result+=inkButton('email',c.email,'btn','ext');
 return result?'<div class="d-row">'+result+'</div>':'';
}
function dialogue(c,s,kind,index=0,draft=''){
 const t=c.t;
 const caption=(l,title)=>`${overline(l)}<h2 id="dialog-title" tabindex="-1">${displayTitle(c,title)}</h2>`;
 const footnote=text=>`<p class="caution">${text}</p>`;
 const plain=(a,b,i='go')=>inkButton(a,b,'text-btn',i);
 const row=(...cols)=>`<div class="d-row">${cols.join('')}</div>`;
 const message='<p id="status" class="status" role="status" aria-live="polite"></p>';
 const footActions=(topic)=>row(inkButton('ask',c.ctaButton,'btn','ext','data-topic="'+topic+'"'));
 const printAndSave=()=>row(inkButton('download',c.download,'utility','download'),inkButton('print',c.print,'utility','print'),inkButton('reset',c.reset,'utility quiet-reset',null));
 let markup='';
 if(kind==='profile'){
  markup=`<div class="bio">
  <div>${caption(c.profileRole,c.profileTitle)}<p>${t('在日本教升学，从 2011 年开始。','Helping students prepare in Japan since 2011.','Membimbing pelajar di Jepun sejak 2011.',"2011年から、日本で進学指導に携わってきました。")}</p></div>${photo('panda',c.profileAlt)}</div>
  ${c.profile.map(p=>'<p>'+p+'</p>').join('')}
  ${footnote(t('151 所指查阅招生资料的院校数量，统计于 2026 年 11 月。','151 is the number of universities studied in the admissions review in November 2026.','151 merujuk kepada bilangan universiti dalam kajian kemasukan pada November 2026.',"151校は、2026年11月時点で入試資料を調べた大学の数です。"))}
  ${row(inkButton('#courses',c.courseLink),plain('ask',c.ctaButton))}`
 } else if(kind==='article'){
  const a=c.articles[index];
  markup=`${caption((c.lang==='ja'?'受験ノート ':'Note ')+two(index+1)+'　/　'+c.nav[3][1],a.title)}
  <p class="date-line">${c.checked}</p><h3 class="lead-in">${displayTitle(c,a.head)}</h3>
  <p>${a.intro}</p>
  <div class="reading">${a.rows.map(([title,desc,key])=>`<article><h4>${title}</h4><p>${desc}</p>${key?source(key,c.official+' · '+sourceTitle(key,c.lang),c.lang):''}</article>`).join('')}</div>
  <div class="sources">${a.links.map(([key,label])=>source(key,label,c.lang)).join('')}</div>${footnote(c.localRule)}
  ${row(inkButton(index===0?'plan':'ask',index===0?c.academic:c.ctaButton,'btn','go','data-topic="'+(index===1?2:3)+'"'),inkButton('article',c.nextArticle,'text-btn','go','data-n="'+((index+1)%3)+'"'))}`
 } else if(kind==='schedule'){
  markup=`${caption(c.nav[2][1],c.stepsHead)}${footnote(c.stageNote)}
   <ol class="number-list">${c.stages.map(([title,text],i)=>`<li><b>${two(i+1)}</b><div><h4>${title}</h4><p>${text}</p></div></li>`).join('')}</ol>${footActions(4)}`
 } else if(kind==='example'){
   const k=c.courses[index];
   markup=`${caption(c.lesson+' '+two(index+1),k.name)}
   <div class="exercise"><span class="q">Q.</span><p>${k.question}</p></div>
   <details class="answer"><summary><h3>${c.show}</h3><span class="plus"></span></summary><div class="coaching">${photo('panda','')}<p>${k.answer}</p></div></details>
   ${footActions([1,2,2,6][index])}`
 } else if(kind==='privacy'){
   markup=`${caption('望屿承学 · v'+settings.version,c.privacy)}<p>${c.privacyBody}</p><p>${c.artNote}</p>
   <h3 class="lead-in">${c.moreSource}</h3>${footnote(c.checked)}
   <div class="sources">${[
    ['rules',t('日本本科入学资格','University eligibility','Kelayakan universiti',"日本の大学の入学資格")],['local',t('马来西亚常见学历','Malaysian qualifications','Kelayakan Malaysia',"マレーシアの主な資格（英語）")],
    ['degree',t('本科英语项目','Degrees in English','Ijazah dalam bahasa Inggeris',"英語で学位を取得できる課程")],['eju','JASSO · EJU 2027'],
    ['before',t('赴日前录取','Pre-arrival admission','Kemasukan sebelum ke Jepun',"渡日前入学許可")],['beforelist',t('JASSO · 按校查阅','JASSO university list','Senarai universiti JASSO',"JASSO　渡日前入学許可校リスト")],
    ['wasedaEn','Waseda · English-based degrees'],['waseda','Waseda · 2027 (PDF)'],['wasedaComm',t('早稻田商学部 · 2026 年度起 (PDF)','Waseda · Commerce from 2026 (PDF)','Waseda · Perdagangan mulai 2026 (PDF)',"早稲田大学商学部　2026年度以降の選考方法（PDF）")],['ritsu','Ritsumeikan · 2027'],['apu','APU · 2027 (PDF)']
   ].map(([k,l])=>source(k,c.lang==='ja'&&sourceTitlesJA[k]&&k!=='wasedaComm'?sourceTitlesJA[k]:l,c.lang)).join('')}</div>
   ${footnote('Noto Serif JP・Noto Sans JP・Noto Serif SC・Noto Sans SC / SIL Open Font License 1.1')}`
 } else if(kind==='plan'){
   const controls=[
    ()=>field(c.askBg,choices(c.backgrounds,'bg',s.bg,'checkbox'))+field(c.stageLabel,choices(c.stagesOpt,'stage',s.stage,'radio',3)),
    ()=>field(c.questions[1],choices(c.focus,'focus',s.focus,'radio',1))+tick(c.pref,'local',s.local),
    ()=>field(c.questions[2],choices(c.majors,'major',s.major,'radio',1))
   ];
   markup=`<div class="stepper" role="group" aria-label="${c.step} ${index+1} / 3"><span>${c.planTitle}</span><span class="stepdots">${[0,1,2].map(i=>'<i class="'+(i<=index?'done':'')+'"></i>').join('')}</span><span>${two(index+1)} / 03</span></div>
   <h2 id="dialog-title" tabindex="-1">${displayTitle(c,c.questions[index])}</h2><p class="hint">${c.hints[index]}</p>
   <div class="choices step-${index+1}">${controls[index]()}</div>${message}
   ${index?'':'<div class="small-note">'+c.dataNote+'</div>'}
   <div class="d-row next-row">${index?inkButton('prevstep',c.back,'text-btn','go'):'<span class="quiet">'+c.dataNote+'</span>'}
   ${inkButton('nextstep',index<2?c.proceed:c.result)}</div>`
 } else if(kind==='result'){
   const list=planResult(c,s);
   markup=`${caption(c.planTitle,c.nextCheck)}
   <p class="chosen">${summarize(c,s)}</p>
   <ol class="number-list">${list.map(([title,text],i)=>`<li><b>${two(i+1)}</b><div><h4>${title}</h4><p>${text}</p></div></li>`).join('')}</ol>${footnote(c.caution)}
   ${row(inkButton('ask',c.openTalk,'btn','go','data-plan="1"'),plain('editplan',c.revise,'pencil'))}
   ${printAndSave()}${message}`;
 } else if(kind==='ask'){
   markup=`${caption(c.talk,c.askTitle)}<p class="hint">${c.localOnly}</p>
   <div class="choices">${field(c.caller,choices(c.roles,'role',s.role,'radio',3))}
   ${field(c.askBg,choices(c.backgrounds,'bg',s.bg,'checkbox'))}
   ${choose(c.askTopic,'topic',c.topics,s.topic)}
   ${s.fromPlan?`<div class="prior">${c.endNote} · ${summarize(c,s,false)} ${plain('editplan',c.revise,'pencil')}</div>`:''}</div>
   ${message}${row(inkButton('draft',c.makeDraft),draft?plain('resume',c.resume,'pencil'):'',inkButton('reset',c.reset,'utility quiet-reset',null))}${footnote(inquiryStatus(c))}`
 } else if(kind==='draft'){
   markup=`${caption(c.talk,c.askTitle)}
    <label class="message-box">${c.draftLabel}<textarea id="draft" rows="7" maxlength="1800" autocomplete="off" spellcheck="false">${safe(draft)}</textarea></label>
    ${footnote(inquiryStatus(c))}${contacts(c)}${message}
    ${row(inkButton('copy',c.copy,'btn','copy'),plain('editask',c.aiEdit,'pencil'))}
    ${printAndSave()}${footnote(c.temporary)}`
 }
 return markup;
}
function sheetData(c,s,kind){
 const q=kind==='result';
 const heading=q?c.planTitle:c.askTitle;
 const lines=q?[summarize(c,s),...planResult(c,s).flatMap(([h,p],i)=>[two(i+1)+'   '+h,p]),c.caution]:[document.getElementById('draft').value.trim()];
 return {heading,lines};
}

/* Browser front end. No storage, telemetry, remote APIs or outgoing form submissions. */
const $=(q,p=document)=>p.querySelector(q), $$=(q,p=document)=>Array.from(p.querySelectorAll(q));
let lang=document.documentElement.lang.split('-')[0], c=language(lang), pageIndex=0;
const root=$('#root');
let plan=defaultPlan(), current={kind:'',index:0},selectedSection='home',openFocus=null,queue=0,startTouch=null;
const dialog=()=>$('#popup');
let savedDraft=null, pending=null, backdropStart=false, deferAnchor='', behindDialog=0;
const cloneChoices=s=>({...s,bg:[...s.bg]});
function protect(action,replace=false){
 if(!savedDraft||savedDraft.value===savedDraft.original){action();return}
 const guard=$('#guard'), d=dialog();
 pending={action,focus:document.activeElement,scroll:d.scrollTop};
 guard.innerHTML=`<h2 id="guard-title" tabindex="-1">${replace?c.renew:c.discard}</h2>
 <div class="d-row">${inkButton('keep',c.keep,'btn',null)}${inkButton('allow',replace?c.replace:c.leave,'utility',null)}</div>`;
 $('#inside').hidden=true;guard.hidden=false;d.setAttribute('aria-labelledby','guard-title');
 d.scrollTop=0;$('#guard-title').focus({preventScroll:true});
}
function answerGuard(ok){
 if(!pending)return;
 const {action,focus,scroll}=pending;pending=null;
 const guard=$('#guard'), d=dialog();
 guard.hidden=true;guard.replaceChildren();$('#inside').hidden=false;
 d.setAttribute('aria-labelledby','dialog-title');
 if(ok){savedDraft=null;action();return}
 d.scrollTop=scroll;
 if(focus?.isConnected&&focus.getClientRects().length)focus.focus({preventScroll:true});
 else $('#dialog-title').focus({preventScroll:true})
}
function draftMessage(){
 const next=composeMessage(c,plan);
 if(savedDraft&&savedDraft.original===next){
   savedDraft.choices=cloneChoices(plan);pop('draft',0,savedDraft.value);return
 }
 protect(()=>{
   savedDraft={original:next,value:next,choices:cloneChoices(plan)};
   pop('draft',0,next)
 },true)
}
const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function setOpen(name,on){
 const button=$('[data-act="'+name+'"]'),target=document.getElementById(button.getAttribute('aria-controls'));
 button.setAttribute('aria-expanded',String(on));target.hidden=!on;
}
function closeMenus(){setOpen('menu',false);setOpen('language',false)}
function closePop(){
 if(pending){answerGuard(false);return}
 protect(()=>{
   const d=dialog();
   if(d.open)d.close();
   if(openFocus?.isConnected&&openFocus.getClientRects().length)openFocus.focus({preventScroll:true});
   openFocus=null;current={kind:'',index:0};savedDraft=null;plan=defaultPlan();
   $('#inside').replaceChildren();$('#sheet').replaceChildren();d.removeAttribute('data-kind');
   if(deferAnchor){const id=deferAnchor;deferAnchor='';visit(id,true)}
 })
}
function applyLanguage(code){
 if(!Object.prototype.hasOwnProperty.call(settings.languages,code))return;
 const oldLinks=$$('details').map((el,i)=>el.open?i:-1).filter(i=>i!==-1);
 const anchor=selectedSection,offset=document.getElementById(anchor)?.getBoundingClientRect().top??0;
 const atTop=window.scrollY<10;
 lang=code;c=language(lang);
 document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
 document.title=c.title;
 $('meta[name="description"]').content=c.desc;
 root.innerHTML=frame(c,lang,pageIndex);
 $$('details').forEach((el,i)=>{el.open=oldLinks.includes(i)});
 if(!document.getElementById('images')){
   const filename=languagePages[lang];
   const canon=$('link[rel=canonical]');if(canon)canon.setAttribute('href',filename);
   if(/^https?:$/.test(location.protocol))try{history.replaceState(null,'',filename+location.search+location.hash)}catch{}
 }
 selectedSection='';document.querySelector('.lang-btn').focus({preventScroll:true});
 if(atTop)window.scrollTo({top:0,behavior:'instant'});
 else if(document.getElementById(anchor))window.scrollBy({top:document.getElementById(anchor).getBoundingClientRect().top-offset,behavior:'instant'});
 activeNav()
}
function changeSlide(dir){
 pageIndex=(pageIndex+dir+3)%3;
 const cover=$('#cover');
 cover.dataset.slide=String(pageIndex);
 $$('.scenery').forEach((img,i)=>{img.classList.toggle('show',i===pageIndex);img.setAttribute('aria-hidden',String(i!==pageIndex))});
 $('#now').textContent=two(pageIndex+1);
 $('.count b').style.setProperty('--p',pageIndex);
 $('#cover-copy').innerHTML=heroCopy(c,pageIndex,lang);
 if(!reduced()&&$('.slide-text').animate)$('.slide-text').animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:330,easing:'ease-out'});
}
function activeNav(){
 queue=0;
 let id='home',threshold=$('#masthead').offsetHeight+Math.min(162,innerHeight*.25);
 for(const [name] of [c.nav[0],['founder'],...c.nav.slice(1)]){if(document.getElementById(name).getBoundingClientRect().top<=threshold)id=name}
 if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-10)id='faq';
 if(id===selectedSection)return;
 $$('[data-nav]').forEach(el=>{if(el.dataset.nav===(id==='founder'?'about':id))el.setAttribute('aria-current','location');else el.removeAttribute('aria-current')});
 selectedSection=id
}
function scheduleNav(){if(!queue)queue=requestAnimationFrame(activeNav)}
function visit(id,instant=false){
 const dest=document.getElementById(id);if(!dest)return;
 if(id.startsWith('course-')){
   $$('.lesson').forEach(d=>{d.open=d===dest});
 }
 const target=id==='home'?0:Math.max(0,Math.round(dest.getBoundingClientRect().top+scrollY-$('#masthead').offsetHeight- (id.startsWith('course-')?16:0)));
 if(id==='home')$('.brand').focus({preventScroll:true});
 else {
   const f=id.startsWith('course-')?$('summary',dest):$('h2',dest)||dest;
   if(!f.matches('summary'))f.setAttribute('tabindex','-1');
   f.focus({preventScroll:true})
 }
 window.scrollTo({top:target,behavior:(instant||reduced())?'instant':'smooth'});
 scheduleNav()
}
function pop(kind,index=0,priorDraft){
 const d=dialog();
 if(!d.open){
   behindDialog=scrollY;openFocus=document.activeElement;
   if(openFocus?.closest('#mobile-menu'))openFocus=$('.nav-mobile-btn')
 }
 const area=$('#inside');
 current={kind,index};
 d.dataset.kind=kind;
 area.innerHTML=dialogue(c,plan,kind,index,priorDraft);
 if(!d.open)d.showModal();
 d.scrollTop=0;$('#dialog-title').focus({preventScroll:true});
 if(!reduced()&&area.animate)area.animate([{opacity:.65,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:185,easing:'ease-out'});
}
function status(text,bad=false){
 const el=$('#status');
 if(el){el.textContent=text;el.classList.toggle('err',bad);if(text)el.scrollIntoView({block:'nearest',behavior:'instant'})}
}
function ensureDraft(){
 if(current.kind!=='draft'||$('#draft').value.trim())return true;
 status(c.noText,true);$('#draft').focus();return false
}
async function copyDraft(){
 if(!ensureDraft())return;
 const input=$('#draft');
 try{
  if(!navigator.clipboard?.writeText)throw Error();
  await navigator.clipboard.writeText(input.value);
  if(input.isConnected)status(c.copied);return
 }catch{}
 if(!input.isConnected)return;
 input.focus();input.select();input.setSelectionRange(0,input.value.length);
 let copied=false;try{copied=document.execCommand('copy')}catch{}
 status(copied?c.copied:c.copyFail,!copied)
}
function localSheet(print=false){
 if(!ensureDraft())return;
 const {heading,lines}=sheetData(c,plan,current.kind);
 if(print){
  fillSheet(heading,lines);window.print();return;
 }
 const text=[((lang==='zh'||lang==='ja')?'望屿承学':'Nozoshima (望屿承学)')+'　/　'+heading,...lines,...(current.kind==='result'?[c.checked]:[])].join('\r\n\r\n');
 const blob=new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'});
 const url=URL.createObjectURL(blob), a=document.createElement('a');
 a.download='望屿承学_'+heading+'.txt';a.href=url;dialog().append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),30000);status(c.downloadNote)
}
function fillSheet(heading,lines){
 const sheet=$('#sheet');sheet.replaceChildren();
 const make=(tag,text)=>{const p=document.createElement(tag);p.textContent=text;sheet.appendChild(p)};
 make('div','望屿承学  /  Nozoshima');make('h1',heading);
 lines.forEach(l=>make(/^\d\d   /.test(l)?'h3':'p',l));
 if(current.kind==='result')make('small',c.checked);
}
function setBound(input){
 let key=input.dataset.bind, v=Number(input.value);
 if(key==='bg'){
   let arr=plan.bg.filter(i=>i!==v);
   if(input.checked){
    if(v===7)arr=[];
    else arr=arr.filter(i=>i!==7);
    arr.push(v)
   }
   plan.bg=arr.sort((a,b)=>a-b);
   $$('[data-bind=bg]').forEach(node=>node.checked=plan.bg.includes(Number(node.value)));
 }else if(key==='local')plan.local=input.checked;
 else if(['major','stage','focus','role','topic'].includes(key)){
   plan[key]=v;if(key==='topic')plan.userTopic=true
 }
 const field=input.closest('fieldset');if(field)field.removeAttribute('aria-invalid');
 status('');
}
function nextStep(){
 const k=current.index;
 let missing='';
 if(k===0)missing=!plan.bg.length?'bg':plan.stage===null?'stage':'';
 if(k===1&&plan.focus===null)missing='focus';
 if(k===2&&plan.major===null)missing='major';
 if(missing){
   const title={bg:c.askBg,stage:c.stageLabel,major:c.questions[2],focus:c.questions[1]}[missing];
   status(title+' · '+c.invalid,true);
   const field=$('[data-bind="'+missing+'"]');field.closest('fieldset').setAttribute('aria-invalid','true');field.focus({preventScroll:true});
   field.closest('fieldset').scrollIntoView({block:'nearest',behavior:'instant'});
   return
 }
 if(k<2)pop('plan',k+1);else pop('result')
}
function doAction(act,btn){
 const n=Number(btn.dataset.n||0);
 switch(act){
  case 'prev':changeSlide(-1);break;
  case 'next':changeSlide(1);break;
  case 'change':applyLanguage(btn.dataset.lang);break;
  case 'profile':case 'privacy':case 'schedule':case 'example':case 'article':pop(act,n);break;
  case 'close':closePop();break;
  case 'allow':case 'keep':answerGuard(act==='allow');break;
  case 'plan':plan=defaultPlan();savedDraft=null;pop('plan',0);break;
  case 'editplan':pop('plan',0);break;
  case 'reset':protect(()=>{
    const resetKind=current.kind==='result'?'plan':'ask';
    plan=defaultPlan();savedDraft=null;pop(resetKind)
  });break;
  case 'prevstep':pop('plan',Math.max(0,current.index-1));break;
  case 'nextstep':nextStep();break;
  case 'ask':
    if(btn.dataset.plan==='1'&&current.kind==='result'){
      plan.fromPlan=true;if(!plan.userTopic)plan.topic=plan.local?3:(plan.focus===0?1:plan.focus===1?2:0)
    }else{
      plan=defaultPlan();savedDraft=null;plan.topic=Number(btn.dataset.topic||0);
    }
    pop('ask',0,!!savedDraft);break;
  case 'editask':pop('ask',0,!!savedDraft);break;
  case 'resume':
    if(savedDraft){plan=cloneChoices(savedDraft.choices);pop('draft',0,savedDraft.value)}
    break;
  case 'draft':
    if(!plan.bg.length){status(c.invalid,true);$('[data-bind=bg]').focus();break}
    draftMessage();break;
  case 'copy':copyDraft();break;
  case 'print':case 'download':localSheet(act==='print');break;
  case 'email':if(ensureDraft()&&settings.email)location.href='mailto:'+settings.email+'?subject='+encodeURIComponent(((lang==='zh'||lang==='ja')?'望屿承学':'Nozoshima')+' · '+c.talk)+'&body='+encodeURIComponent($('#draft').value);break;
  case 'whatsapp':if(ensureDraft()&&settings.whatsapp)window.open('https://wa.me/'+settings.whatsapp+'?text='+encodeURIComponent($('#draft').value),'_blank','noopener,noreferrer');break;
 }
}
function onBackdrop(event){
 const d=dialog();if(event.target!==d)return false;
 const r=d.getBoundingClientRect();
 return event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom
}
root.addEventListener('pointerdown',e=>{backdropStart=onBackdrop(e)});
root.addEventListener('pointercancel',()=>{backdropStart=false});
root.addEventListener('click',event=>{
 const backdropClick=backdropStart&&onBackdrop(event);backdropStart=false;
 const target=event.target;
 if(!(target instanceof Element))return;
 const button=target.closest('[data-act]'),act=button?.dataset.act;
 if(act==='menu'||act==='language'){
  const willOpen=button.getAttribute('aria-expanded')!=='true';
  closeMenus();setOpen(act,willOpen);return
 }
 const anchor=target.closest('a[href^="#"]');
 const menuToggle=target.closest('#mobile-menu');
 if(menuToggle&&button)$('.nav-mobile-btn').focus({preventScroll:true});
 if(!target.closest('.lang-control'))setOpen('language',false);
 if(!target.closest('#mobile-menu')||button||anchor)setOpen('menu',false);
 if(anchor&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!event.shiftKey){
  const id=anchor.getAttribute('href').slice(1);
  if(!document.getElementById(id))return;
  event.preventDefault();if(dialog().open)closePop();
  const next='#'+id;
  if(location.hash!==next)try{history.pushState(null,'',next)}catch{location.hash=next}
  visit(id);return
 }
 if(act){doAction(act,button);return}
 if(backdropClick)closePop()
});
root.addEventListener('change',e=>{if(e.target.matches('[data-bind]'))setBound(e.target)});
root.addEventListener('input',e=>{if(e.target.id==='draft'){if(savedDraft)savedDraft.value=e.target.value;status('')}});
root.addEventListener('cancel',e=>{
 if(e.target===dialog()&&e.cancelable){e.preventDefault();closePop()}
},true);
// A system close can bypass the cancellable request. Retain hand edits until a choice is made.
root.addEventListener('close',e=>{
 const d=dialog();
 if(e.target!==d||d.open||!current.kind)return;
 if(savedDraft&&savedDraft.value!==savedDraft.original){
   d.showModal();
   if(pending){$('#guard-title').focus({preventScroll:true});return}
 }
 closePop()
},true);
root.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&dialog().open&&!e.isComposing){
  e.preventDefault();if(!e.repeat)closePop();return
 }
 if(e.key==='Escape'&&!dialog().open){
  for(const act of ['menu','language']){
   const btn=$('[data-act="'+act+'"]');
   if(btn.getAttribute('aria-expanded')==='true'){setOpen(act,false);btn.focus();return}
  }
 }
 if(e.target.closest('.turn-page')&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();changeSlide(e.key==='ArrowRight'?1:-1)
 }
 if(e.target.closest('.lang-control')&&['ArrowUp','ArrowDown'].includes(e.key)){
  e.preventDefault();setOpen('language',true);
  const options=$$('#languages button'),j=options.indexOf(document.activeElement),dir=e.key==='ArrowUp'?-1:1;
  options[(j<0?(dir===1?0:options.length-1):(j+dir+options.length)%options.length)].focus()
 }
});
root.addEventListener('focusin',e=>{
 if(!e.target.closest('.lang-control'))setOpen('language',false);
 if(!e.target.closest('#mobile-menu,.nav-mobile-btn'))setOpen('menu',false);
});
root.addEventListener('touchstart',e=>{
 startTouch=e.target.closest('#cover')&&!e.target.closest('a,button')&&e.touches.length===1?
   [e.touches[0].clientX,e.touches[0].clientY]:null;
},{passive:true});
root.addEventListener('touchcancel',()=>{startTouch=null},{passive:true});
root.addEventListener('touchend',e=>{
 if(!startTouch||e.touches.length)return;
 const x=e.changedTouches[0].clientX-startTouch[0],y=e.changedTouches[0].clientY-startTouch[1];
 if(Math.abs(x)>58&&Math.abs(x)>2*Math.abs(y))changeSlide(x<0?1:-1);
 startTouch=null
},{passive:true});
window.addEventListener('scroll',scheduleNav,{passive:true});
window.addEventListener('resize',()=>{scheduleNav();if(innerWidth>1000)setOpen('menu',false)},{passive:true});
window.addEventListener('hashchange',()=>{
 const id=location.hash.slice(1)||'home';
 if(!dialog().open){visit(id,true);return}
 deferAnchor=id;
 if(!pending)closePop();
 if(dialog().open)window.scrollTo({top:behindDialog,behavior:'instant'})
});
window.addEventListener('beforeprint',()=>{
 if(dialog().open&&!pending&&['result','draft'].includes(current.kind)){
  const {heading,lines}=sheetData(c,plan,current.kind);fillSheet(heading,lines);
  document.body.classList.add('printing')
 }else document.body.classList.remove('printing')
});
window.addEventListener('afterprint',()=>{document.body.classList.remove('printing');$('#sheet').replaceChildren()});
if(location.hash)document.fonts.ready.then(()=>visit(location.hash.slice(1),true));
activeNav();

})();
