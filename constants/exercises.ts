export interface Exercise {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: "Kolay" | "Orta" | "Zor";
  steps: string[];
  warnings: string[];
  categoryId: string;
  imageDescription: string;
}

export interface ExerciseCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  color: string;
  exerciseCount: number;
}

export const categories: ExerciseCategory[] = [
  {
    id: "breathing",
    title: "Nefes Egzersizleri",
    subtitle: "Solunum kapasitesini artirin",
    icon: "wind",
    color: "#0D9F61",
    exerciseCount: 4,
  },
  {
    id: "warmup",
    title: "Isinma Hareketleri",
    subtitle: "Egzersize hazirlik",
    icon: "trending-up",
    color: "#3498DB",
    exerciseCount: 3,
  },
  {
    id: "strength",
    title: "Guc Egzersizleri",
    subtitle: "Kas gucunu gelistirin",
    icon: "activity",
    color: "#E85D4A",
    exerciseCount: 3,
  },
  {
    id: "stretching",
    title: "Esneme Hareketleri",
    subtitle: "Esnekliginizi artirin",
    icon: "maximize-2",
    color: "#9B59B6",
    exerciseCount: 3,
  },
  {
    id: "walking",
    title: "Yuruyus Programi",
    subtitle: "Dayaniklilik kazanin",
    icon: "navigation",
    color: "#F5A623",
    exerciseCount: 3,
  },
];

