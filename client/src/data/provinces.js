import acehImg from "../assets/images/Eksplorasi Provinsi Nusantara/aceh.png";
import sumutImg from "../assets/images/Eksplorasi Provinsi Nusantara/sumatra utara.png";
import sumbarImg from "../assets/images/Eksplorasi Provinsi Nusantara/sumatra barat.png";
import dkiImg from "../assets/images/Eksplorasi Provinsi Nusantara/dki jakarta.png";
import jabarImg from "../assets/images/Eksplorasi Provinsi Nusantara/jawa barat.png";
import jatengImg from "../assets/images/Eksplorasi Provinsi Nusantara/jawa tengah.png";
import diyImg from "../assets/images/Eksplorasi Provinsi Nusantara/d.i yogyakarata.png";
import jatimImg from "../assets/images/Eksplorasi Provinsi Nusantara/jawa timur.png";
import baliImg from "../assets/images/Eksplorasi Provinsi Nusantara/denpasar.png";

import labuanBajoImg from "../assets/images/destinations/labuan-bajo.jpg";
import pulauKomodoImg from "../assets/images/gallery/pulau-komodo.jpg";
import derawanImg from "../assets/images/destinations/derawan.jpg";
import kalimantanImg from "../assets/images/peta Interaktif Nusantara/pulau kalimantan.jpg";
import tongkonanImg from "../assets/images/cultures/tongkonan.jpg";
import sulawesiImg from "../assets/images/peta Interaktif Nusantara/pulau sulawesi.jpg";
import pantaiOraImg from "../assets/images/gallery/pantai-ora.jpg";
import rajaAmpatImg from "../assets/images/destinations/raja-ampat.jpg";
import papuaImg from "../assets/images/peta Interaktif Nusantara/pulau papua.jpg";

