import MainLayout from '@/Layouts/MainLayout';

export default function Products({ beans }) {
    return (
        <MainLayout>
            <CatalogSection beans={beans} />
            <PlantationsSection/>
            <BecomePartnerSection/>
            <Footer/>
        </MainLayout>
    );
}

function CatalogSection({ beans }) {
    return (
        <section className="px-6 py-24" style={{ backgroundColor: '#FFF4D7' }}>
            <h2 className="text-center text-4xl font-bold mb-4" style={{ color: '#2D4800' }}>
                Green Beans Catalog
            </h2>
            <p className="text-center mb-16 text-sm opacity-60" style={{ color: '#2D4800' }}>
                Premium International green beans, sourced directly from trusted farmers
            </p>
            {beans.length === 0 ? (
                <div className="text-center py-20 opacity-40" style={{ color: '#2D4800' }}>
                    No beans available yet.
                </div>
            ) : (
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {beans.map((bean) => (
                        <BeanCard key={bean.id} bean={bean} />
                    ))}
                </div>
            )}
        </section>
    );
}

function BeanCard({ bean }) {
    return (
        <div className="rounded-2xl overflow-hidden shadow-sm" style={{ backgroundColor: '#fff' }}>
            {bean.image ? (
                <img
                    src={`/storage/${bean.image}`}
                    alt={bean.name}
                    className="w-full h-48 object-cover"
                />
            ) : (
                <div className="w-full h-48 flex items-center justify-center" style={{ backgroundColor: '#c8bfa0' }}>
                    <p className="text-sm opacity-30" style={{ color: '#2D4800' }}>[ No Image ]</p>
                </div>
            )}
            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold" style={{ color: '#2D4800' }}>{bean.name}</h3>
                    <span
                        className="text-xs font-semibold px-2 py-1 rounded-full"
                        style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}
                    >
                        {bean.origin}
                    </span>
                </div>
                <p className="text-xs mb-3 opacity-60" style={{ color: '#2D4800' }}>{bean.variety}</p>
                <p className="text-sm leading-relaxed mb-4 opacity-80" style={{ color: '#2D4800' }}>
                    {bean.description}
                </p>
                <div className="flex justify-between items-center">
                    <p className="text-lg font-bold" style={{ color: '#436C00' }}>
                        Rp {Number(bean.price).toLocaleString('id-ID')}/kg
                    </p>
                    
                    <a    href="/calculator"
                        className="text-xs font-semibold px-4 py-2 rounded-full"
                        style={{ backgroundColor: '#436C00', color: '#FFF4D7' }}
                    >
                        Calculate
                    </a>
                </div>
            </div>
        </div>
    );
}

function PlantationsSection() {
    return (
        <section id="plantations" className="px-6 py-24" style={{ backgroundColor: '#2D4800' }}>
            <h2 className="text-center text-4xl font-bold mb-4" style={{ color: '#FFF4D7' }}>
                Our Plantations
            </h2>
            <p className="text-center mb-16 text-sm opacity-60" style={{ color: '#FFF4D7' }}>
                Trusted farms that have been our long-term partners
            </p>
            <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#436C00' }}>
                        <div className="h-40 flex items-center justify-center opacity-30">
                            <p className="text-[#FFF4D7] text-sm">[ Plantation Image ]</p>
                        </div>
                        <div className="p-5">
                            <h3 className="font-bold text-lg mb-1" style={{ color: '#FFF4D7' }}>
                                Plantation {i}
                            </h3>
                            <p className="text-sm opacity-60" style={{ color: '#FFF4D7' }}>Location placeholder</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function BecomePartnerSection() {
    return (
        <section id="become-partner" className="px-6 py-24 text-center" style={{ backgroundColor: '#FFF4D7' }}>
            <h2 className="text-4xl font-bold mb-6" style={{ color: '#2D4800' }}>
                Become Our Partner
            </h2>
            <p className="text-lg opacity-70 max-w-xl mx-auto mb-10" style={{ color: '#2D4800' }}>
                Join our network of trusted coffee shops and roasteries across Indonesia
                and get access to premium green beans directly from the source.
            </p>
            
            <a    href="/register"
                className="px-10 py-4 rounded-full font-bold text-base"
                style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}
            >
                Create Account
            </a>
        </section>
    );
}

function Footer() {
    return (
        <footer
            className="px-6 py-12 border-t"
            style={{ backgroundColor: '#2D4800', borderColor: 'rgba(255,244,215,0.15)' }}
        >
            <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-[#FFF4D7] text-2xl" style={{ fontFamily: 'Barriecito, cursive' }}>
                    COMODITTI
                </p>
                <p className="text-[#FFF4D7] opacity-50 text-sm">2025 Comoditti. All rights reserved.</p>
                <div className="flex gap-6">
                    <a href="/" className="text-[#FFF4D7] opacity-60 text-sm hover:opacity-100">Home</a>
                    <a href="/contact" className="text-[#FFF4D7] opacity-60 text-sm hover:opacity-100">Contact</a>
                    <a href="/calculator" className="text-[#FFF4D7] opacity-60 text-sm hover:opacity-100">Calculator</a>
                </div>
            </div>
        </footer>
    );
}