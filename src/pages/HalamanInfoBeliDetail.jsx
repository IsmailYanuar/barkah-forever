import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { Link, useNavigate } from 'react-router-dom';


import {
  Plus, Minus, Trash2, ArrowLeft, Edit3,
  MapPin, Ticket, Clock, CheckSquare, Square,
  AlertTriangle, Pencil, Trash, PlusCircle, ChevronDown
} from 'lucide-react';

const LS_ADDR_KEY = 'dl_addresses';
const LS_NOTES_KEY = 'dl_checkout_notes';

const formatHarga = (harga) => {
  if (harga === null || harga === undefined) return '';
  if (harga === 0) return 'Gratis';
  return `Rp ${harga.toLocaleString('id-ID')}`;
};

const Checkbox = ({ checked, label }) => (
  <label className="flex items-center gap-2 cursor-pointer">
    {checked ? (
      <CheckSquare className="text-green-600 dark:text-green-400" size={20} />
    ) : (
      <Square className="text-gray-400 dark:text-gray-500" size={20} />
    )}
    <span className="font-medium text-gray-700 dark:text-gray-200">{label}</span>
  </label>
);

const PaymentOption = ({ id, label, selected, onSelect }) => (
  <div
    onClick={() => onSelect(id)}
    className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-all
      ${
        selected === id
          ? 'border-green-600 ring-2 ring-green-600 bg-green-50 dark:bg-green-900/30'
          : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600'
      }`}
  >
    <span className="font-semibold text-gray-700 dark:text-gray-100">{label}</span>
    <div
      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center 
        ${selected === id ? 'border-green-600' : 'border-gray-400 dark:border-gray-500'}`}
    >
      {selected === id && <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>}
    </div>
  </div>
);

