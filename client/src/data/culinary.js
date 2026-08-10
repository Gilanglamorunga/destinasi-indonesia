/**
 * CATATAN PENTING:
 * File ini BUKAN LAGI sumber data utama sejak seluruh data dipindahkan ke Database MySQL.
 * Digunakan HANYA sebagai emergency offline fallback jika server backend tidak dapat diakses.
 */

import rendangImg from "../assets/images/Kuliner Khas Nusantara/rendang minang.jpg";
import pempekImg from "../assets/images/Kuliner Khas Nusantara/pempek palembang.jpg";
import gudegImg from "../assets/images/Kuliner Khas Nusantara/gudeg jogja.jpg";
import papedaImg from "../assets/images/Kuliner Khas Nusantara/papeda &ikan kuah kuning.jpg";
import cotoImg from "../assets/images/Kuliner Khas Nusantara/coto makasar.jpg";
import sateMaranggiImg from "../assets/images/Kuliner Khas Nusantara/sate maranggi.jpg";

export const culinaryData = [
  {
    id: "rendang",
    name: "Rendang Minang",
    origin: "Sumatera Barat",
    image: rendangImg,
    rating: "4.9 ⭐",
    prepTime: "4-6 Jam",
    history: "Rendang berasal dari Minangkabau sebagai teknik pengawetan daging alami untuk bekal perjalanan jauh para perantau Minang melalui proses pengkaramelan rempah santan.",
    ingredients: [
      "1 kg daging sapi segar",
      "1 liter santan kental & 1 liter santan encer",
      "Rempah: Serai, daun jeruk, daun kunyit, asam kandis",
      "Bumbu halus: Cabai merah, bawang merah, bawang putih, jahe, lengkuas, ketumbar, kunyit"
    ],
    recipe: [
      "Rebus santan bersama bumbu halus dan rempah aromatik hingga mendidih dan mengeluarkan minyak.",
      "Masukkan potongan daging sapi, aduk rata dengan api sedang.",
      "Kecilkan api setelah santan mengental menjadi kalio kecokelatan.",
      "Aduk terus secara perlahan hingga warna berubah cokelat gelap kehitaman (rendang kering berminyak)."
    ]
  },
  {
    id: "pempek",
    name: "Pempek Palembang",
    origin: "Sumatera Selatan",
    image: pempekImg,
    rating: "4.8 ⭐",
    prepTime: "1.5 Jam",
    history: "Diciptakan oleh bangsawan Tionghoa Palembang abad ke-16 yang memadukan daging ikan Sungai Musi melimpah dengan tepung tapioka dan saus Cuko pedas manis asam.",
    ingredients: [
      "500g daging ikan tenggiri giling",
      "350g tepung tapioka / sagu",
      "Air es, garam, penyedap rasa",
      "Kuah Cuko: Gula aren hitam, asam jawa, cabai rawit, bawang putih, cuka"
    ],
    recipe: [
      "Campur daging ikan giling dengan air es dan garam hingga kenyal.",
      "Tambahkan tepung tapioka perlahan hingga adonan siap dibentuk Kapal Selam atau Lenjer.",
      "Rebus pempek dalam air mendidih hingga mengapung.",
      "Goreng hingga kecokelatan lalu sajikan hangat menyiram kuah Cuko kental pedas."
    ]
  },
  {
    id: "gudeg",
    name: "Gudeg Jogja",
    origin: "D.I. Yogyakarta",
    image: gudegImg,
    rating: "4.7 ⭐",
    prepTime: "3-5 Jam",
    history: "Hidangan manis gurih khas istana Yogyakarta berbahan nangka muda (gori) yang dimasak berjam-jam bersama gula jawa dan daun jati pengubah warna kecokelatan eksotis.",
    ingredients: [
      "1 kg nangka muda potong",
      "500 ml santan kental & air kelapa",
      "Gula jawa aren asli & daun jati",
      "Pelengkap: Ayam kampung, telur bacem, krecek pedas"
    ],
    recipe: [
      "Alasi dasar kuali dengan daun jati lalu susun bumbu halus dan nangka muda.",
      "Tuangkan air kelapa, santan, dan gula jawa.",
      "Masak dengan api sangat kecil selama minimal 4 jam hingga santan meresap sempurna.",
      "Sajikan bersama sambal goreng krecek dan opor ayam."
    ]
  },
  {
    id: "papeda",
    name: "Papeda & Ikan Kuah Kuning",
    origin: "Maluku & Papua",
    image: papedaImg,
    rating: "4.8 ⭐",
    prepTime: "45 Menit",
    history: "Makanan pokok masyarakat pesisir Timur Indonesia dari olahan tepung sagu murni kaya serat yang disajikan bersama sup ikan kuah kuning beraroma kemangi segar.",
    ingredients: [
      "250g tepung sagu murni",
      "Air panas mendidih",
      "500g ikan tongkol / kuwe",
      "Bumbu kuah: Kunyit, serai, daun jeruk, kemangi, perasan jeruk nipis"
    ],
    recipe: [
      "Seduh tepung sagu cair dengan air mendidih sambil diaduk cepat hingga menjadi gel bening kenyal.",
      "Tumis bumbu halus kuah kuning, masukkan air dan potongan ikan segar.",
      "Tambahkan kemangi dan perasan jeruk nipis di akhir rebusan.",
      "Gulung Papeda menggunakan gata-gata kayu lalu siram kuah kuning hangat."
    ]
  },
  {
    id: "coto",
    name: "Coto Makassar",
    origin: "Sulawesi Selatan",
    image: cotoImg,
    rating: "4.8 ⭐",
    prepTime: "2 Jam",
    history: "Soto daging khas Makassar yang telah ada sejak era Kerajaan Gowa abad ke-16 dengan kuah berkaldu air cucian beras dan 40 jenis rempah (Rempah Rapa).",
    ingredients: [
      "500g daging sapi & jeroan",
      "Air cucian beras putih (tajin)",
      "Kacang tanah sangrai giling halus",
      "Bumbu Rapa: Ketumbar, jinten, serai, lengkuas, kayu manis, pala"
    ],
    recipe: [
      "Rebus daging sapi dalam air tajin beras hingga empuk.",
      "Masukkan tumisan bumbu Rempah Rapa dan gilingan kacang tanah.",
      "Didihkan hingga kuah mengental dan kaya aroma gurih.",
      "Sajikan dalam mangkuk tanah liat bersama ketupat daun kelapa."
    ]
  },
  {
    id: "sate-maranggi",
    name: "Sate Maranggi",
    origin: "Purwakarta, Jawa Barat",
    image: sateMaranggiImg,
    rating: "4.9 ⭐",
    prepTime: "1 Jam",
    history: "Sate khas Sunda kaya marinasi rempah ketumbar manis gurih yang dibakar tanpa bumbu kacang tambahan dan disajikan bersama sambal tomat segar.",
    ingredients: [
      "500g daging sapi/kambing empuk",
      "Marinasi: Ketumbar, gula merah, asam jawa, bawang putih, kecap manis",
      "Sambal tomat: Tomat segar potong dadu, cabai rawit, perasan jeruk limau"
    ],
    recipe: [
      "Potong daging dadu lalu marinasi dengan bumbu halus ketumbar gula jawa selama 30 menit.",
      "Tusuk daging pada bilah bambu.",
      "Bakar di atas arang batok kelapa sambil diolesi sisa sisa marinasi.",
      "Sajikan dengan ketan bakar / nasi hangat dan racikan sambal tomat limau."
    ]
  }
];

