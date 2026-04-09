const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const testimonials = [
    {
      name: "Budi Santoso",
      title: "Desain Arsitektur Modern",
      review: "Saeboemi Studio berhasil menerjemahkan keinginan saya ke dalam desain rumah yang fungsional dan modern. Sangat detail dan estetis.",
      rating: 5,
    },
    {
      name: "Siska Saraswati",
      title: "Renovasi Interior Minimalis",
      review: "Sangat puas dengan hasil renovasi interior apartemen saya. Pemanfaatan ruangnya sangat cerdik dan pemilihan materialnya berkualitas.",
      rating: 5,
    },
    {
      name: "Andi Pratama",
      title: "Pengerjaan Konstruksi Tepat Waktu",
      review: "Konstruksi rumah selesai lebih cepat dari jadwal namun tetap dengan standar kualitas yang tinggi. Transparansi budgetnya luar biasa.",
      rating: 4,
    },
    {
      name: "Rina Wijaya",
      title: "Tim Profesional & Responsif",
      review: "Komunikasi dengan tim sangat mudah. Setiap kendala di lapangan selalu dikonsultasikan dan diberikan solusi terbaik.",
      rating: 5,
    },
    {
      name: "Faisal Akbar",
      title: "Hasil Melampaui Ekspektasi",
      review: "Awalnya ragu karena budget terbatas, tapi Saeboemi bisa memberikan hasil yang terlihat mewah dengan budget yang terkontrol.",
      rating: 5,
    },
    {
      name: "Dina Karmila",
      title: "Detail yang Sangat Rapi",
      review: "Finishing pengerjaan kayunya sangat rapi. Benar-benar memperhatikan detail kecil yang jarang diperhatikan kontraktor lain.",
      rating: 5,
    },
    {
      name: "Reza Mahendra",
      title: "Desain Kantor yang Nyaman",
      review: "Transformasi ruang kantor kami menjadi jauh lebih produktif dan nyaman bagi karyawan. Terima kasih Saeboemi!",
      rating: 4,
    },
    {
      name: "Hendra Kurniawan",
      title: "Sangat Rekomended!",
      review: "Sudah menggunakan jasa Saeboemi untuk dua proyek berbeda. Keduanya memberikan kepuasan yang sama konsistennya.",
      rating: 5,
    },
    {
      name: "Maya Puspita",
      title: "Konsep yang Unik",
      review: "Saya suka bagaimana mereka memberikan sentuhan tropis pada rumah minimalis saya. Sangat cocok dengan iklim di sini.",
      rating: 5,
    },
    {
      name: "Antonius Setiawan",
      title: "Proses Transparan",
      review: "Laporan progres mingguan sangat membantu saya yang sibuk untuk tetap memantau perkembangan pembangunan rumah.",
      rating: 5,
    },
  ];

  console.log('Sedang mengisi data testimoni...');

  for (const t of testimonials) {
    await prisma.testimonial.create({
      data: t,
    });
  }

  console.log('10 Testimoni berhasil ditambahkan!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });