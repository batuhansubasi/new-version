import chillerImg from "@/assets/chiller.webp";
import tunnelOvenImg from "@/assets/tunnel-oven.webp";
import doughCutterImg from "@/assets/dough-cutter.jpg";
import washingMachineImg from "@/assets/washing-machine.jpg";
import doughMachineImg from "@/assets/dough-machine.jpg";
import cassetteAcImg from "@/assets/cassette-ac.jpg";
import rotaryOvenImg from "@/assets/rotary-oven.jpg";
import dishWasherImg from "@/assets/dish-Washer.jpg"

export interface SiteContent {
  heroTitle: string;
  heroSubtitle: string;
  aboutTitle: string;
  aboutText: string;
  services: { title: string; description: string; icon: string }[];
  machines: { title: string; description: string; image: string }[];
  sliderImages: { image: string; caption: string }[];
  contact: { phone1: string; phone2: string; email: string; address: string };
}

export const defaultContent: SiteContent = {
  heroTitle: "Endüstriyel Makine ve Klima Bakım, Onarım & Satış",
  heroSubtitle: "Chiller, salon tipi klima, duvar tipi klima, kaset tipi klima ve endüstriyel makinalarda uzman çözümler.",
  aboutTitle: "Hakkımızda",
  aboutText: "Aktaş Grup Makina & Klima Sistemleri olarak, endüstriyel makine ve klima sistemleri alanında uzun yıllara dayanan deneyimimizle müşterilerimize en kaliteli hizmeti sunmaktayız. Uzman ekibimiz, bakım, onarım ve satış süreçlerinde güvenilir çözümler üretmektedir. Müşteri memnuniyetini ön planda tutarak, sektördeki en son teknolojileri takip ediyor ve iş ortaklarımıza değer katıyoruz. Kalite, güvenilirlik ve müşteri memnuniyeti temel değerlerimizdir.",
  services: [
    { title: "Bakım", description: "Endüstriyel makine ve klima sistemlerinizin düzenli bakımı ile arıza riskini minimuma indiriyoruz. Periyodik bakım planlarımız ile ekipmanlarınızın ömrünü uzatıyoruz.", icon: "Wrench" },
    { title: "Onarım", description: "Arızalanan endüstriyel makine ve klima sistemlerinizi en kısa sürede onararak iş sürekliliğinizi sağlıyoruz. Uzman teknik ekibimiz her marka ve modelde hizmet vermektedir.", icon: "Settings" },
    { title: "Yedek Parça", description: "Tüm endüstriyel makine ve klima sistemleri için orijinal ve uyumlu yedek parça tedariki sağlıyoruz. Geniş stok ağımız sayesinde hızlı teslimat yapıyoruz.", icon: "Package" },
    { title: "Acil Servis", description: "7/24 acil servis hizmetimiz ile kritik arızalarınıza anında müdahale ediyoruz. Deneyimli ekibimiz en kısa sürede yanınızda.", icon: "Phone" },
  ],
  machines: [
    { title: "Chiller Soğutma", description: "Endüstriyel chiller soğutma sistemlerinin bakım, onarım ve satışını gerçekleştiriyoruz. Tüm marka ve modellerde uzman çözümler sunuyoruz.", image: chillerImg },
    { title: "Salon Tipi Klima", description: "Salon tipi klima sistemlerinin kurulum, bakım ve onarım hizmetlerini profesyonel ekibimizle sağlıyoruz.", image: "" },
    { title: "Duvar Tipi Klima", description: "Duvar tipi klima sistemlerinin montaj, bakım ve onarım işlemlerini uzman kadromuzla gerçekleştiriyoruz.", image: "" },
    { title: "Kaset Tipi Klima", description: "Kaset tipi klima sistemlerinde kurulum, periyodik bakım ve arıza onarım hizmetleri sunuyoruz.", image: cassetteAcImg },
    { title: "Endüstriyel Hamur Yoğurma Makinası", description: "Endüstriyel hamur yoğurma makinalarının bakım, onarım ve yedek parça hizmetlerini sağlıyoruz.", image: doughMachineImg },
    { title: "Endüstriyel Mutfak Robotu", description: "Endüstriyel mutfak robotlarının bakım ve onarım hizmetlerini profesyonel ekibimizle sunuyoruz.", image: "" },
    { title: "Endüstriyel Çamaşır Makinesi", description: "Endüstriyel çamaşır makinelerinin bakım, onarım ve yedek parça tedariki hizmetlerini veriyoruz.", image: washingMachineImg },
    { title: "Endüstriyel Bulaşık Makinesi", description: "Endüstriyel bulaşık makinelerinin kurulum, bakım ve arıza onarım hizmetlerini sağlıyoruz.", image: "dishWasherImg" },
    { title: "Endüstriyel Hamur Kesme Makinesi", description: "Endüstriyel hamur kesme makinelerinin bakım, onarım ve yedek parça hizmetlerini sunuyoruz.", image: doughCutterImg },
    { title: "Endüstriyel Taban Ekmek Tünel Fırın Sistemi", description: "Tünel fırın sistemlerinin kurulum, bakım ve onarım hizmetlerini uzman ekibimizle gerçekleştiriyoruz.", image: tunnelOvenImg },
  ],
  sliderImages: [
    { image: chillerImg, caption: "Chiller Soğutma Sistemleri - Profesyonel Bakım & Onarım" },
    { image: tunnelOvenImg, caption: "Endüstriyel Tünel Fırın Sistemleri" },
    { image: doughCutterImg, caption: "Endüstriyel Hamur Kesme Makineleri" },
    { image: washingMachineImg, caption: "Endüstriyel Çamaşır Makinesi Servisi" },
    { image: cassetteAcImg, caption: "Kaset Tipi Klima Sistemleri" },
    { image: rotaryOvenImg, caption: "Döner Fırın Sistemleri - Bakım & Onarım" },
  ],
  contact: {
    phone1: "0544 211 82 86",
    phone2: "0533 143 18 34",
    email: "aktasmakina.5834@hotmail.com",
    address: "Altınşehir Mah. Doğanevler Cad. Atlas Sk. No: 7 Ümraniye / İstanbul",
  },
};

const STORAGE_KEY = "aktasMakinaContent";

export function getContent(): SiteContent {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return { ...defaultContent, ...JSON.parse(stored) };
    }
  } catch (e) {
    console.error("Error reading content from localStorage", e);
  }
  return defaultContent;
}

export function saveContent(content: SiteContent): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}

export function resetContent(): void {
  localStorage.removeItem(STORAGE_KEY);
}
