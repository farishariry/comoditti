import MainLayout from '@/Layouts/MainLayout';

export default function Contact() {
    return (
        <MainLayout>
            <ContactSection />
            <Footer />
        </MainLayout>
    );
}

function ContactSection() {
    const contacts = [
        { label: 'Email', value: 'info@comoditti.com', href: 'mailto:info@comoditti.com' },
        { label: 'Instagram', value: '@comoditti', href: 'https://instagram.com/comoditti' },
        { label: 'WhatsApp', value: '+62 812-3456-7890', href: 'https://wa.me/628123456789' },
        { label: 'Phone', value: '(021) 1234567', href: 'tel:0211234567' },
    ];

    return (
        <section className="min-h-screen px-6 py-24" style={{ backgroundColor: '#2D4800' }}>
            <div className="max-w-3xl mx-auto">
                <h1
                    className="text-4xl md:text-6xl font-bold mb-4 text-center"
                    style={{ color: '#FFF4D7' }}
                >
                    Get In Touch
                </h1>
                <p className="text-center mb-16 opacity-60 text-sm" style={{ color: '#FFF4D7' }}>
                    Reach out to us through any of these channels
                </p>

                <div className="grid md:grid-cols-2 gap-4">
                    {contacts.map((c) => (
                        <a
                            key={c.label}
                            href={c.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-2xl p-6 flex flex-col gap-2 hover:opacity-90 transition-opacity"
                            style={{ backgroundColor: '#436C00' }}
                        >
                            <span className="text-xs font-semibold tracking-widest uppercase opacity-60" style={{ color: '#FFF4D7' }}>
                                {c.label}
                            </span>
                            <span className="text-xl font-bold" style={{ color: '#FFF4D7' }}>
                                {c.value}
                            </span>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="px-6 py-12 border-t" style={{ backgroundColor: '#2D4800', borderColor: 'rgba(255,244,215,0.15)' }}>
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[#FFF4D7] text-2xl" style={{ fontFamily: 'Barriecito, cursive' }}>COMODITTI</p>
                <p className="text-[#FFF4D7] opacity-50 text-sm">2025 Comoditti. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="/" className="text-[#FFF4D7] opacity-60 text-sm hover:opacity-100">Home</a>
                    <a href="/products" className="text-[#FFF4D7] opacity-60 text-sm hover:opacity-100">Products</a>
                    <a href="/calculator" className="text-[#FFF4D7] opacity-60 text-sm hover:opacity-100">Calculator</a>
                </div>
            </div>
        </footer>
    );
}