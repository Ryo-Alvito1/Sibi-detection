import { InformationCircleIcon, CameraIcon, CheckCircleIcon, ArrowRightIcon } from "@heroicons/react/24/outline";

const steps = [
  {
    title: "1. Buka Halaman Deteksi",
    desc: 'Navigasi ke halaman "Deteksi SIBI" untuk memulai sesi.',
    icon: InformationCircleIcon,
  },
  {
    title: "2. Aktifkan Kamera",
    desc: "Izinkan browser untuk mengakses kamera perangkat Anda.",
    icon: CameraIcon,
  },
  {
    title: "3. Posisikan Tangan",
    desc: "Arahkan tangan Anda di depan kamera sesuai isyarat SIBI.",
    icon: CheckCircleIcon,
  },
  {
    title: "4. Lihat Hasil Prediksi",
    desc: "Sistem akan menampilkan prediksi huruf atau kata secara langsung.",
    icon: ArrowRightIcon,
  },
];

export const metadata = { title: "Petunjuk" };

export default function PetunjukPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-4">Cara Menggunakan Aplikasi</h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Ikuti 4 langkah mudah ini untuk memulai.</p>
      <div className="grid gap-6 md:grid-cols-4">
        {steps.map((s) => (
          <div key={s.title} className="bg-white rounded-xl p-6 text-center shadow-sm border">
            <div className="mx-auto mb-4 h-14 w-14 rounded-full bg-blue-50 flex items-center justify-center">
              <s.icon className="h-7 w-7 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2 leading-snug">{s.title}</h3>
            <p className="text-sm text-gray-600">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
