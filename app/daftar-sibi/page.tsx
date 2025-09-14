export const metadata = { title: "Daftar SIBI" };

const letters = Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
const numbers = Array.from({ length: 10 }, (_, i) => (i + 1).toString());

function Card({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-20 h-20 rounded-md bg-blue-50 flex items-center justify-center text-xl font-semibold text-blue-800 border shadow-sm">
        {label}
      </div>
      <span className="text-xs text-gray-600">{label}</span>
    </div>
  );
}

export default function DaftarSibiPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-center mb-3">Daftar Isyarat SIBI</h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Berikut adalah daftar isyarat yang dapat dideteksi oleh aplikasi ini.</p>

      <div className="space-y-12">
        <div>
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-blue-600 inline-block rounded" /> Abjad (A - Z)
          </h2>
          <div className="grid grid-cols-4 sm:grid-cols-8 md:grid-cols-10 gap-6">
            {letters.map(l => <Card key={l} label={l} />)}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-blue-600 inline-block rounded" /> Angka (1 - 10)
          </h2>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-6">
            {numbers.map(n => <Card key={n} label={n} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
