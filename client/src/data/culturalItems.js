import rumahGadangImg from "../assets/images/Warisan Budaya Nusantara/rumah adat/rumah gadang.jpg";
import rumahTongkonanImg from "../assets/images/Warisan Budaya Nusantara/rumah adat/rumah tongkonan.jpg";
import rumahHonaiImg from "../assets/images/Warisan Budaya Nusantara/rumah adat/rumah honai.jpg";
import rumahJogloImg from "../assets/images/Warisan Budaya Nusantara/rumah adat/rumah joglo.jpg";

import tariKecakImg from "../assets/images/Warisan Budaya Nusantara/tarian tradisional/tari kecak.jpg";
import tariPiringImg from "../assets/images/Warisan Budaya Nusantara/tarian tradisional/tari piring.jpg";
import tariReogPonorogoImg from "../assets/images/Warisan Budaya Nusantara/tarian tradisional/Tari Reog Ponorogo.jpg";
import tariSamanImg from "../assets/images/Warisan Budaya Nusantara/tarian tradisional/tari saman.jpg";

import angklungImg from "../assets/images/Warisan Budaya Nusantara/alat musik/angklung.png";
import gamelanImg from "../assets/images/Warisan Budaya Nusantara/alat musik/gamelan.png";
import kolintangImg from "../assets/images/Warisan Budaya Nusantara/alat musik/kolintang.png";
import sasandoImg from "../assets/images/Warisan Budaya Nusantara/alat musik/sasando.png";


import batikIndonesiaImg from "../assets/images/Warisan Budaya Nusantara/pakaian adat/batik indonesia.png";
import kainSongketImg from "../assets/images/Warisan Budaya Nusantara/pakaian adat/kain songket.png";
import kainUlosImg from "../assets/images/Warisan Budaya Nusantara/pakaian adat/Kain Ulos.png";
import tenunIkatImg from "../assets/images/Warisan Budaya Nusantara/pakaian adat/tenun ikat ntt.png";

import kerisImg from "../assets/images/Warisan Budaya Nusantara/senjata tradisioanal/keris.png";
import kujangImg from "../assets/images/Warisan Budaya Nusantara/senjata tradisioanal/kujang.png";
import mandauImg from "../assets/images/Warisan Budaya Nusantara/senjata tradisioanal/mandau.png";
import rencongImg from "../assets/images/Warisan Budaya Nusantara/senjata tradisioanal/rencong.png";

// import bahasaJawaImg from "../assets/images/Warisan Budaya Nusantara/bahasa daerah/bahasa jawa.png";
// import bahasaSundaImg from "../assets/images/Warisan Budaya Nusantara/bahasa daerah/bahasa sunda.png";
// import bahasaBatakImg from "../assets/images/Warisan Budaya Nusantara/bahasa daerah/bahasa batak.png";
// import bahasaMinangKabauImg from "../assets/images/Warisan Budaya Nusantara/bahasa daerah/bahasa minangkabau.png";

export const culturalCategories = [
  { id: "rumah", label: "Rumah Adat", icon: "🏛️" },
  { id: "tarian", label: "Tarian Tradisional", icon: "💃" },
  { id: "pakaian", label: "Pakaian Adat", icon: "👘" },
  { id: "senjata", label: "Senjata Tradisional", icon: "🗡️" },
  { id: "musik", label: "Alat Musik", icon: "🪕" },
  { id: "bahasa", label: "Bahasa Daerah", icon: "🗣️" }
];