const HalamanInfoBeliDetail = () => {
  const {
    checkoutItems,
    decreaseCheckoutQuantity,
    addToCheckout,
    getCheckoutTotalPrice,
    updateCheckoutItemNote,
    disableCheckoutMode,
    discountCode,
    discountAmount,
    getCheckoutFinalPrice,
    applyDiscountCode
  } = useCart();

  const navigate = useNavigate();

  const totalHargaBruto = getCheckoutTotalPrice();
  const totalHargaNetto = getCheckoutFinalPrice();
  const [useStudentVoucher, setUseStudentVoucher] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('gopay');
  const [manualPromoCode, setManualPromoCode] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addrForm, setAddrForm] = useState({ title: '', detail: '' });
  const [addrOpen, setAddrOpen] = useState(false);
  const addrBoxRef = useRef(null);
  const [notes, setNotes] = useState({});

  useEffect(() => {
    disableCheckoutMode();

    // load addresses
    try {
      const saved = JSON.parse(localStorage.getItem(LS_ADDR_KEY) || '[]');
      if (saved.length === 0) {
        const def = [{
          id: 'addr-default',
          title: 'Fakultas Ilmu Komputer',
          detail: 'Gedung Baru Fasilkom, Kampus UI Depok'
        }];
        setAddresses(def);
        setSelectedAddressId(def[0].id);
        localStorage.setItem(LS_ADDR_KEY, JSON.stringify(def));
      } else {
        setAddresses(saved);
        setSelectedAddressId(saved[0]?.id || '');
      }
    } catch {
      const def = [{
        id: 'addr-default',
        title: 'Fakultas Ilmu Komputer',
        detail: 'Gedung Baru Fasilkom, Kampus UI Depok'
      }];
      setAddresses(def);
      setSelectedAddressId(def[0].id);
      localStorage.setItem(LS_ADDR_KEY, JSON.stringify(def));
    }

    if (discountCode) {
      setPromoFeedback('success');
      setManualPromoCode(discountCode);
    }
  }, [discountCode, disableCheckoutMode]);

  // init notes when items change
  useEffect(() => {
    const initial = {};
    checkoutItems.forEach(it => { initial[it.id] = it.note || ''; });
    try {
      const saved = JSON.parse(localStorage.getItem(LS_NOTES_KEY) || '{}');
      Object.keys(saved).forEach(k => {
        if (initial[k] === undefined) initial[k] = saved[k];
      });
    } catch {}
    setNotes(initial);
  }, [checkoutItems]);

  // close dropdown on click outside
  useEffect(() => {
    const handler = (e) => {
      if (!addrBoxRef.current) return;
      if (!addrBoxRef.current.contains(e.target)) setAddrOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleApplyManualPromo = () => {
    const code = manualPromoCode.trim().toUpperCase();
    if (!code) return;
    applyDiscountCode(code);
    setTimeout(() => {
      if (discountCode === code) setPromoFeedback('success');
      else setPromoFeedback('failed');
    }, 100);
  };

  // notes
  const persistNotes = (obj) => {
    try { localStorage.setItem(LS_NOTES_KEY, JSON.stringify(obj)); } catch {}
  };
  const handleNoteTyping = (id, value) => {
    setNotes(prev => ({ ...prev, [id]: value }));
  };
  const commitNote = (id) => {
    const val = notes[id] ?? '';
    updateCheckoutItemNote(id, val);
    setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(LS_NOTES_KEY) || '{}');
        saved[id] = val;
        persistNotes(saved);
      } catch {
        persistNotes({ [id]: val });
      }
    }, 0);
  };

  // address CRUD
  const openAddAddress = () => {
    setEditingAddressId(null);
    setAddrForm({ title: '', detail: '' });
    setShowAddressForm(true);
  };
  const openEditAddress = () => {
    if (!selectedAddressId) return;
    const cur = addresses.find(a => a.id === selectedAddressId);
    if (!cur) return;
    setEditingAddressId(cur.id);
    setAddrForm({ title: cur.title, detail: cur.detail });
    setShowAddressForm(true);
  };
  const saveAddressesToLS = (arr) => {
    setAddresses(arr);
    try { localStorage.setItem(LS_ADDR_KEY, JSON.stringify(arr)); } catch {}
  };
  const submitAddressForm = (e) => {
    e.preventDefault();
    const title = addrForm.title.trim();
    const detail = addrForm.detail.trim();
    if (!title || !detail) return;

    if (editingAddressId) {
      const next = addresses.map(a => a.id === editingAddressId ? { ...a, title, detail } : a);
      saveAddressesToLS(next);
      setSelectedAddressId(editingAddressId);
    } else {
      const id = `addr-${Date.now().toString().slice(-8)}`;
      const next = [...addresses, { id, title, detail }];
      saveAddressesToLS(next);
      setSelectedAddressId(id);
    }
    setShowAddressForm(false);
    setEditingAddressId(null);
    setAddrForm({ title: '', detail: '' });
  };
  const deleteCurrentAddress = () => {
    if (!selectedAddressId) return;
    if (addresses.length <= 1) {
      alert('Minimal harus ada satu alamat.');
      return;
    }
    const ok = confirm('Hapus alamat ini?');
    if (!ok) return;
    const next = addresses.filter(a => a.id !== selectedAddressId);
    saveAddressesToLS(next);
    setSelectedAddressId(next[0]?.id || '');
  };

  // payment → invoice
  const handlePayment = () => {
    const orderId = `INV-${Date.now().toString().slice(-8)}`;
    const now = new Date();
    const addr = addresses.find(a => a.id === selectedAddressId) || { title: '', detail: '' };

    const orderData = {
      orderId,
      createdAt: now.toISOString(),
      address: { title: addr.title, detail: addr.detail },
      paymentMethod: selectedPayment,
      items: checkoutItems.map((it) => ({
        id: it.id,
        nama: it.nama,
        umkmNama: it.umkmNama,
        qty: it.quantity,
        harga: it.harga,
        note: notes[it.id] ?? it.note ?? '',
        subtotal: it.harga * it.quantity,
      })),
      subtotal: totalHargaBruto,
      discountCode: discountCode || null,
      discountAmount: discountAmount || 0,
      total: totalHargaNetto,
      eta: '15–20 Menit',
      status: 'PAID',
    };

    navigate('/invoice', { state: { order: orderData } });
  };

  const currentAddress = addresses.find(a => a.id === selectedAddressId);

  // ====== RENDER ======
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-gray-100 p-4 pt-24 pb-32">
      <div className="container mx-auto max-w-2xl">

        {/* Header */}
        <div className="flex items-center mb-6">
          <Link
            to="/"
            className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 p-2"
          >
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-3xl font-bold ml-2 text-gray-900 dark:text-white">
            Checkout Detail
          </h1>
        </div>

        {checkoutItems.length === 0 ? (
          <div className="text-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-10 rounded-lg shadow">
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              Keranjang checkout Anda kosong.
            </p>
            <Link
              to="/"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-3 rounded-lg transition-colors"
            >
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="space-y-6">

            {/* 1. ALAMAT PENGIRIMAN */}
            <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-4 rounded-lg shadow">
              <h2 className="font-bold text-lg mb-3 dark:text-white">Alamat Pengiriman</h2>

              {/* Custom dropdown + actions */}
              <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3">
                <div className="relative flex-1" ref={addrBoxRef}>
                  <button
                    type="button"
                    onClick={() => setAddrOpen(o => !o)}
                    className="w-full inline-flex items-center gap-3 pl-10 pr-10 py-2 rounded-lg border 
                               border-gray-300 dark:border-gray-600
                               bg-white dark:bg-gray-700
                               text-left text-gray-900 dark:text-gray-100
                               hover:bg-gray-50 dark:hover:bg-gray-600
                               focus:ring-2 focus:ring-green-400"
                  >
                    <MapPin size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-green-600 dark:text-green-400" />
                    <span className="truncate">
                      {currentAddress ? currentAddress.title : 'Pilih alamat'}
                    </span>
                    <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 transition-transform ${addrOpen ? 'rotate-180' : ''}`} size={18} />
                  </button>

                  {addrOpen && (
                    <div
                      className="absolute z-50 mt-1 w-full max-h-56 overflow-auto rounded-lg border
                                 border-gray-200 dark:border-gray-600
                                 bg-white dark:bg-gray-700 shadow-lg"
                    >
                      {addresses.map(a => (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => { setSelectedAddressId(a.id); setAddrOpen(false); }}
                          className={`w-full text-left px-4 py-3 border-b last:border-b-0
                                      border-gray-100 dark:border-gray-600
                                      hover:bg-gray-50 dark:hover:bg-gray-600
                                      ${selectedAddressId === a.id ? 'bg-gray-50 dark:bg-gray-600' : ''}`}
                        >
                          <div className="font-semibold text-gray-800 dark:text-gray-100">{a.title}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-300 line-clamp-1">{a.detail}</div>
                        </button>
                      ))}
                      {addresses.length === 0 && (
                        <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-300">Belum ada alamat.</div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={openAddAddress}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                    type="button"
                  >
                    <PlusCircle size={16} /> Tambah
                  </button>
                  <button
                    onClick={openEditAddress}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600"
                    type="button"
                  >
                    <Pencil size={16} /> Edit
                  </button>
                  <button
                    onClick={deleteCurrentAddress}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
                    type="button"
                  >
                    <Trash size={16} /> Hapus
                  </button>
                </div>
              </div>

              {currentAddress && (
                <div className="text-sm bg-gray-50 dark:bg-gray-700/60 border border-gray-200 dark:border-gray-600 rounded-lg p-3">
                  <p className="font-semibold text-gray-800 dark:text-gray-100">{currentAddress.title}</p>
                  <p className="text-gray-600 dark:text-gray-300">{currentAddress.detail}</p>
                </div>
              )}

              {showAddressForm && (
                <form onSubmit={submitAddressForm} className="mt-4 space-y-3">
                  <div>
                    <label className="block text-sm mb-1 text-gray-700 dark:text-gray-200">Judul Alamat</label>
                    <input
                      type="text"
                      value={addrForm.title}
                      onChange={(e) => setAddrForm(s => ({ ...s, title: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                      placeholder="Misal: Kos, Fasilkom, Rumah"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-1 text-gray-700 dark:text-gray-200">Detail Alamat</label>
                    <textarea
                      value={addrForm.detail}
                      onChange={(e) => setAddrForm(s => ({ ...s, detail: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100"
                      placeholder="Tulis detail alamat lengkap…"
                      required
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => { setShowAddressForm(false); setEditingAddressId(null); }}
                      className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                    >
                      Simpan
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* 2. LIST PESANAN */}
            <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg shadow">
              <h2 className="font-bold text-lg p-4 dark:text-white">Pesanan Anda</h2>

              <div className="space-y-4 p-4 border-t border-gray-200 dark:border-gray-700">
                {checkoutItems.map(item => (
                  <div key={item.id} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0">
                    <div className="flex items-center">
                      <div className="flex-1">
                        <h2 className="font-bold text-lg text-gray-800 dark:text-gray-100">{item.nama}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.umkmNama}</p>
                        <p className="text-lg font-semibold text-green-700 dark:text-green-400 mt-1">
                          {formatHarga(item.harga * item.quantity)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decreaseCheckoutQuantity(item)}
                          className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
                        >
                          {item.quantity === 1 ? (
                            <Trash2 size={16} className="text-red-500" />
                          ) : (
                            <Minus size={16} />
                          )}
                        </button>

                        <span className="font-bold text-lg w-8 text-center">{item.quantity}</span>

                        <button
                          onClick={() => addToCheckout(item)}
                          className="p-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Catatan */}
                    <div className="mt-4 relative">
                      <Edit3 size={16} className="absolute left-3 top-3 text-gray-400 dark:text-gray-500" />
                      <input
                        type="text"
                        placeholder="Catatan untuk UMKM..."
                        value={notes[item.id] ?? item.note ?? ''}
                        onChange={(e) => handleNoteTyping(item.id, e.target.value)}
                        onBlur={() => commitNote(item.id)}
                        onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-green-400 outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. VOUCHER & DISKON */}
            <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-4 rounded-lg shadow">
              <h2 className="font-bold text-lg mb-3 dark:text-white">Voucher & Diskon</h2>

              <div className="relative mb-3">
                <Ticket size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  placeholder="Masukkan kode voucher..."
                  value={manualPromoCode}
                  onChange={(e) => { setManualPromoCode(e.target.value); setPromoFeedback(null); }}
                  className="w-full pl-10 pr-20 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                />
                <button
                  onClick={handleApplyManualPromo}
                  className="absolute right-1 top-1 bottom-1 bg-green-600 hover:bg-green-700 text-white font-bold px-4 rounded-lg text-sm transition-colors"
                >
                  Pakai
                </button>
              </div>

              {promoFeedback === 'success' && (
                <div className="bg-green-100 dark:bg-green-900 dark:text-green-300 text-green-700 p-3 rounded-lg flex items-center gap-2 mb-3">
                  <CheckSquare size={20} /> Promo {discountCode} berhasil diterapkan!
                </div>
              )}
              {promoFeedback === 'failed' && (
                <div className="bg-red-100 dark:bg-red-900 dark:text-red-300 text-red-700 p-3 rounded-lg flex items-center gap-2 mb-3">
                  <AlertTriangle size={20} /> Kode promo tidak valid atau sudah kadaluarsa.
                </div>
              )}

              <div onClick={() => setUseStudentVoucher(v => !v)}>
                <Checkbox checked={useStudentVoucher} label="Gunakan Voucher Mahasiswa 🎓" />
              </div>
            </div>

            {/* 4. ESTIMASI WAKTU */}
            <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-4 rounded-lg shadow">
              <div className="flex items-center gap-3">
                <Clock size={20} className="text-green-600 dark:text-green-400" />
                <div className="text-sm">
                  <p className="font-semibold text-gray-800 dark:text-gray-100">Estimasi Waktu Tiba</p>
                  <p className="text-gray-600 dark:text-gray-400">15 - 20 Menit</p>
                </div>
              </div>
            </div>

            {/* 5. METODE PEMBAYARAN */}
            <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-4 rounded-lg shadow">
              <h2 className="font-bold text-lg mb-3 dark:text-white">Metode Pembayaran</h2>
              <div className="space-y-3">
                <PaymentOption id="gopay" label="Gopay / E-Wallet" selected={selectedPayment} onSelect={setSelectedPayment} />
                <PaymentOption id="bca" label="BCA Virtual Account" selected={selectedPayment} onSelect={setSelectedPayment} />
                <PaymentOption id="cod" label="Cash on Delivery" selected={selectedPayment} onSelect={setSelectedPayment} />
              </div>
            </div>

            {/* 6. TOTAL */}
            <div className="mt-6 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 p-6 rounded-lg shadow">
              {discountAmount > 0 && (
                <>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-500 dark:text-gray-400">Subtotal:</span>
                    <span className="text-lg font-medium text-gray-500 dark:text-gray-400 line-through">
                      {formatHarga(totalHargaBruto)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mb-4 text-red-600 dark:text-red-400">
                    <span className="text-lg font-medium">Diskon ({discountCode}):</span>
                    <span className="text-xl font-bold">- {formatHarga(discountAmount)}</span>
                  </div>
                </>
              )}

              <div className="flex justify-between items-center mb-4 border-t border-gray-300 dark:border-gray-600 pt-4">
                <span className="text-lg font-medium text-gray-700 dark:text-gray-200">Total Pembayaran:</span>
                <span className="text-3xl font-bold text-green-700 dark:text-green-400">
                  {formatHarga(totalHargaNetto)}
                </span>
              </div>

              <button
                onClick={handlePayment}
                className="w-full bg-gradient-to-r from-yellow-400 to-green-500 text-white font-bold py-3 rounded-lg text-lg hover:shadow-lg transition-all"
              >
                Bayar Sekarang
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HalamanInfoBeliDetail;
