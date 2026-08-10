import komodoImg from "../assets/images/Biodiversitas Nusantara/komodo.jpg";
import harimauImg from "../assets/images/Biodiversitas Nusantara/harimau sumatra.jpg";
import orangutanImg from "../assets/images/Biodiversitas Nusantara/orang utan kalimantan.jpg";
import badakImg from "../assets/images/Biodiversitas Nusantara/badak jawa.jpg";
import cendrawasihImg from "../assets/images/Biodiversitas Nusantara/cendrawasih.jpg";
import buayaMuaraImg from "../assets/images/Biodiversitas Nusantara/buaya muara.jpg";
import gajahSumatraImg from "../assets/images/Biodiversitas Nusantara/gajah sumatra.jpg";
import penyuHijauImg from "../assets/images/Biodiversitas Nusantara/penyu hijau.jpg";
import jalakBaliImg from "../assets/images/Biodiversitas Nusantara/jalak bali.jpg";
import elangJawaImg from "../assets/images/Biodiversitas Nusantara/elang jawa.jpg";
import hiuPausImg from "../assets/images/Biodiversitas Nusantara/hiu paus.jpg";
import dugongImg from "../assets/images/Biodiversitas Nusantara/dugong.jpg";
import mantaPayImg from "../assets/images/Biodiversitas Nusantara/manta pay.jpg";

export const biodiversityCategories = [
  { id: "mamalia", label: "Mamalia", icon: "🦁" },
  { id: "reptil", label: "Reptil", icon: "🦎" },
  { id: "burung", label: "Burung", icon: "🦜" },
  { id: "laut", label: "Hayati Laut", icon: "🐠" }
];

export const biodiversityItems = {
  mamalia: [
    {
      id: "harimau-sumatera",
      name: "Harimau Sumatera",
      latinName: "Panthera tigris sumatrae",
      habitat: "Hutan Hujan Sumatera",
      status: "Kritis / Critically Endangered",
      image: harimauImg,
      fact: "Subspesies harimau terakhir di Indonesia dengan loreng terapat dan selaput antar jari kaki untuk berenang.",
      icon: "🐅"
    },
    {
      id: "orangutan",
      name: "Orangutan Kalimantan",
      latinName: "Pongo pygmaeus",
      habitat: "Hutan Tropis Kalimantan & Sumatera",
      status: "Kritis / Critically Endangered",
      image: orangutanImg,
      fact: "Mamalia arboreal terbesar di dunia yang memiliki kemiripan DNA hingga 97% dengan manusia.",
      icon: "🦧"
    },
    {
      id: "badak-jawa",
      name: "Badak Jawa",
      latinName: "Rhinoceros sondaicus",
      habitat: "Taman Nasional Ujung Kulon, Banten",
      status: "Sangat Kritis / Near Extinction",
      image: badakImg,
      fact: "Salah satu mamalia terlangka di dunia dengan cula tunggal dan jumlah populasi tersisa kurang dari 80 ekor.",
      icon: "🦏"
    },
    {
      id: "gajah-sumatera",
      name: "Gajah Sumatera",
      latinName: "Elephas maximus sumatranus",
      habitat: "Hutan Dataran Rendah Sumatera",
      status: "Kritis / Critically Endangered",
      image: gajahSumatraImg,
      fact: "Subspesies gajah asia terkecil dengan populasi terus menurun akibat deforestasi dan konflik manusia.",
      icon: "🐘"
    }
  ],
  reptil: [
    {
      id: "komodo",
      name: "Komodo",
      latinName: "Varanus komodoensis",
      habitat: "Nusa Tenggara Timur (Taman Nasional Komodo)",
      status: "Rentan / Endangered",
      image: komodoImg,
      fact: "Spesies kadal terbesar di bumi yang dapat tumbuh hingga panjang 3 meter dan berat melebihi 70 kg.",
      icon: "🦎"
    },
    {
      id: "buaya-muara",
      name: "Buaya Muara",
      latinName: "Crocodylus porosus",
      habitat: "Perairan Payau & Muara di Seluruh Nusantara",
      status: "Rentan / Vulnerable",
      image: buayaMuaraImg,
      fact: "Reptil terbesar di dunia yang masih hidup, dapat mencapai panjang 7 meter dan ditemukan di perairan Indonesia.",
      icon: "🐊"
    },
    {
      id: "penyu-hijau",
      name: "Penyu Hijau",
      latinName: "Chelonia mydas",
      habitat: "Perairan Tropis Indonesia (Bali, Wakatobi, Raja Ampat)",
      status: "Terancam / Endangered",
      image: penyuHijauImg,
      fact: "Salah satu dari 6 spesies penyu di Indonesia yang bermigrasi ribuan kilometer untuk bertelur di pantai yang sama.",
      icon: "🐢"
    }
  ],
  burung: [
    {
      id: "cendrawasih",
      name: "Cendrawasih / Bird of Paradise",
      latinName: "Paradisaea apoda",
      habitat: "Hutan Hujan Papua & Maluku",
      status: "Dilindungi",
      image: cendrawasihImg,
      fact: "Dijuluki 'Burung Surga' karena keindahan bulu tarian jantan yang memukau saat ritual menarik pasangan.",
      icon: "🦜"
    },
    {
      id: "jalak-bali",
      name: "Jalak Bali",
      latinName: "Leucopsar rothschildi",
      habitat: "Taman Nasional Bali Barat",
      status: "Kritis / Critically Endangered",
      image: jalakBaliImg,
      fact: "Burung endemik Bali dengan bulu putih bersih dan ciri khas gelambir biru di sekitar mata yang nyaris punah.",
      icon: "🐦"
    },
    {
      id: "elang-jawa",
      name: "Elang Jawa",
      latinName: "Nisaetus bartelsi",
      habitat: "Hutan Hujan Tropis Jawa",
      status: "Terancam / Endangered",
      image: elangJawaImg,
      fact: "Maskot satwa langka Indonesia (Garuda) yang menjadi simbol negara dengan populasi kurang dari 300 pasang.",
      icon: "🦅"
    }
  ],
  laut: [
    {
      id: "hiu-paus",
      name: "Hiu Paus",
      latinName: "Rhincodon typus",
      habitat: "Perairan Hangat Indonesia (Teluk Cenderawasih, Botubarani)",
      status: "Terancam / Endangered",
      image: hiuPausImg,
      fact: "Ikan terbesar di dunia dengan panjang hingga 18 meter namun hanya memakan plankton dan udang-udangan kecil.",
      icon: "🦈"
    },
    {
      id: "dugong",
      name: "Dugong / Kambing Laut",
      latinName: "Dugong dugon",
      habitat: "Padang Lamun Indonesia Timur",
      status: "Rentan / Vulnerable",
      image: dugongImg,
      fact: "Mamalia laut herbivora yang menjadi inspirasi legenda putri duyung dan kini populasinya semakin langka.",
      icon: "🐋"
    },
    {
      id: "manta-ray",
      name: "Manta Ray / Pari Manta",
      latinName: "Manta birostris",
      habitat: "Perairan Raja Ampat, Komodo, Nusa Penida",
      status: "Rentan / Vulnerable",
      image: mantaPayImg,
      fact: "Ikan pari terbesar dengan lebar hingga 7 meter yang dapat melompat sempurna ke udara dari permukaan laut.",
      icon: "🐟"
    }
  ]
};

