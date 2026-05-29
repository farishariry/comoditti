import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';

export default function AdminPrograms({ programs }) {
    const [showForm, setShowForm] = useState(false);
    const [editItem, setEditItem] = useState(null);

    const handleDelete = (id) => {
        if (!confirm('Delete this program?')) return;
        router.delete(`/admin/programs/${id}`);
    };

    return (
        <div className="min-h-screen p-8" style={{ backgroundColor: '#2D4800' }}>
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-[#FFF4D7] text-3xl font-bold" style={{ fontFamily: 'Barriecito, cursive' }}>
                            Programs
                        </h1>
                        <a href="/admin/dashboard" className="text-[#FFF4D7] opacity-50 text-sm hover:opacity-80">
                            Back to Dashboard
                        </a>
                    </div>
                    <button
                        onClick={() => { setEditItem(null); setShowForm(true); }}
                        className="px-6 py-3 rounded-full font-bold text-sm"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                    >
                        + Add Program
                    </button>
                </div>

                {showForm && (
                    <ProgramForm item={editItem} onClose={() => setShowForm(false)} />
                )}

                <div className="flex flex-col gap-4 mt-6">
                    {programs.length === 0 ? (
                        <div className="text-center py-20 opacity-40" style={{ color: '#FFF4D7' }}>
                            No programs yet.
                        </div>
                    ) : programs.map((p) => (
                        <div key={p.id} className="rounded-2xl p-6 flex gap-6 items-center" style={{ backgroundColor: '#FFF4D7' }}>
                            {p.image ? (
                                <img src={`/storage/${p.image}`} alt={p.title} className="w-20 h-20 object-cover rounded-xl shrink-0" />
                            ) : (
                                <div className="w-20 h-20 rounded-xl shrink-0 flex items-center justify-center" style={{ backgroundColor: '#c8bfa0' }}>
                                    <span className="text-xs opacity-40">No img</span>
                                </div>
                            )}
                            <div className="flex-1">
                                <h3 className="font-bold text-lg mb-1" style={{ color: '#2D4800' }}>{p.title}</h3>
                                <p className="text-sm opacity-60 line-clamp-2" style={{ color: '#2D4800' }}>{p.description}</p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => { setEditItem(p); setShowForm(true); }}
                                    className="px-4 py-2 rounded-full text-sm font-semibold"
                                    style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(p.id)}
                                    className="px-4 py-2 rounded-full text-sm font-semibold"
                                    style={{ backgroundColor: '#c0392b', color: '#fff' }}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function ProgramForm({ item, onClose }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: item?.title || '',
        description: item?.description || '',
        image: null,
        order: item?.order || 0,
    });

    const submit = (e) => {
        e.preventDefault();
        const options = { forceFormData: true, onSuccess: () => { reset(); onClose(); } };
        if (item) {
            post(`/admin/programs/${item.id}?_method=PUT`, options);
        } else {
            post('/admin/programs', options);
        }
    };

    const inputStyle = { backgroundColor: '#f0ebe0', color: '#2D4800' };

    return (
        <div className="rounded-2xl p-8 mb-6" style={{ backgroundColor: '#436C00' }}>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-[#FFF4D7] text-xl font-bold">{item ? 'Edit Program' : 'Add Program'}</h2>
                <button onClick={onClose} className="text-[#FFF4D7] opacity-60 hover:opacity-100 text-xl">✕</button>
            </div>
            <form onSubmit={submit} className="grid md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-[#FFF4D7]">Title</label>
                    <input className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} value={data.title} onChange={e => setData('title', e.target.value)} placeholder="Program title" />
                    {errors.title && <p className="text-red-300 text-xs">{errors.title}</p>}
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-[#FFF4D7]">Order</label>
                    <input type="number" className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} value={data.order} onChange={e => setData('order', e.target.value)} />
                </div>
                <div className="flex flex-col gap-1 md:col-span-2">
                    <label className="text-sm font-semibold text-[#FFF4D7]">Description</label>
                    <textarea className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={inputStyle} rows={3} value={data.description} onChange={e => setData('description', e.target.value)} />
                    {errors.description && <p className="text-red-300 text-xs">{errors.description}</p>}
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold text-[#FFF4D7]">Image</label>
                    <input type="file" accept="image/*" className="text-sm text-[#FFF4D7]" onChange={e => setData('image', e.target.files[0])} />
                </div>
                <div className="flex gap-3 justify-end items-end">
                    <button type="button" onClick={onClose} className="px-6 py-3 rounded-full text-sm font-semibold opacity-60 text-[#FFF4D7]">Cancel</button>
                    <button type="submit" disabled={processing} className="px-8 py-3 rounded-full text-sm font-bold" style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}>
                        {processing ? 'Saving...' : item ? 'Update' : 'Add'}
                    </button>
                </div>
            </form>
        </div>
    );
}