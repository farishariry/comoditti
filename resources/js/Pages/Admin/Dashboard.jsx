import { Link, router } from '@inertiajs/react';

export default function AdminDashboard({ stats }) {
    const menuItems = [
        { label: 'Coffee Beans', href: '/admin/beans', icon: '☕', desc: 'Manage green bean catalog, prices & images', count: stats.beans },
        { label: 'Programs', href: '/admin/programs', icon: '📋', desc: 'Manage Our Program section on Home page', count: stats.programs },
        { label: 'Partners', href: '/admin/partners', icon: '🤝', desc: 'Manage partner logos on Home page', count: stats.partners },
        { label: 'Plantations', href: '/admin/plantations', icon: '🌿', desc: 'Manage plantation section on Products page', count: stats.plantations },
    ];

    return (
        <div className="min-h-screen p-8" style={{ backgroundColor: '#2D4800' }}>
            <div className="max-w-5xl mx-auto">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-[#FFF4D7] text-4xl" style={{ fontFamily: 'Barriecito, cursive' }}>
                            Admin Dashboard
                        </h1>
                        <p className="text-[#FFF4D7] opacity-50 text-sm mt-1">Comoditti CMS</p>
                    </div>
                    <div className="flex gap-3">
                        <Link
                            href="/"
                            className="px-5 py-2 rounded-full text-sm font-semibold"
                            style={{ backgroundColor: '#436C00', color: '#FFF4D7' }}
                        >
                            View Website
                        </Link>
                        <button
                            onClick={() => router.post('/logout')}
                            className="px-5 py-2 rounded-full text-sm font-semibold"
                            style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
                    {[
                        { label: 'Beans', value: stats.beans },
                        { label: 'Users', value: stats.users },
                        { label: 'Programs', value: stats.programs },
                        { label: 'Partners', value: stats.partners },
                        { label: 'Plantations', value: stats.plantations },
                    ].map((s) => (
                        <div
                            key={s.label}
                            className="rounded-2xl p-5 flex flex-col gap-1"
                            style={{ backgroundColor: '#436C00' }}
                        >
                            <p className="text-3xl font-bold" style={{ color: '#FFF4D7' }}>{s.value}</p>
                            <p className="text-xs opacity-60" style={{ color: '#FFF4D7' }}>{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Menu */}
                <div className="grid md:grid-cols-2 gap-4">
                    {menuItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="rounded-2xl p-6 flex gap-4 items-start hover:opacity-90 transition-opacity"
                            style={{ backgroundColor: '#FFF4D7' }}
                        >
                            <span className="text-3xl">{item.icon}</span>
                            <div className="flex-1">
                                <div className="flex justify-between items-center mb-1">
                                    <h2 className="text-lg font-bold" style={{ color: '#2D4800' }}>{item.label}</h2>
                                    <span
                                        className="text-xs font-bold px-2 py-1 rounded-full"
                                        style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}
                                    >
                                        {item.count}
                                    </span>
                                </div>
                                <p className="text-sm opacity-60" style={{ color: '#2D4800' }}>{item.desc}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}