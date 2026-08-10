import sumatra from "../assets/images/peta Interaktif Nusantara/pulau sematera.jpg";
import jawa from "../assets/images/peta Interaktif Nusantara/pulau jawa.jpg";
import kalimantan from "../assets/images/peta Interaktif Nusantara/pulau kalimantan.jpg";
import sulawesi from "../assets/images/peta Interaktif Nusantara/pulau sulawesi.jpg";
import bali from "../assets/images/peta Interaktif Nusantara/pulau bali.jpg";
import maluku from "../assets/images/peta Interaktif Nusantara/pulau maluku.jpg";
import papua from "../assets/images/peta Interaktif Nusantara/pulau papua.jpg";


export const islands = [
  {
    id: "sumatra",
    name: "Pulau Sumatera",
    tagline: "Zamrud Khatulistiwa & Hutan Hujan Tropis",
    rating: 4.9,
    image: sumatra,
    area: "473.481 km²",
    provinces: 10,
    population: "58.6 Juta",
    description:
      "Pulau terbarat di Indonesia yang terkenal dengan keanekaragaman hayati megah, danau vulkanik super Toba, serta kekayaan budaya Batak, Minang, hingga Melayu.",
    highlights: ["Danau Toba & Pulau Samosir", "Taman Nasional Gunung Leuser", "Ngarai Sianok & Jam Gadang", "Benteng Marlborough Bengkulu"],
    destinations: [
      { name: "Danau Toba", category: "Danau", location: "Sumatera Utara" },
      { name: "Bukit Lawang", category: "Alam", location: "Sumatera Utara" },
      { name: "Jam Gadang", category: "Sejarah", location: "Sumatera Barat" },
      { name: "Pulau Weh", category: "Bahari", location: "Aceh" }
    ]
  },
  {
    id: "jawa",
    name: "Pulau Jawa",
    tagline: "Pusat Peradaban, Budaya & Gunung Berapi Megah",
    rating: 4.8,
    image: jawa,
    area: "128.297 km²",
    provinces: 6,
    population: "154.3 Juta",
    description:
      "Jantung ekonomi dan sejarah Indonesia. Menyimpan mahakarya UNESCO seperti Candi Borobudur, fenomena api biru Kawah Ijen, hingga pesona Gunung Bromo.",
    highlights: ["Candi Borobudur & Prambanan", "Kawasan Bromo Tengger Semeru", "Fenomena Blue Fire Kawah Ijen", "Keraton Yogyakarta"],
    destinations: [
      { name: "Candi Borobudur", category: "Sejarah", location: "Jawa Tengah" },
      { name: "Gunung Bromo", category: "Gunung", location: "Jawa Timur" },
      { name: "Kawah Ijen", category: "Gunung", location: "Jawa Timur" },
      { name: "Dieng Plateau", category: "Alam", location: "Jawa Tengah" }
    ]
  },
  {
    id: "kalimantan",
    name: "Pulau Kalimantan",
    tagline: "Paru-Paru Dunia & Kepulauan Eksotis",
    rating: 4.9,
    image: kalimantan,
    area: "539.460 km²",
    provinces: 5,
    population: "16.6 Juta",
    description:
      "Pulau terbesar di Indonesia yang ditutupi hutan hujan tropis purba, habitat asli Orangutan, dan kepulauan karang menawan di Derawan.",
    highlights: ["Kepulauan Derawan & Kakaban", "Taman Nasional Tanjung Puting", "Pasar Terapung Lok Baintan", "Ibu Kota Nusantara (IKN)"],
    destinations: [
      { name: "Pulau Derawan", category: "Bahari", location: "Kalimantan Timur" },
      { name: "Tanjung Puting", category: "Konservasi", location: "Kalimantan Tengah" },
      { name: "Danau Ubur-ubur Kakaban", category: "Bahari", location: "Kalimantan Timur" },
      { name: "Pasar Terapung", category: "Budaya", location: "Kalimantan Selatan" }
    ]
  },
  {
    id: "sulawesi",
    name: "Pulau Sulawesi",
    tagline: "Surga Diver World-Class & Tradisi Toraja",
    rating: 4.9,
    image: sulawesi,
    area: "180.680 km²",
    provinces: 6,
    population: "20.2 Juta",
    description:
      "Pulau berbentuk huruf K yang unik, menyajikan keindahan bawah laut kelas dunia Wakatobi & Bunaken serta upacara adat kuno Rambu Solo di Tana Toraja.",
    highlights: ["Taman Nasional Bunaken", "Kepulauan Wakatobi", "Desa Adat Tana Toraja", "Pantai Bira Bulukumba"],
    destinations: [
      { name: "Wakatobi", category: "Bahari", location: "Sulawesi Tenggara" },
      { name: "Tana Toraja", category: "Budaya", location: "Sulawesi Selatan" },
      { name: "Bunaken", category: "Diving", location: "Sulawesi Utara" },
      { name: "Togean Islands", category: "Bahari", location: "Sulawesi Tengah" }
    ]
  },
  {
    id: "bali",
    name: "Bali & Nusa Tenggara",
    tagline: "Pulau Dewata & Habitat Asli Komodo",
    rating: 5.0,
    image: bali,
    area: "73.070 km²",
    provinces: 3,
    population: "15.0 Juta",
    description:
      "Destinasi pariwisata paling ternama di dunia. Gabungan keindahan budaya Hindu Bali, pantai pasir merah muda Pink Beach, dan kadal purba Komodo.",
    highlights: ["Pulau Komodo & Pink Beach", "Ubud & Pura Uluwatu", "Gunung Rinjani Lombok", "Danau Kelimutu Tiga Warna"],
    destinations: [
      { name: "Pulau Bali", category: "Pulau", location: "Bali" },
      { name: "Labuan Bajo", category: "Bahari", location: "NTT" },
      { name: "Gunung Rinjani", category: "Gunung", location: "NTB" },
      { name: "Danau Kelimutu", category: "Danau", location: "NTT" }
    ]
  },
  {
    id: "maluku",
    name: "Kepulauan Maluku",
    tagline: "Kepulauan Rempah & Pantai Sebening Kristal",
    rating: 4.8,
    image: maluku,
    area: "78.896 km²",
    provinces: 2,
    population: "3.1 Juta",
    description:
      "Dikenal sejarah sebagai 'The Spice Islands'. Kepulauan ini menawarkan pulau-pulau eksotis dengan laut biru tenang seperti Pantai Ora dan Banda Neira.",
    highlights: ["Banda Neira & Benteng Belgica", "Pantai Ora Seram", "Kepulauan Kei Pasir Halus", "Pulau Morotai PD II"],
    destinations: [
      { name: "Banda Neira", category: "Sejarah", location: "Maluku" },
      { name: "Pantai Ora", category: "Bahari", location: "Maluku" },
      { name: "Kepulauan Kei", category: "Bahari", location: "Maluku" },
      { name: "Pulau Morotai", category: "Bahari", location: "Maluku Utara" }
    ]
  },
  {
    id: "papua",
    name: "Pulau Papua",
    tagline: "Cenderawasih & Mahakarya Karst Raja Ampat",
    rating: 5.0,
    image: papua,
    area: "418.707 km²",
    provinces: 6,
    population: "5.4 Juta",
    description:
      "Ujung timur Indonesia yang memukau. Menyimpan gugusan pulau karst ikonik Wayag di Raja Ampat, Lembah Baliem, hingga puncak bersalju Carstensz.",
    highlights: ["Gugusan Karst Raja Ampat", "Burung Cenderawasih", "Puncak Carstensz Pyramid", "Lembah Baliem Jayawijaya"],
    destinations: [
      { name: "Raja Ampat", category: "Bahari", location: "Papua Barat Daya" },
      { name: "Lembah Baliem", category: "Budaya", location: "Papua Pegunungan" },
      { name: "Danau Sentani", category: "Danau", location: "Papua" },
      { name: "Teluk Cenderawasih", category: "Diving", location: "Papua Tengah" }
    ]
  }
];
