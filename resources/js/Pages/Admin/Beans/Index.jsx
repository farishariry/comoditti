import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';

export default function AdminBeans({ beans }) {
    const [showForm, setShowForm] = useState(false);
    const [editBean, setEditBean] = useState(null);

    const handleDelete = (id) => {
        if (!confirm('Delete this bean?')) return;
        router.delete(`/admin/beans/${id}`);
    };

    const handleEdit = (bean) => {
        setEditBean(bean);
        setShowForm(true);
    };

    const handleAdd = () => {
        setEditBean(null);
        setShowForm(true);
    };

    return (
        <div className="min-h-screen p-8" style={{ backgroundColor: '#2D4800' }}>
            <div className="max-w-5xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-[#FFF4D7] text-3xl font-bold" style={{ fontFamily: 'Barriecito, cursive' }}>
                            Coffee Beans
                        </h1>
                        <a href="/admin/dashboard" className="text-[#FFF4D7] opacity-50 text-sm hover:opacity-80">
                            ← Back to Dashboard
                        </a>
                    </div>
                    <button
                        onClick={handleAdd}
                        className="px-6 py-3 rounded-full font-bold text-sm"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                    >
                        + Add Bean
                    </button>
                </div>

                {showForm && (
                    <BeanForm
                        bean={editBean}
                        onClose={() => setShowForm(false)}
                    />
                )}

                <div className="flex flex-col gap-4 mt-8">
                    {beans.length === 0 ? (
                        <div className="text-center py-20 opacity-40" style={{ color: '#FFF4D7' }}>
                            No beans yet. Add your first one.
                        </div>
                    ) : (
                        beans.map((bean) => (
                            <div
                                key={bean.id}
                                className="rounded-2xl p-6 flex gap-6 items-center"
                                style={{ backgroundColor: '#FFF4D7' }}
                            >
                                {bean.image ? (
                                    <img
                                        src={`/storage/${bean.image}`}
                                        alt={bean.name}
                                        className="w-20 h-20 object-cover rounded-xl shrink-0"
                                    />
                                ) : (
                                    <div
                                        className="w-20 h-20 rounded-xl shrink-0 flex items-center justify-center"
                                        style={{ backgroundColor: '#c8bfa0' }}
                                    >
                                        <span className="text-xs opacity-40">No img</span>
                                    </div>
                                )}
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-lg" style={{ color: '#2D4800' }}>{bean.name}</h3>
                                        <span
                                            className="text-xs px-2 py-0.5 rounded-full"
                                            style={{ backgroundColor: bean.is_active ? '#436C00' : '#999', color: '#fff' }}
                                        >
                                            {bean.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                    <p className="text-sm opacity-60 mb-1" style={{ color: '#2D4800' }}>
                                        {bean.origin} — {bean.variety}
                                    </p>
                                    <p className="font-bold" style={{ color: '#436C00' }}>
                                        Rp {Number(bean.price).toLocaleString('id-ID')}/kg
                                    </p>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handleEdit(bean)}
                                        className="px-4 py-2 rounded-full text-sm font-semibold"
                                        style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(bean.id)}
                                        className="px-4 py-2 rounded-full text-sm font-semibold"
                                        style={{ backgroundColor: '#c0392b', color: '#fff' }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

function BeanForm({ bean, onClose }) {
    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: bean?.name || '',
        origin: bean?.origin || '',
        variety: bean?.variety || '',
        description: bean?.description || '',
        price: bean?.price || '',
        image: null,
        is_active: bean?.is_active ?? true,
    });

    const submit = (e) => {
        e.preventDefault();
        const options = {
            forceFormData: true,
            onSuccess: () => { reset(); onClose(); },
        };

        if (bean) {
            post(`/admin/beans/${bean.id}?_method=PUT`, options);
        } else {
            post('/admin/beans', options);
        }
    };

    const inputClass = "w-full px-4 py-3 rounded-xl text-sm outline-none";
    const inputStyle = { backgroundColor: '#f0ebe0', color: '#2D4800' };
    const labelStyle = { color: '#FFF4D7' };

    return (
        <div className="rounded-2xl p-8 mb-6" style={{ backgroundColor: '#436C00' }}>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-[#FFF4D7] text-xl font-bold">
                    {bean ? 'Edit Bean' : 'Add New Bean'}
                </h2>
                <button onClick={onClose} className="text-[#FFF4D7] opacity-60 hover:opacity-100 text-xl">✕</button>
            </div>

            <form onSubmit={submit} className="grid md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold" style={labelStyle}>Name</label>
                    <input
                        className={inputClass}
                        style={inputStyle}
                        value={data.name}
                        onChange={e => setData('name', e.target.value)}
                        placeholder="e.g. Gayo Natural"
                    />
                    {errors.name && <p className="text-red-300 text-xs">{errors.name}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold" style={labelStyle}>Origin</label>
                    <input
                        className={inputClass}
                        style={inputStyle}
                        value={data.origin}
                        onChange={e => setData('origin', e.target.value)}
                        placeholder="e.g. Aceh"
                    />
                    {errors.origin && <p className="text-red-300 text-xs">{errors.origin}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold" style={labelStyle}>Variety</label>
                    <input
                        className={inputClass}
                        style={inputStyle}
                        value={data.variety}
                        onChange={e => setData('variety', e.target.value)}
                        placeholder="e.g. Arabica"
                    />
                    {errors.variety && <p className="text-red-300 text-xs">{errors.variety}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold" style={labelStyle}>Price (per kg)</label>
                    <input
                        type="number"
                        className={inputClass}
                        style={inputStyle}
                        value={data.price}
                        onChange={e => setData('price', e.target.value)}
                        placeholder="e.g. 85000"
                    />
                    {errors.price && <p className="text-red-300 text-xs">{errors.price}</p>}
                </div>

                <div className="flex flex-col gap-1 md:col-span-2">
                    <label className="text-sm font-semibold" style={labelStyle}>Description</label>
                    <textarea
                        className={inputClass}
                        style={inputStyle}
                        rows={3}
                        value={data.description}
                        onChange={e => setData('description', e.target.value)}
                        placeholder="Bean description..."
                    />
                    {errors.description && <p className="text-red-300 text-xs">{errors.description}</p>}
                </div>

                <div className="flex flex-col gap-1">
                    <label className="text-sm font-semibold" style={labelStyle}>Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        className="text-sm text-[#FFF4D7]"
                        onChange={e => setData('image', e.target.files[0])}
                    />
                    {errors.image && <p className="text-red-300 text-xs">{errors.image}</p>}
                </div>

                <div className="flex items-center gap-3 pt-6">
                    <input
                        type="checkbox"
                        id="is_active"
                        checked={data.is_active}
                        onChange={e => setData('is_active', e.target.checked)}
                        className="w-4 h-4"
                    />
                    <label htmlFor="is_active" className="text-sm font-semibold" style={labelStyle}>
                        Active (visible on product page)
                    </label>
                </div>

                <div className="md:col-span-2 flex gap-3 justify-end mt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-3 rounded-full text-sm font-semibold opacity-60 hover:opacity-100"
                        style={{ color: '#FFF4D7' }}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-8 py-3 rounded-full text-sm font-bold"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                    >
                        {processing ? 'Saving...' : bean ? 'Update Bean' : 'Add Bean'}
                    </button>
                </div>
            </form>
        </div>
    );
}