export interface HealthTip {
  id: string;
  title: string;
  content: string;
  icon: string;
  color: string;
  category: string;
}

export const healthTips: HealthTip[] = [
  {
    id: "ht1",
    title: "Bol Sebze ve Meyve Tuketin",
    content:
      "Sebze ve meyveler antioksidan bakimindan zengindir. Ozellikle brokoli, ispanak, portakal ve cilek gibi besinler akciger sagligini destekler ve iltihaplanmayi azaltir.",
    icon: "nutrition",
    color: "#27AE60",
    category: "Beslenme",
  },
  {
    id: "ht2",
    title: "Gunluk Su Ihtiyacinizi Karsilayin",
    content:
      "Yeterli su icmek mukusu inceltir ve solunum yollarinin nemli kalmasini saglar. Gunluk en az 8-10 bardak su icmeye ozen gosterin.",
    icon: "water",
    color: "#3498DB",
    category: "Beslenme",
  },
  {
    id: "ht3",
    title: "Duzenli Nefes Egzersizi Yapin",
    content:
      "Her gun en az 10 dakika nefes egzersizi yapmak solunum kaslarinizi guclendirir, nefes darligini azaltir ve akciger kapasitesini artirir.",
    icon: "fitness",
    color: "#0D9F61",
    category: "Egzersiz",
  },
  {
    id: "ht4",
    title: "Omega-3 Zengin Besinler Tuketin",
    content:
      "Balik, ceviz ve keten tohumu gibi omega-3 yagli asit iceren besinler akcigerlerdeki iltihaplanmayi azaltmaya yardimci olur.",
    icon: "fish",
    color: "#E67E22",
    category: "Beslenme",
  },
  {
    id: "ht5",
    title: "Temiz Hava ve Dogada Vakit Gecirin",
    content:
      "Temiz havada yuruyus yapmak hem fiziksel aktivite hem de taze oksijen alimi saglar. Ancak hava kirliligi yuksek gunlerden kacinin.",
    icon: "leaf",
    color: "#2ECC71",
    category: "Yasam",
  },
  {
    id: "ht6",
    title: "Sigara Dumanindan Uzak Durun",
    content:
      "Sigara dumani KOAH belirtilerini siddetlendirir. Hem aktif hem pasif sigaradan uzak durmak akciger sagliginiz icin kritik oneme sahiptir.",
    icon: "ban",
    color: "#E74C3C",
    category: "Yasam",
  },
  {
    id: "ht7",
    title: "Protein Aliminiza Dikkat Edin",
    content:
      "Yeterli protein almak solunum kaslarinin guclu kalmasini saglar. Yumurta, tavuk, balik ve baklagiller iyi protein kaynaklaridir.",
    icon: "restaurant",
    color: "#9B59B6",
    category: "Beslenme",
  },
  {
    id: "ht8",
    title: "Uyku Kalitenizi Artirin",
    content:
      "Kaliteli uyku bagisiklik sisteminizi guclendirir. Yatmadan once nefes egzersizleri yaparak daha rahat uyuyabilirsiniz. Gunluk 7-8 saat uyumayi hedefleyin.",
    icon: "moon",
    color: "#34495E",
    category: "Yasam",
  },
  {
    id: "ht9",
    title: "D Vitamini Duzeyinizi Kontrol Edin",
    content:
      "D vitamini eksikligi solunum yolu enfeksiyonlarina yatkinligi artirir. Gunes isigi ve D vitamini takviyesi ile duzeyinizi kontrol altinda tutun.",
    icon: "sunny",
    color: "#F39C12",
    category: "Beslenme",
  },
  {
    id: "ht10",
    title: "Stres Yonetimini Ogrenmek",
    content:
      "Stres nefes darligini tetikleyebilir. Meditasyon, derin nefes ve gevsemeleri egzersizleri ile stresi yonetmeyi ogrenin.",
    icon: "happy",
    color: "#1ABC9C",
    category: "Yasam",
  },
];
