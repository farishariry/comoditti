export default function HeroButtons() {
    return (
        <div className="flex flex-col sm:flex-row gap-4">
            
            <a    href="#about"
                className="px-8 py-3 rounded-full border-2 border-[#FFF4D7] text-[#FFF4D7] font-semibold text-sm text-center">
                About Us
            </a>
            
            <a
                href="/register"
                className="px-8 py-3 rounded-full font-semibold text-sm text-center bg-[#FFF4D7] text-[#2D4800]">
                Connect With Us
            </a>
        </div>
    );
}