export const provincesData = [
  {
    id: "aceh",
    name: "Aceh",
    capital: "Banda Aceh",
    region: "Sumatera",
    image: acehImg,
    area: "57,956 km²",
    population: "5.4 Juta",
    spots: ["Masjid Raya Baiturrahman", "Museum Tsunami", "Pulau Weh"],
    culinary: "Mie Aceh, Ayam Tangkap",
    description: "Serambi Mekkah dengan kekayaan sejarah, pantai eksotis di Pulau Weh, dan kopi kebanggaan Nusantara."
  },
  {
    id: "sumut",
    name: "Sumatera Utara",
    capital: "Medan",
    region: "Sumatera",
    image: sumutImg,
    area: "72,981 km²",
    population: "15.1 Juta",
    spots: ["Danau Toba", "Pulau Samosir", "Tangkahan"],
    culinary: "Babi Panggang Karo, Bika Ambon, Soto Medan",
    description: "Rumah bagi Danau Toba, danau vulkanik terbesar di dunia, serta budaya Batak yang agung."
  },
  {
    id: "sumbar",
    name: "Sumatera Barat",
    capital: "Padang",
    region: "Sumatera",
    image: sumbarImg,
    area: "42,012 km²",
    population: "5.6 Juta",
    spots: ["Jam Gadang", "Ngarai Sianok", "Lembah Harau"],
    culinary: "Rendang, Sate Padang, Dendeng Balado",
    description: "Negeri Minangkabau dengan arsitektur Rumah Gadang nan elok dan kelezatan hidangan legendaris dunia."
  },
  {
    id: "dki",
    name: "DKI Jakarta",
    capital: "Jakarta",
    region: "Jawa",
    image: dkiImg,
    area: "661 km²",
    population: "10.6 Juta",
    spots: ["Monas", "Kota Tua", "Kepulauan Seribu"],
    culinary: "Kerak Telor, Soto Betawi, Gado-Gado",
    description: "Metropolis megah yang memadukan sejarah panjang Batavia dan denyut modernitas bangsa."
  },
  {
    id: "jabar",
    name: "Jawa Barat",
    capital: "Bandung",
    region: "Jawa",
    image: jabarImg,
    area: "35,377 km²",
    population: "49.9 Juta",
    spots: ["Kawah Putih", "Gedung Sate", "Tangkuban Perahu"],
    culinary: "Batagor, Peuyeum, Soto Bandung",
    description: "Bumi Parahyangan bersuasana sejuk dengan deretan pegunungan, perkebunan teh, dan seni Sunda."
  },
  {
    id: "jateng",
    name: "Jawa Tengah",
    capital: "Semarang",
    region: "Jawa",
    image: jatengImg,
    area: "32,801 km²",
    population: "37.3 Juta",
    spots: ["Candi Borobudur", "Dieng Plateau", "Lawang Sewu"],
    culinary: "Lumpia Semarang, Nasi Gandul, Tahu Gimbal",
    description: "Pusat peradaban warisan dunia, kebudayaan Jawa yang adiluhung, serta keelokan dataran tinggi."
  },
  {
    id: "diy",
    name: "D.I. Yogyakarta",
    capital: "Yogyakarta",
    region: "Jawa",
    image: diyImg,
    area: "3,185 km²",
    population: "3.7 Juta",
    spots: ["Candi Prambanan", "Keraton Jogja", "Jalan Malioboro"],
    culinary: "Gudeg, Bakpia, Nasi Kucing",
    description: "Kota Istimewa nan hangat, jiwa seni Indonesia, dan penjaga marwah budaya Kesultanan Yogyakarta."
  },
  {
    id: "jatim",
    name: "Jawa Timur",
    capital: "Surabaya",
    region: "Jawa",
    image: jatimImg,
    area: "47,800 km²",
    population: "41.1 Juta",
    spots: ["Gunung Bromo", "Kawah Ijen", "Taman Nasional Baluran"],
    culinary: "Rawon, Rujak Cingur, Soto Lamongan",
    description: "Lanskap dramatis berapi, savana memukau, serta spirit keberanian Kota Pahlawan."
  },
  {
    id: "bali",
    name: "Bali",
    capital: "Denpasar",
    region: "Bali & Nusa Tenggara",
    image: baliImg,
    area: "5,780 km²",
    population: "4.3 Juta",
    spots: ["Pura Tanah Lot", "Ubud Rice Terraces", "Uluwatu"],
    culinary: "Ayam Betutu, Babi Guling, Lawar",
    description: "Pulau Dewata yang termasyhur secara global akan harmoni alam, pura spiritual, dan pantai magis."
  },
  {
    id: "ntb",
    name: "Nusa Tenggara Barat",
    capital: "Mataram",
    region: "Bali & Nusa Tenggara",
    image: labuanBajoImg,
    area: "18,579 km²",
    population: "5.5 Juta",
    spots: ["Gunung Rinjani", "Gili Trawangan", "Mandalika"],
    culinary: "Ayam Taliwang, Plecing Kangkung",
    description: "Surga pulau-pulau kecil (Gili), kemegahan Gunung Rinjani, serta budaya Sasak yang autentik."
  },
  {
    id: "ntt",
    name: "Nusa Tenggara Timur",
    capital: "Kupang",
    region: "Bali & Nusa Tenggara",
    image: pulauKomodoImg,
    area: "48,718 km²",
    population: "5.4 Juta",
    spots: ["Taman Nasional Komodo", "Danau Kelimutu", "Pulau Padar"],
    culinary: "Se'i Sapi, Catemak Jagung",
    description: "Habitat purba Komodo, keajaiban tiga warna Kelimutu, dan pantai pasir merah muda nan memikat."
  },
  {
    id: "kalbar",
    name: "Kalimantan Barat",
    capital: "Pontianak",
    region: "Kalimantan",
    image: derawanImg,
    area: "147,307 km²",
    population: "5.5 Juta",
    spots: ["Tugu Khatulistiwa", "Taman Nasional Betung Kerihun", "Singkawang"],
    culinary: "Bubur Pedas, Cho Pan",
    description: "Kota Khatulistiwa di garis 0 derajat, jalur sungai terpanjang Kapuas, dan tradisi unik Dayak-Tionghoa."
  },
  {
    id: "kaltim",
    name: "Kalimantan Timur",
    capital: "Samarinda",
    region: "Kalimantan",
    image: kalimantanImg,
    area: "129,066 km²",
    population: "3.8 Juta",
    spots: ["Kepulauan Derawan", "Danau Kakaban", "IKN Nusantara"],
    culinary: "Nasi Kuning Banjar, Soto Banjar",
    description: "Gerbang Ibu Kota Nusantara Baru dan surga ubur-ubur tidak menyengat di Pulau Kakaban."
  },
  {
    id: "sulsel",
    name: "Sulawesi Selatan",
    capital: "Makassar",
    region: "Sulawesi",
    image: tongkonanImg,
    area: "46,717 km²",
    population: "9.1 Juta",
    spots: ["Toraja Land", "Pantai Losari", "Tanjung Bira"],
    culinary: "Coto Makassar, Konro, Es Pisang Ijo",
    description: "Pelaut tangguh Bugis-Makassar, arsitektur panggung Tongkonan Toraja, dan tradisi pemakaman unik."
  },
  {
    id: "sulteng",
    name: "Sulawesi Tengah",
    capital: "Palu",
    region: "Sulawesi",
    image: sulawesiImg,
    area: "61,841 km²",
    population: "3.0 Juta",
    spots: ["Kepulauan Togean", "Lembah Bada", "Danau Poso"],
    culinary: "Kaledo, Utan Dada",
    description: "Kepulauan Togean tersembunyi dengan karang perawan dan patung megalitik purba di Lembah Bada."
  },
  {
    id: "maluku",
    name: "Maluku",
    capital: "Ambon",
    region: "Maluku",
    image: pantaiOraImg,
    area: "46,914 km²",
    population: "1.9 Juta",
    spots: ["Kepulauan Banda", "Pantai Ora", "Benteng Belgica"],
    culinary: "Papeda, Ikan Kuah Kuning",
    description: "Kepulauan Rempah sejarah dunia tempat cengkeh & pala memicu era penjelajahan samudra."
  },
  {
    id: "papbar",
    name: "Papua Barat",
    capital: "Manokwari",
    region: "Papua",
    image: rajaAmpatImg,
    area: "64,125 km²",
    population: "1.1 Juta",
    spots: ["Raja Ampat", "Teluk Triton", "Pegunungan Arfak"],
    culinary: "Papeda, Udang Selingkuh",
    description: "Mahakarya bahari dunia di Raja Ampat dengan ribuan pulau karst dan keanekaragaman hayati tertinggi."
  },
  {
    id: "papua",
    name: "Papua",
    capital: "Jayapura",
    region: "Papua",
    image: papuaImg,
    area: "81,049 km²",
    population: "1.0 Juta",
    spots: ["Danau Sentani", "Puncak Jaya / Carstensz", "Taman Nasional Lorentz"],
    culinary: "Sagu Sep, Ikan Bakar Manokwari",
    description: "Atap Nusantara dengan gletser abadi Puncak Jaya dan hutan hujan tropis terluas di Asia Pasifik."
  }
];