export const culturalItems = {
  rumah: [
    { title: "Rumah Gadang", origin: "Sumatera Barat", desc: "Arsitektur atap melengkung runcing bagai tanduk kerbau (Gonjong) yang tahan guncangan gempa bumi.", image: rumahGadangImg },
    { title: "Rumah Tongkonan", origin: "Toraja, Sulawesi Selatan", desc: "Rumah adat berbentuk perahu beratap melekung tinggi bersimbilkan tanduk kerbau melambangkan status sosial.", image: rumahTongkonanImg },
    { title: "Rumah Honai", origin: "Papua", desc: "Rumah berarsitektur kerucut dari jerami dan kayu tanpa jendela untuk menahan dinginnya iklim pegunungan Papua.", image: rumahHonaiImg },
    { title: "Rumah Joglo", origin: "Jawa Tengah & DIY", desc: "Arsitektur beratap tajug bersoko guru 4 pilar utama yang sarat akan makna filosofi spiritual Jawa.", image: rumahJogloImg }
  ],
  tarian: [
    { title: "Tari Saman", origin: "Aceh", desc: "Tari Tepuk Tangan Nyanyian Tanpa Alat Musik Warisan Budaya Takbenda UNESCO yang membutuhkan kecepatan dan ketepatan tempo.", image: tariSamanImg },
    { title: "Tari Kecak", origin: "Bali", desc: "Tarian kolosal dramatari Ramayana beriringan paduan suara 'Cak-Cak-Cak' puluh penari melingkari api suci.", image: tariKecakImg },
    { title: "Tari Reog Ponorogo", origin: "Jawa Timur", desc: "Tarian spektakuler penari Singo Barong yang mengangkut topeng dadak merak seberat 50 kg hanya dengan kekuatan gigitan gigi.", image: tariReogPonorogoImg },
    { title: "Tari Piring", origin: "Sumatera Barat", desc: "Tarian cepat memutar piring porselen di telapak tangan tanpa terjatuh diiringi irama talempong yang energik.", image: tariPiringImg }
  ],
  pakaian: [
    { title: "Batik Indonesia", origin: "Jawa & Seluruh Nusantara", desc: "Teknik rintang warna malam warisan UNESCO dengan ribuan motif khas melambangkan doa dan filosofi hidup.", image: batikIndonesiaImg },
    { title: "Kain Ulos", origin: "Sumatera Utara", desc: "Kain tenun sakral Batak penyimbol hangat spiritualitas, perlindungan, dan jalinan kasih kekeluargaan.", image: kainUlosImg },
    { title: "Kain Songket", origin: "Palembang & Minangkabau", desc: "Tenunan mewah bertabur benang emas dan perak yang dahulunya dikenakan oleh kaum bangsawan kerajaan.", image: kainSongketImg },
    { title: "Tenun Ikat NTT", origin: "Nusa Tenggara Timur", desc: "Kain tenun motif alami flora fauna yang diikat pewarna akar alami dengan nilai estetika budaya tinggi.", image: tenunIkatImg }
  ],
  senjata: [
    { title: "Keris", origin: "Jawa & Nusantara", desc: "Senjata tikam berlekuk berpamor indah yang diakui UNESCO sebagai karya agung warisan kemanusiaan.", image: kerisImg },
    { title: "Rencong", origin: "Aceh", desc: "Senjata tradisional melengkung menyerupai kalimat Bismillah yang melambangkan keberanian pejuang Aceh.", image: rencongImg },
    { title: "Kujang", origin: "Jawa Barat (Sunda)", desc: "Senjata pusaka berukir naga/macan simbol spiritualitas dan perlindungan masyarakat Parahyangan.", image: kujangImg },
    { title: "Mandau", origin: "Kalimantan (Dayak)", desc: "Pedang kehormatan ukiran khas suku Dayak yang dilapisi hiasan bulu burung enggang.", image: mandauImg }
  ],
  musik: [
    { title: "Angklung", origin: "Jawa Barat", desc: "Alat musik bambu berbilah ganda yang berbunyi saat digoyangkan, diakui warisan UNESCO.", image: angklungImg },
    { title: "Gamelan", origin: "Jawa & Bali", desc: "Ensembel musik perunggu Gong, Bonang, Saron yang menghadirkan harmoni mistis khas istana Nusantara.", image: gamelanImg },
    { title: "Sasando", origin: "Pulau Rote, NTT", desc: "Alat musik petik unik berbentuk wadah daun lontar melingkar dengan senar bersuara merdu bagai harpa.", image: sasandoImg },
    { title: "Kolintang", origin: "Minahasa, Sulawesi Utara", desc: "Alat musik pukul bilah kayu lokal ringan bersuara nyaring dan melodius.", image: kolintangImg }
  ],
  // bahasa: [
  //   { title: "Bahasa Jawa", origin: "Jawa Tengah, DIY, Jatim", desc: "Bahasa daerah terbesar dengan 80+ juta penutur dan tingkatan tutur Ngoko hingga Krama Inggil.", image: bahasaJawaImg },
  //   { title: "Bahasa Sunda", origin: "Jawa Barat & Banten", desc: "Bahasa bernada lembut bersyair indah penutur terbanyak kedua di Indonesia.", image: bahasaSundaImg },
  //   { title: "Bahasa Batak", origin: "Sumatera Utara", desc: "Ragam rumpun bahasa dialek Karo, Toba, Mandailing dengan aksara Tulisan Surat Batak.", image: bahasaBatakImg },
  //   { title: "Bahasa Minangkabau", origin: "Sumatera Barat", desc: "Bahasa dengan keanekaragaman pepatah kiasan dan kemiripan kosakata melayu Nusantara.", image: bahasaMinangKabauImg }
  // ]
};

