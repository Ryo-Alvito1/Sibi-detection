import Link from "next/link";

export default function Home() {
  return (
    <section className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-24 text-center">
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
        Pengenalan Sistem Isyarat <span className="block text-blue-600">Bahasa Indonesia (SIBI)</span>
      </h1>
      <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg text-gray-600">
        Aplikasi web inovatif untuk mendeteksi huruf dan kata dalam SIBI secara real-time menggunakan kamera Anda. Belajar bahasa isyarat menjadi lebih mudah dan interaktif.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/petunjuk"
          className="inline-flex items-center justify-center rounded-md border border-blue-200 bg-blue-50 px-6 py-3 text-sm font-medium text-blue-700 hover:bg-blue-100"
        >
          Petunjuk Penggunaan
        </Link>
        <Link
          href="/deteksi"
          className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-medium text-white shadow hover:bg-blue-700"
        >
          Mulai Deteksi SIBI
        </Link>
        <Link
          href="/daftar-sibi"
          className="inline-flex items-center justify-center rounded-md border px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Lihat Daftar SIBI
        </Link>
      </div>
    </section>
  );
}
