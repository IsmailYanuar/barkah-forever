import React, { useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Printer, ArrowLeft, MapPin, Wallet } from 'lucide-react';

const formatHarga = (n) => (n === 0 ? 'Gratis' : `Rp ${Number(n || 0).toLocaleString('id-ID')}`);
const formatTanggal = (iso) =>
  new Date(iso).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' });

const HalamanInvoice = () => {
  const { state } = useLocation();
  const order = state?.order;

  const paymentLabel = useMemo(() => {
    switch (order?.paymentMethod) {
      case 'gopay': return 'Gopay / E-Wallet';
      case 'bca':   return 'BCA Virtual Account';
      case 'cod':   return 'Cash on Delivery';
      default:      return '-';
    }
  }, [order]);

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-8 text-center">
          <p className="mb-6">Tidak ada data invoice. Silakan lakukan checkout terlebih dahulu.</p>
          <Link to="/" className="inline-flex items-center px-5 py-3 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700">
            <ArrowLeft size={18} className="mr-2" /> Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-gray-100 pt-24 pb-24 px-4 print:pt-4 print:pb-4">
      <div className="container mx-auto max-w-3xl">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-green-600 dark:text-green-400" size={28} />
              <div>
                <h1 className="text-2xl font-extrabold">Pembayaran Berhasil</h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {formatTanggal(order.createdAt)}
                </p>
              </div>
            </div>
            <button
              onClick={() => window.print()}
              className="hidden print:hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-900 text-white dark:bg-gray-700 hover:opacity-90"
            >
              <Printer size={18} /> Cetak
            </button>
          </div>

          <div className="mt-4 grid sm:grid-cols-3 gap-3 text-sm">
            <div className="bg-gray-50 dark:bg-gray-700/40 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
              <div className="text-gray-500 dark:text-gray-400">No. Invoice</div>
              <div className="font-bold">{order.orderId}</div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/40 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
              <div className="text-gray-500 dark:text-gray-400">Metode Pembayaran</div>
              <div className="font-bold flex items-center gap-2">
                <Wallet size={16} className="text-green-600 dark:text-green-400" /> {paymentLabel}
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-700/40 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
              <div className="text-gray-500 dark:text-gray-400">Status</div>
              <div className="font-bold text-green-600 dark:text-green-400">PAID</div>
            </div>
          </div>
        </div>

        {/* Alamat */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 mb-6">
          <h2 className="font-extrabold mb-3">Alamat Pengiriman</h2>
          <div className="flex items-start gap-3 text-sm">
            <MapPin size={18} className="text-green-600 dark:text-green-400 mt-0.5" />
            <div>
              <div className="font-semibold">{order.address.title}</div>
              <div className="text-gray-600 dark:text-gray-400">{order.address.detail}</div>
              <div className="text-gray-600 dark:text-gray-400 mt-1">Estimasi: {order.eta}</div>
            </div>
          </div>
        </div>

        {/* Tabel Items */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 mb-6 overflow-hidden">
          <h2 className="font-extrabold mb-4">Rincian Pesanan</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400">
                  <th className="py-2">Item</th>
                  <th className="py-2">UMKM</th>
                  <th className="py-2">Catatan</th>
                  <th className="py-2">Qty</th>
                  <th className="py-2">Harga</th>
                  <th className="py-2 text-right">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((it) => (
                  <tr key={it.id} className="border-b border-gray-100 dark:border-gray-700/60">
                    <td className="py-3 font-semibold">{it.nama}</td>
                    <td className="py-3">{it.umkmNama}</td>
                    <td className="py-3 text-gray-600 dark:text-gray-400">{it.note || '-'}</td>
                    <td className="py-3">x{it.qty}</td>
                    <td className="py-3">{formatHarga(it.harga)}</td>
                    <td className="py-3 text-right font-bold">{formatHarga(it.subtotal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ringkasan Total */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 mb-8">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
              <span className="font-semibold">{formatHarga(order.subtotal)}</span>
            </div>

            {order.discountAmount > 0 && (
              <div className="flex justify-between text-red-600 dark:text-red-400">
                <span className="font-medium">
                  Diskon {order.discountCode ? `(${order.discountCode})` : ''}
                </span>
                <span className="font-bold">- {formatHarga(order.discountAmount)}</span>
              </div>
            )}

            <div className="h-px bg-gray-200 dark:bg-gray-700 my-3" />
            <div className="flex justify-between items-center">
              <span className="text-base font-bold">Total</span>
              <span className="text-2xl font-extrabold text-green-700 dark:text-green-400">
                {formatHarga(order.total)}
              </span>
            </div>
          </div>
        </div>

        {/* Aksi */}
        <div className="flex flex-wrap gap-3 justify-center print:hidden">
          <Link
            to="/"
            className="inline-flex items-center px-5 py-3 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-bold hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            <ArrowLeft size={18} className="mr-2" /> Kembali ke Beranda
          </Link>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center px-5 py-3 rounded-lg bg-green-600 text-white font-bold hover:bg-green-700"
          >
            <Printer size={18} className="mr-2" /> Cetak / Simpan PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default HalamanInvoice;