export const exercises: Exercise[] = [
  {
    id: "b1",
    title: "Dudak Buzme Nefesi",
    description:
      "Bu egzersiz nefes daralmasini azaltmaya yardimci olur. Burnunuzdan yavas yavas nefes alin, sonra dudaklarinizi buzup yavasca verin. Bu teknik akcigerlerinizde hava hapsolmasini onler.",
    duration: "5 dakika",
    difficulty: "Kolay",
    steps: [
      "Rahat bir pozisyonda oturun veya ayakta durun",
      "Agzinizi kapatin ve burnunuzdan 2 saniye nefes alin",
      "Dudaklarinizi mum uflercesine buzun",
      "Buzulmus dudaklarinizdan 4 saniye boyunca yavasca nefes verin",
      "Bu islemi 5-10 kez tekrarlayin",
      "Dinlenin ve tekrar baslatin",
    ],
    warnings: [
      "Bas donmesi hissederseniz egzersizi durdurun",
      "Zorlandiginizi hissederseniz mola verin",
      "Egzersiz sirasinda kendinizi zorlamayin",
    ],
    categoryId: "breathing",
    imageDescription: "Dudak buzme nefesi yapan kisi",
  },
  {
    id: "b2",
    title: "Diyafram Nefesi",
    description:
      "Diyafram nefesi, karin kaslarinizi kullanarak derin nefes almaniza yardimci olur. Bu egzersiz akcigerlerinizin alt bolumleri oksijenlendirmenizi saglar.",
    duration: "10 dakika",
    difficulty: "Orta",
    steps: [
      "Sirtustun bir pozisyonda yatin veya rahat bir sekilde oturun",
      "Bir elinizi gogusunuze, diger elinizi karnindiza koyun",
      "Burnunuzdan yavasca nefes alin, karnindizin sistigini hissedin",
      "Karniniz sisip inmelidir, gogusunuz sabit kalmalidir",
      "Buzulmus dudaklardan yavasca nefes verin",
      "10-15 kez tekrarlayin",
    ],
    warnings: [
      "Ilk birkac denemede yorgunluk hissedebilirsiniz",
      "Gogus agrisi hissederseniz derhal durdurun",
      "Doktorunuzun onerdigi sure boyunca uygulayin",
    ],
    categoryId: "breathing",
    imageDescription: "Diyafram nefesi",
  },
  {
    id: "b3",
    title: "Nefes Egzersizi - Oturarak",
    description:
      "Bu egzersizi bir sandalyede oturarak yapabilirsiniz. Egzersizi 5 dakika suresince yapmaniz tavsiye edilmektedir.",
    duration: "5 dakika",
    difficulty: "Kolay",
    steps: [
      "Sandalyeye dik bir sekilde oturun",
      "Omuzlarinizi geriye alin",
      "Burnunuzdan derin bir nefes alin (4 saniye)",
      "Nefesinizi 2 saniye tutun",
      "Agizdan yavasca nefes verin (6 saniye)",
      "5 dakika boyunca tekrarlayin",
    ],
    warnings: [
      "Basiniz donerse egzersizi bitiriniz",
      "Kendinizi iyi hissetmezseniz sonlandiriniz",
    ],
    categoryId: "breathing",
    imageDescription: "Oturarak nefes egzersizi",
  },
  {
    id: "b4",
    title: "Nefes Egzersizi - Ayakta",
    description:
      "Bu egzersizi bir sandalyede oturarak ya da ayakta yapabilirsiniz. Egzersizi 5 dakika suresince yapmaniz tavsiye edilmektedir fakat egzersiz yaparken basiniz doner ya da kendinizi iyi hissetmez iseniz egzersizi sonlandiriniz.",
    duration: "5 dakika",
    difficulty: "Orta",
    steps: [
      "Ayakta dik durun, ayaklariniz omuz genisliginde acik",
      "Ellerinizi bel hizasinda tutun",
      "Burnunuzdan derin bir nefes alin",
      "Nefesinizi 2-3 saniye tutun",
      "Agizdan yavasca verin",
      "5 dakika tekrarlayin",
    ],
    warnings: [
      "Basiniz donerse egzersizi sonlandiriniz",
      "Kendinizi iyi hissetmezseniz mola veriniz",
      "Yaninda destek olacak biri olmasina dikkat ediniz",
    ],
    categoryId: "breathing",
    imageDescription: "Ayakta nefes egzersizi",
  },
  {
    id: "w1",
    title: "Kol Dondurmesi",
    description:
      "Kollarinizi dairesel hareketlerle dondurerek omuz ve gogus kaslarinizi isinmasini saglayiniz.",
    duration: "3 dakika",
    difficulty: "Kolay",
    steps: [
      "Ayakta dik durun",
      "Kollarinizi yana acin",
      "Kucuk daireler cizerek kollarinizi onde dondurme",
      "30 saniye sonra yonu degistirin",
      "Her yonde 1 dakika dondurun",
    ],
    warnings: [
      "Omuz agriniz varsa hareketi kucuk tutun",
      "Hizli hareket etmeyin",
    ],
    categoryId: "warmup",
    imageDescription: "Kol dondurmesi hareketi",
  },
  {
    id: "w2",
    title: "Boyun Esneme",
    description:
      "Boyun kaslarinizi yumustatin ve gevseme saglayiniz. Bu hareket soludunuz sirasinda rahatlik saglayacaktir.",
    duration: "2 dakika",
    difficulty: "Kolay",
    steps: [
      "Dik oturun veya ayakta durun",
      "Basunuzi yavasca saga eginiz",
      "5 saniye tutun",
      "Basunuzi yavasca sola eginiz",
      "5 saniye tutun",
      "One ve arkaya da tekrarlayin",
      "Her yonde 3 kez tekrarlayin",
    ],
    warnings: [
      "Ani hareketlerden kaciniz",
      "Agri hissederseniz durdurunuz",
    ],
    categoryId: "warmup",
    imageDescription: "Boyun esneme hareketi",
  },
  {
    id: "w3",
    title: "Omuz Silkme",
    description:
      "Omuzlarinizi yukari kaldiriniz ve birakiniz. Bu hareket gogus bolgesi kaslarinizi rahatlatacaktir.",
    duration: "2 dakika",
    difficulty: "Kolay",
    steps: [
      "Rahat bir pozisyonda oturun",
      "Omuzlarinizi kulaklariniza dogru kaldirin",
      "3 saniye tutun",
      "Omuzlarinizi birakin",
      "10 kez tekrarlayin",
    ],
    warnings: ["Zorlanmayin, rahat tempo ile yapin"],
    categoryId: "warmup",
    imageDescription: "Omuz silkme hareketi",
  },
  {
    id: "s1",
    title: "Sandalye Kalkma",
    description:
      "Bacak kaslarinizi guclendirmek icin sandalyeden kalkma egzersizi yapiniz. Bu egzersiz gunluk aktivitelerinizi kolaylastiracaktir.",
    duration: "5 dakika",
    difficulty: "Orta",
    steps: [
      "Sandalyenin kenarinda oturun",
      "Ayaklarinizi omuz genisliginde acin",
      "Ellerinizi dizlerinize koyun",
      "One dogru egilip yavasca kalkinin",
      "Yavasca tekrar oturun",
      "10 kez tekrarlayin, 2 set yapin",
    ],
    warnings: [
      "Yanginizda destek olacak biri bulunsun",
      "Nefes alip vermeyi unutmayin",
      "Kalkarken nefes verin, otururken aliniz",
    ],
    categoryId: "strength",
    imageDescription: "Sandalye kalkma egzersizi",
  },
  {
    id: "s2",
    title: "Duvar Sinaavi",
    description:
      "Duvara yaslanarak yapilan bu sinav hareketi gogus ve kol kaslarinizi guclendirmenize yardimci olur.",
    duration: "5 dakika",
    difficulty: "Orta",
    steps: [
      "Duvarin karsisinda bir kol boyu mesafede durun",
      "Ellerinizi omuz hizasinda duvara koyun",
      "Dirseklerinizi bukerek gogusunuzu duvara yaklastirin",
      "Yavasca geri itiniz",
      "10 kez tekrarlayin, 2 set yapin",
    ],
    warnings: [
      "Nefes tutmayin",
      "Sirti duz tutun",
      "Agsiri zorlamayin",
    ],
    categoryId: "strength",
    imageDescription: "Duvar sinaavi hareketi",
  },
  {
    id: "s3",
    title: "Topuk Kaldirma",
    description:
      "Baldyr kaslarginizi guclendirmek icin topuk kaldirma egzersizi yapiniz.",
    duration: "3 dakika",
    difficulty: "Kolay",
    steps: [
      "Bir sandalyenin arkasini tutunuz",
      "Parmak uclariniza yukseliniz",
      "3 saniye tutunuz",
      "Yavasca ininiz",
      "15 kez tekrarlayiniz, 2 set yapiniz",
    ],
    warnings: [
      "Denge kaybetmemek icin sandalyeyi sikica tutunuz",
      "Ayak bileklerinizde agri olursa durdurunuz",
    ],
    categoryId: "strength",
    imageDescription: "Topuk kaldirma egzersizi",
  },
  {
    id: "st1",
    title: "Gogus Acma",
    description:
      "Gogus kaslarinizi esnetin ve nefes almanizi kolaylastiriniz.",
    duration: "3 dakika",
    difficulty: "Kolay",
    steps: [
      "Ayakta dik durun",
      "Kollarinizi iki yana acin",
      "Kollarinizi yavasca arkaya alin",
      "Gogusunuzun acildigini hissedin",
      "15 saniye tutun",
      "5 kez tekrarlayin",
    ],
    warnings: [
      "Omuz agriniz varsa hareketi kucuk tutun",
      "Nefes almayi ihmal etmeyin",
    ],
    categoryId: "stretching",
    imageDescription: "Gogus acma esneme hareketi",
  },
  {
    id: "st2",
    title: "Yan Esneme",
    description:
      "Govde yan kaslarinizi esnetin ve gogus kafesinin hareketliligini artirin.",
    duration: "3 dakika",
    difficulty: "Kolay",
    steps: [
      "Ayakta dik durun, ayaklar omuz genisliginde",
      "Bir kolunuzu yukari kaldirin",
      "Govdenizi karsi tarafa yavasca eginiz",
      "15 saniye tutun",
      "Diger tarafa tekrarlayin",
      "Her yonde 5 kez yapin",
    ],
    warnings: ["Ani hareketlerden kaciniz"],
    categoryId: "stretching",
    imageDescription: "Yan esneme hareketi",
  },
  {
    id: "st3",
    title: "Baldyr Esneme",
    description:
      "Baldyr kaslarinizi esnetin ve alt bolge kan dolasimini artirin.",
    duration: "3 dakika",
    difficulty: "Kolay",
    steps: [
      "Duvara yaklasik bir kol boyu mesafede durun",
      "Bir ayaginizi one koyun, digeri geride",
      "Gerideki bacagin topugunu yere basin",
      "One dogru egilin, esnemeyi hissedin",
      "20 saniye tutun",
      "Bacak degistirin",
      "Her bacak icin 3 kez tekrarlayin",
    ],
    warnings: ["Dizlerinizde agri olursa durdurunuz"],
    categoryId: "stretching",
    imageDescription: "Baldyr esneme hareketi",
  },
  {
    id: "wk1",
    title: "Yavas Tempo Yuruyus",
    description:
      "Duz bir alanda yavas tempoda yuruyus yapin. Nefes ritminize dikkat edin.",
    duration: "10 dakika",
    difficulty: "Kolay",
    steps: [
      "Duz ve guvenli bir alanda yuruyuse baslayin",
      "Yavas ve sabit bir tempoda yurumeye devam edin",
      "Burnunuzdan nefes alin, agizdan verin",
      "2 adimda nefes alin, 4 adimda verin",
      "10 dakika boyunca devam edin",
      "Yorulursaniz mola verin",
    ],
    warnings: [
      "Nefes daralmasi artarsa durun ve dinlenin",
      "Sicak havalarda dis mekan yuruyusunden kacinin",
      "Su icmeyi unutmayin",
    ],
    categoryId: "walking",
    imageDescription: "Yavas tempo yuruyus",
  },
  {
    id: "wk2",
    title: "Aralikli Yuruyus",
    description:
      "Yavas ve hizli yuruyus arasinda gidip gelerek dayanikliginizi artirin.",
    duration: "15 dakika",
    difficulty: "Orta",
    steps: [
      "2 dakika yavas tempo yuruyun (isinma)",
      "1 dakika orta tempo yuruyun",
      "2 dakika yavas tempo yuruyun",
      "1 dakika orta tempo yuruyun",
      "Bu donguyu 3 kez tekrarlayin",
      "2 dakika yavas tempo ile bitirin (soguma)",
    ],
    warnings: [
      "Nefes daralmasi hissederseniz yavas temoya donun",
      "Gogus agrisi olursa durdurun",
      "Yanginizda telefonunuz olsun",
    ],
    categoryId: "walking",
    imageDescription: "Aralikli yuruyus",
  },
  {
    id: "wk3",
    title: "Merdiven Cikarma",
    description:
      "Kontrollu merdiven cikarma egzersizi ile bacak gucunuzu ve kardiyovaskuler dayanikliginizi artirin.",
    duration: "5 dakika",
    difficulty: "Zor",
    steps: [
      "Basamak kenarina yaklin, tutunacak trabzan olmali",
      "Bir basamak cikin, diger ayaginizi yanina getirin",
      "Her basamakta 1 saniye durun",
      "5 basamak ciktiktan sonra mola verin",
      "Nefes ritminize dikkat edin",
      "Tekrarlayin, toplam 3 set yapin",
    ],
    warnings: [
      "Mutlaka trabzandan tutunun",
      "Basiniz donerse oturun",
      "Bu egzersiz zor sinifindsadir, doktorunuza danisin",
      "Yanginizda biri olsun",
    ],
    categoryId: "walking",
    imageDescription: "Merdiven cikarma egzersizi",
  },
];

export function getExercisesByCategory(categoryId: string): Exercise[] {
  return exercises.filter((e) => e.categoryId === categoryId);
}

export function getExerciseById(id: string): Exercise | undefined {
  return exercises.find((e) => e.id === id);
}

export function getCategoryById(id: string): ExerciseCategory | undefined {
  return categories.find((c) => c.id === id);
}
