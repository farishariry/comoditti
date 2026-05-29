import { useState, useRef, useLayoutEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { GoArrowUpRight } from 'react-icons/go';
import { Link, usePage, router } from '@inertiajs/react';

const menuItems = [
    {
        label: 'About',
        bgColor: '#436C00',
        textColor: '#FFF4D7',
        links: [
            { label: 'What Is Comoditti?', href: '/#about', ariaLabel: 'What Is Comoditti?' },
            { label: 'Our Program', href: '/#program', ariaLabel: 'Our Program' },
            { label: 'Our Partner', href: '/#partner', ariaLabel: 'Our Partner' },
        ],
    },
    {
        label: 'Products',
        bgColor: '#436C00',
        textColor: '#FFF4D7',
        links: [
            { label: 'Green Beans', href: '/products#beans', ariaLabel: 'Green Beans' },
            { label: 'Plantations', href: '/products#plantations', ariaLabel: 'Plantations' },
            { label: 'Become Our Partner', href: '/products#become-partner', ariaLabel: 'Become Our Partner' },
        ],
    },
    {
        label: 'Contact',
        bgColor: '#436C00',
        textColor: '#FFF4D7',
        links: [
            { label: 'Email', href: 'mailto:info@comoditti.com', ariaLabel: 'Email' },
            { label: 'Instagram', href: 'https://instagram.com/comoditti', ariaLabel: 'Instagram' },
            { label: '+62 812-3456-7890', href: 'tel:+628123456789', ariaLabel: 'Phone' },
            { label: '(021) 1234567', href: 'tel:0211234567', ariaLabel: 'Office Phone' },
        ],
    },
];

export default function Navbar() {
    const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);
    const navRef = useRef(null);
    const cardsRef = useRef([]);
    const tlRef = useRef(null);

    const calculateHeight = () => {
        const navEl = navRef.current;
        if (!navEl) return 260;
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        if (isMobile) {
            const contentEl = navEl.querySelector('.card-nav-content');
            if (contentEl) {
                const prev = {
                    visibility: contentEl.style.visibility,
                    pointerEvents: contentEl.style.pointerEvents,
                    position: contentEl.style.position,
                    height: contentEl.style.height,
                };
                contentEl.style.visibility = 'visible';
                contentEl.style.pointerEvents = 'auto';
                contentEl.style.position = 'static';
                contentEl.style.height = 'auto';
                contentEl.offsetHeight;
                const totalHeight = 60 + contentEl.scrollHeight + 16;
                Object.assign(contentEl.style, prev);
                return totalHeight;
            }
        }
        return 260;
    };

    const createTimeline = () => {
        const navEl = navRef.current;
        if (!navEl) return null;
        gsap.set(navEl, { height: 60, overflow: 'hidden' });
        gsap.set(cardsRef.current, { y: 50, opacity: 0 });
        const tl = gsap.timeline({ paused: true });
        tl.to(navEl, { height: calculateHeight, duration: 0.4, ease: 'power3.out' });
        tl.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out', stagger: 0.08 }, '-=0.1');
        return tl;
    };

    useLayoutEffect(() => {
        const tl = createTimeline();
        tlRef.current = tl;
        return () => {
            tl?.kill();
            tlRef.current = null;
        };
    }, []);

    useLayoutEffect(() => {
        const handleResize = () => {
            if (!tlRef.current) return;
            if (isExpanded) {
                gsap.set(navRef.current, { height: calculateHeight() });
                tlRef.current.kill();
                const newTl = createTimeline();
                if (newTl) {
                    newTl.progress(1);
                    tlRef.current = newTl;
                }
            } else {
                tlRef.current.kill();
                const newTl = createTimeline();
                if (newTl) tlRef.current = newTl;
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isExpanded]);

    const toggleMenu = () => {
        const tl = tlRef.current;
        if (!tl) return;
        if (!isExpanded) {
            setIsHamburgerOpen(true);
            setIsExpanded(true);
            tl.play(0);
        } else {
            setIsHamburgerOpen(false);
            tl.eventCallback('onReverseComplete', () => setIsExpanded(false));
            tl.reverse();
        }
    };

    const setCardRef = (i) => (el) => {
        if (el) cardsRef.current[i] = el;
    };

    return (
        <div className="fixed left-1/2 -translate-x-1/2 w-[90%] max-w-4xl z-[99] top-5">
            <nav
                ref={navRef}
                className="block h-[60px] rounded-2xl shadow-xl relative overflow-hidden will-change-[height]"
                style={{ backgroundColor: '#FFF4D7' }}
            >
                {/* Top bar */}
                <div className="absolute inset-x-0 top-0 h-[60px] flex items-center justify-between px-5 z-[2]">

                    {/* Hamburger */}
                    <div
                        className="group flex flex-col justify-center gap-[5px] cursor-pointer w-8 h-full"
                        onClick={toggleMenu}
                        role="button"
                        aria-label={isExpanded ? 'Close menu' : 'Open menu'}
                        tabIndex={0}
                        style={{ color: '#2D4800' }}
                    >
                        <div className={`w-6 h-[2.5px] bg-current rounded transition-all duration-300 ${isHamburgerOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
                        <div className={`w-6 h-[2.5px] bg-current rounded transition-all duration-300 ${isHamburgerOpen ? 'opacity-0' : ''}`} />
                        <div className={`w-6 h-[2.5px] bg-current rounded transition-all duration-300 ${isHamburgerOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
                    </div>

                    {/* Logo */}
                    <Link
                        href="/"
                        className="text-[#2D4800] text-3xl absolute left-1/2 -translate-x-1/2 select-none"
                        style={{ fontFamily: 'Barriecito, cursive' }}
                    >
                        COMODITTI
                    </Link>

                    {/* CTA */}
                    {(() => {
                        const { auth } = usePage().props;
                        if (auth?.user) {
                            return (
                                <div className="hidden md:flex items-center gap-3">
                                    {auth.user.role === 'admin' && (
                                        <Link
                                            href="/admin/dashboard"
                                            className="hidden md:inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold"
                                            style={{ backgroundColor: '#2D4800', color: '#FFF4D7' }}
                                        >
                                            Dashboard
                                        </Link>
                                    )}
                                    <Link
                                        href="/profile"
                                        className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold"
                                        style={{ backgroundColor: '#436C00', color: '#FFF4D7' }}
                                    >
                                        {auth.user.name.split(' ')[0]}
                                    </Link>
                                    <Link
                                        href="/calculator"
                                        className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold"
                                        style={{ backgroundColor: '#FFF4D7', color: '#2D4800' }}
                                    >
                                        CALCULATOR
                                    </Link>
                                </div>
                            );
                        }
                        return (
                            <Link
                                href={isExpanded ? '/login' : '/calculator'}
                                className="hidden md:inline-flex items-center px-5 py-2 rounded-full text-sm font-semibold"
                                style={{ backgroundColor: '#436C00', color: '#FFF4D7' }}
                            >
                                {isExpanded ? 'LOGIN' : 'CALCULATOR'}
                            </Link>
                        );
                    })()}
                </div>

                {/* Dropdown */}
                <div
                    className={`card-nav-content absolute left-0 right-0 top-[60px] bottom-0 p-2 flex flex-col md:flex-row gap-2 md:gap-3 z-[1] ${isExpanded ? 'visible pointer-events-auto' : 'invisible pointer-events-none'}`}
                    aria-hidden={!isExpanded}
                >
                    {menuItems.map((item, idx) => (
                        <div
                            key={item.label}
                            ref={setCardRef(idx)}
                            className="flex flex-col gap-2 p-4 rounded-xl flex-1 min-h-[60px] md:h-full"
                            style={{ backgroundColor: item.bgColor, color: item.textColor }}
                        >
                            <div className="font-bold text-lg md:text-xl">{item.label}</div>
                            <div className="mt-auto flex flex-col gap-1">
                                {item.links.map((lnk) => (
                                    <a
                                        key={lnk.label}
                                        href={lnk.href}
                                        aria-label={lnk.ariaLabel}
                                        className="inline-flex items-center gap-1.5 text-sm hover:opacity-75 transition-opacity duration-200 no-underline"
                                        style={{ color: item.textColor }}
                                        onClick={toggleMenu}
                                    >
                                        <GoArrowUpRight aria-hidden="true" />
                                        {lnk.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </nav>
        </div>
    );
}