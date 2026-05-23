import { useState } from 'react';
import MainLayout from '@/Layouts/MainLayout';

export default function Calculator({ beans }) {
    return (
        <MainLayout>
            <CalculatorSection beans={beans} />
            <Footer />
        </MainLayout>
    );
}

function CalculatorSection({ beans }) {
    const [form, setForm] = useState({
        beanId: '',
        quantity: '',
        unit: 'kg',
        margin: '',
        shippingCost: '',
    });

    const [result, setResult] = useState(null);

    const unitConversion = { kg: 1, gram: 0.001, ton: 1000 };

    const selectedBean = beans.find(b => b.id === parseInt(form.beanId));

    const calculate = () => {
        if (!selectedBean || !form.quantity) return;

        const pricePerKg = parseFloat(selectedBean.price);
        const quantity = parseFloat(form.quantity);
        const margin = parseFloat(form.margin) || 0;
        const shipping = parseFloat(form.shippingCost) || 0;

        const quantityInKg = quantity * unitConversion[form.unit];
        const baseTotal = pricePerKg * quantityInKg;
        const marginAmount = baseTotal * (margin / 100);
        const grandTotal = baseTotal + marginAmount + shipping;

        setResult({
            beanName: selectedBean.name,
            origin: selectedBean.origin,
            pricePerKg,
            quantityInKg,
            baseTotal,
            marginAmount,
            shipping,
            grandTotal,
            pricePerUnit: grandTotal / quantity,
        });
    };

    const reset = () => {
        setForm({ beanId: '', quantity: '', unit: 'kg', margin: '', shippingCost: '' });
        setResult(null);
    };

    const fmt = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`;

    return (
        <section className="min-h-screen px-6 py-24" style={{ backgroundColor: '#FFF4D7' }}>
            <div className="max-w-2xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold mb-2 text-center" style={{ color: '#2D4800' }}>
                    Bean Price Calculator
                </h1>
                <p className="text-center mb-12 opacity-60 text-sm" style={{ color: '#2D4800' }}>
                    Calculate total cost for your green bean order
                </p>

                <div className="rounded-3xl p-8 mb-6" style={{ backgroundColor: '#2D4800' }}>
                    <div className="flex flex-col gap-5">

                        {/* Bean selector */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>
                                Select Bean
                            </label>
                            {beans.length === 0 ? (
                                <p className="text-sm opacity-50" style={{ color: '#FFF4D7' }}>
                                    No beans available yet.
                                </p>
                            ) : (
                                <select
                                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                                    style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                    value={form.beanId}
                                    onChange={e => setForm({ ...form, beanId: e.target.value })}
                                >
                                    <option value="">-- Choose a bean --</option>
                                    {beans.map(bean => (
                                        <option key={bean.id} value={bean.id}>
                                            {bean.name} ({bean.origin}) — {fmt(bean.price)}/kg
                                        </option>
                                    ))}
                                </select>
                            )}
                        </div>

                        {/* Selected bean info */}
                        {selectedBean && (
                            <div className="rounded-xl px-4 py-3 flex justify-between items-center" style={{ backgroundColor: '#436C00' }}>
                                <div>
                                    <p className="text-sm font-bold" style={{ color: '#FFF4D7' }}>{selectedBean.name}</p>
                                    <p className="text-xs opacity-60" style={{ color: '#FFF4D7' }}>{selectedBean.origin} — {selectedBean.variety}</p>
                                </div>
                                <p className="text-sm font-bold" style={{ color: '#FFF4D7' }}>
                                    {fmt(selectedBean.price)}/kg
                                </p>
                            </div>
                        )}

                        {/* Quantity + Unit */}
                        <div className="flex gap-3">
                            <div className="flex flex-col gap-2 flex-1">
                                <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>
                                    Quantity
                                </label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                                    style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                    placeholder="e.g. 100"
                                    value={form.quantity}
                                    onChange={e => setForm({ ...form, quantity: e.target.value })}
                                />
                            </div>
                            <div className="flex flex-col gap-2 w-28">
                                <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>
                                    Unit
                                </label>
                                <select
                                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                                    style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                    value={form.unit}
                                    onChange={e => setForm({ ...form, unit: e.target.value })}
                                >
                                    <option value="kg">kg</option>
                                    <option value="gram">gram</option>
                                    <option value="ton">ton</option>
                                </select>
                            </div>
                        </div>

                        {/* Margin */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>
                                Margin (%) — optional
                            </label>
                            <input
                                type="number"
                                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                                style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                placeholder="e.g. 15"
                                value={form.margin}
                                onChange={e => setForm({ ...form, margin: e.target.value })}
                            />
                        </div>

                        {/* Shipping */}
                        <div className="flex flex-col gap-2">
                            <label className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>
                                Shipping Cost (Rp) — optional
                            </label>
                            <input
                                type="number"
                                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                                style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                placeholder="e.g. 50000"
                                value={form.shippingCost}
                                onChange={e => setForm({ ...form, shippingCost: e.target.value })}
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 mt-2">
                            <button
                                onClick={calculate}
                                disabled={!selectedBean || !form.quantity}
                                className="flex-1 py-3 rounded-full font-bold text-sm disabled:opacity-40"
                                style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                            >
                                Calculate
                            </button>
                            <button
                                onClick={reset}
                                className="px-6 py-3 rounded-full font-bold text-sm opacity-60 hover:opacity-100"
                                style={{ color: '#FFF4D7', border: '1.5px solid #FFF4D7' }}
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                </div>

                {/* Result */}
                {result && (
                    <div className="rounded-3xl p-8" style={{ backgroundColor: '#436C00' }}>
                        <h2 className="text-xl font-bold mb-6" style={{ color: '#FFF4D7' }}>
                            Calculation Result
                        </h2>
                        <div className="flex flex-col gap-3">
                            <ResultRow label="Bean" value={`${result.beanName} (${result.origin})`} />
                            <ResultRow label="Price/kg" value={fmt(result.pricePerKg)} />
                            <ResultRow label="Quantity" value={`${result.quantityInKg.toLocaleString('id-ID')} kg`} />
                            <ResultRow label="Base Total" value={fmt(result.baseTotal)} />
                            {result.marginAmount > 0 && (
                                <ResultRow label="Margin" value={`+ ${fmt(result.marginAmount)}`} />
                            )}
                            {result.shipping > 0 && (
                                <ResultRow label="Shipping" value={`+ ${fmt(result.shipping)}`} />
                            )}
                            <div className="border-t my-2" style={{ borderColor: 'rgba(255,244,215,0.2)' }} />
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold" style={{ color: '#FFF4D7' }}>Grand Total</span>
                                <span className="text-2xl font-bold" style={{ color: '#FFF4D7' }}>{fmt(result.grandTotal)}</span>
                            </div>
                            <p className="text-xs opacity-60 text-right" style={{ color: '#FFF4D7' }}>
                                {fmt(result.pricePerUnit)} per {form.unit}
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

function ResultRow({ label, value }) {
    return (
        <div className="flex justify-between items-center">
            <span className="text-sm opacity-70" style={{ color: '#FFF4D7' }}>{label}</span>
            <span className="text-sm font-semibold" style={{ color: '#FFF4D7' }}>{value}</span>
        </div>
    );
}

function Footer() {
    return (
        <footer className="px-6 py-12 border-t" style={{ backgroundColor: '#FFF4D7', borderColor: 'rgba(45,72,0,0.15)' }}>
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-2xl" style={{ fontFamily: 'Barriecito, cursive', color: '#2D4800' }}>COMODITTI</p>
                <p className="opacity-50 text-sm" style={{ color: '#2D4800' }}>2025 Comoditti. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="/" className="opacity-60 text-sm hover:opacity-100" style={{ color: '#2D4800' }}>Home</a>
                    <a href="/products" className="opacity-60 text-sm hover:opacity-100" style={{ color: '#2D4800' }}>Products</a>
                    <a href="/contact" className="opacity-60 text-sm hover:opacity-100" style={{ color: '#2D4800' }}>Contact</a>
                </div>
            </div>
        </footer>
    );
}