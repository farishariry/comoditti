import MainLayout from '@/Layouts/MainLayout';
import CardSwap, { Card } from '@/Components/CardSwap';
import DomeGallery from '@/Components/DomeGallery';

export default function Home() {
    return (
        <MainLayout>
            <HeroSection />
            <AboutSection />
            <ProgramSection />
            <PartnerSection />
            <Footer />
        </MainLayout>
    );
}

function HeroSection() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            {/* Background image - swap src ini dengan path gambar lo nanti */}
            <img
                src="/images/hero-bg.jpg"
                alt="Hero Background"
                className="absolute inset-0 w-full h-full object-cover z-0"
            />

            {/* Overlay gelap biar text tetap readable */}
            <div
                className="absolute inset-0 z-10"
                style={{ background: 'rgba(30, 50, 0, 0.45)' }}
            />

            {/* Fade bawah ke section about (broken white) */}
            <div
                className="absolute bottom-0 left-0 right-0 h-40 z-10"
                style={{ background: 'linear-gradient(to bottom, transparent, #FFF4D7)' }}
            />

            {/* Content */}
            <div className="relative z-20 max-w-5xl mx-auto">
                <h1 className="text-white text-5xl md:text-5xl font-bold leading-tight mb-6">
                    Bringing <span style={{ color: '#8DB600' }}>everything</span> together, effortlessly
                </h1>
                <p className="text-white text-base md:text-2xl mx-auto opacity-90 mb-10 leading-relaxed">
                    Because great coffee starts long before the roast. We control the entire
                    supply chain so your beans arrive at peak quality, every single time
                </p>
                <div className="flex flex-row gap-4 justify-center">
                    
                    <a    href="#about"
                        className="px-8 py-3 rounded-full font-bold text-sm"
                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                    >
                        ABOUT US
                    </a>
                    
                    <a    href="/register"
                        className="px-8 py-3 rounded-full font-bold text-sm"
                        style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}
                    >
                        CONNECT
                    </a>
                </div>
            </div>
        </section>
    );
}

function AboutSection() {
    return (
        <section id="about" className="px-6 py-24" style={{ backgroundColor: '#FFF4D7' }}>
            <h2 className="text-center text-4xl font-bold mb-16" style={{ color: '#2D4800' }}>About Us</h2>
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <p className="text-lg leading-relaxed" style={{ color: '#2D4800' }}>
                    Comoditti is a family-driven coffee consultancy with over three decades of international experience,
                    dedicated to connecting coffeeshops and roasteries with the finest coffee origins. From farm to cup,
                    we streamline every step of the supply chain including sourcing, logistics, and quality assurance so
                    your business can focus on what matters most: delivering an exceptional coffee experience.
                    Bringing everything together, effortlessly.
                </p>
                <div className="rounded-3xl flex items-center justify-center" style={{ backgroundColor: '#2D4800', minHeight: '400px' }}>
                    <p className="text-[#FFF4D7] opacity-30 text-sm">[ Image Placeholder ]</p>
                </div>
            </div>
        </section>
    );
}

function ProgramSection() {
    const programs = [
        { title: 'Sensory Precision', desc: 'Coffee quality curation service based on international SCA standards for coffee shop owners, roasteries, and producers.' },
        { title: 'Green Bean Sourcing', desc: 'Connecting coffee shops and roasteries with trusted farmers across Indonesia for top quality green beans.' },
        { title: 'Partnership Program', desc: 'Long-term partnership program benefiting both parties with fair prices and stable supply.' },
        { title: 'Market Consultation', desc: 'Market price consultation, coffee trends, and origin recommendations tailored to your flavor profile needs.' },
    ];

    return (
        <section id="program" style={{ backgroundColor: '#2D4800' }} className="px-6 pt-24 pb-64">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-4xl font-bold mb-4" style={{ color: '#FFF4D7' }}>
                    Our Program
                </h2>
                <p className="text-lg mb-0 max-w-sm opacity-70" style={{ color: '#FFF4D7' }}>
                    Services we provide for your coffee business
                </p>
            </div>

            <div className="max-w-5xl mx-auto relative" style={{ height: '520px' }}>
                <CardSwap
                    width={480}
                    height={320}
                    cardDistance={50}
                    verticalDistance={60}
                    delay={4000}
                    pauseOnHover={true}
                    skewAmount={4}
                    easing="elastic"
                >
                    {programs.map((p, i) => (
                        <Card
                            key={i}
                            customClass="p-8 flex flex-col gap-4"
                            style={{ backgroundColor: '#FFF4D7', borderColor: 'transparent' }}
                        >
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                                style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}
                            >
                                {String(i + 1).padStart(2, '0')}
                            </div>
                            <h3 className="text-xl font-bold" style={{ color: '#2D4800' }}>
                                {p.title}
                            </h3>
                            <p className="text-sm leading-relaxed opacity-70" style={{ color: '#2D4800' }}>
                                {p.desc}
                            </p>
                        </Card>
                    ))}
                </CardSwap>
            </div>
        </section>
    );
}

function PartnerSection() {
    const partnerImages = [
        { src: '/images/partners/partner-1.jpg', alt: 'Partner 1' },
        { src: '/images/partners/partner-2.jpg', alt: 'Partner 2' },
        { src: '/images/partners/partner-3.jpg', alt: 'Partner 3' },
        { src: '/images/partners/partner-4.jpg', alt: 'Partner 4' },
        { src: '/images/partners/partner-5.jpg', alt: 'Partner 5' },
        { src: '/images/partners/partner-6.jpg', alt: 'Partner 6' },
    ];

    return (
        <section id="partner" style={{ backgroundColor: '#2D4800' }} className="py-24">
            <div className="text-center mb-8 px-6">
                <h2 className="text-4xl font-bold" style={{ color: '#FFF4D7' }}>
                    Our Partners
                </h2>
            </div>
            <div style={{ width: '100%', height: '600px', position: 'relative' }}>
                <DomeGallery
                    images={partnerImages}
                    overlayBlurColor="#2D4800"
                    grayscale={false}
                    fit={0.5}
                    minRadius={500}
                    dragSensitivity={25}
                />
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
                    <a href="/products" className="text-[#FFF4D7] opacity-60 text-sm hover:opacity-100">Products</a>
                    <a href="/contact" className="text-[#FFF4D7] opacity-60 text-sm hover:opacity-100">Contact</a>
                    <a href="/calculator" className="text-[#FFF4D7] opacity-60 text-sm hover:opacity-100">Calculator</a>
                </div>
            </div>
        </footer>
    );
}