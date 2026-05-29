import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';

export default function AdminPartners({ partners }) {
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState(null);

    const handleDelete = (id) => {
        if (!confirm('Delete this partner?')) return;
        router.delete(`/admin/partners/${id}`);
    };

    return (
        <div className="min-h-screen p-8" style={{ backgroundColor: '#2D4800' }}>
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-[#FFF4D7] text-3xl font-bold" style={{ fontFamily: 'Barriecito, cursive' }}>Partners</h1>
                        <a href="/admin/dashboard" className="text-[#FFF4D7] opacity-50 text-sm hover:opacity-80">Back to Dashboard</a>
                    </div>
                    <button onClick={() => { setEditItem(null); setShowForm(true); }} className="px-6 py-3 rounded-full font-bold text-sm" style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}>
                        + Add Partner
                    </button>
                </div>

                {showForm && <PartnerForm item={editItem} onClose={() => setShowForm(false)} />}

                <div className="grid md:grid-cols-3 gap-4 mt-6">
                    {partners.length === 0 ? (
                        <div className="col-span-3 text-center py-20 opacity-40" style={{ color: '#FFF4D7' }}>No partners yet.</div>
                    ) : partners.map((p) => (
                        <div key={p.id} className="rounded-2xl p-5 flex flex-col gap-3" style={{ backgroundColor: '#FFF4D7' }}>
                            {p.logo ? (
                                <img src={`/storage/${p.logo}`} alt={p.name} className="w-full h-32 object-contain rounded-xl" />
                            ) : (
                                <div className="w-full h-32 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#c8bfa0' }}>
                                    <span className="text-xs opacity-40">No logo</span>
                                </div>
                            )}
                            <p className="font-bold text-center" style={{ color: '#2D4800' }}>{p.name}</p>
                            <div className="flex gap-2">
                                <button onClick={() => { setEditItem(p); setShowForm(true); }} className="flex-1 py-2 rounded-full text-sm font-semibold" style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}>Edit</button>
                                <button onClick={() => handleDelete(p.id)} className="flex-1 py-2 rounded-full text-sm font-semibold" style={{ backgroundColor: '#c0392b', color: '#fff' }}>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function PartnerForm({ item, onClose }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: item?.name || '',
        logo: null,
    });

    const submit = (e) => {
        e.preventDefault();
        const options = { forceFormData: true, onSuccess: () => { reset(); onClose(); } };
        if (item) {
            post(`/admin/partners/${item.id}?_method=PUT`, options);
        } else {
            post('/admin/partners', options);
        }
    };

    return (
        <div className="rounded-2xl p-8 mb-6" style={{ backgroundColor: '#436C00' }}>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-[#FFF4D7] text-xl font-bold">{item ? 'Edit Partner' : 'Add Partner'}</h2>
                <button onClick={onClose} className="text-[#FFF4D7] opacity-60 hover:opacity-100 text-xl">✕</button>
            </div>
            <form onSubmit={submit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-[#FFF4D7]">Name</label>
                    <input className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={{ backgroundColor: '#f0ebe0', color: '#2D4800' }} value={data.name} onChange={e => setData('name', e.target.value)} placeholder="Partner name" />
                    {errors.name && <p className="text-red-300 text-xs">{errors.name}</p>}
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-[#FFF4D7]">Logo</label>
                    <input type="file" accept="image/*" className="text-sm text-[#FFF4D7]" onChange={e => setData('logo', e.target.files[0])} />
                </div>
                <div className="flex gap-3 justify-end">
                    <button type="button" onClick={onClose} className="px-6 py-3 rounded-full text-sm font-semibold opacity-60 text-[#FFF4D7]">Cancel</button>
                    <button type="submit" disabled={processing} className="px-8 py-3 rounded-full text-sm font-bold" style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}>
                        {processing ? 'Saving...' : item ? 'Update' : 'Add'}
                    </button>
                </div>
            </form>
        </div>
    );
}