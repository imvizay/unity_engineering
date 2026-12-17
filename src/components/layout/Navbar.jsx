
import React, { useEffect, useState } from "react";

const UNITY_LOGO = "/logo/UnityEngineeringLogo.png";

const navigation = [
    { label: "Home", href: "/" },
    { label: "Company", href: "#company" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Industries", href: "#industries" },
    { label: "Projects", href: "#projects" },
    { label: "About Us", href: "#about" },
];

export default function MobileDrawerNav() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeLink, setActiveLink] = useState("Home");

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        const handleEscape = (event) => {
            if (event.key === "Escape") setIsOpen(false);
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen]);

    const closeDrawer = () => setIsOpen(false);

    return (
        <div className="lg:hidden">
            {/* Menu Trigger */}
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isOpen}
                aria-controls="unity-mobile-drawer"
                className="flex h-11 w-11 items-center justify-center border border-[#DCE2E7] bg-[var(--ue-aluminium)] text-[var(--ue-steel-blue)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--ue-orange)] hover:text-[var(--ue-orange)]"
            >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
            </button>

            {/* Overlay */}
            <div
                className={`fixed inset-0 z-[100] transition-all duration-500 ease-[var(--ease-editorial)] ${isOpen
                    ? "visible bg-[#172536]/35 opacity-100 backdrop-blur-[3px]"
                    : "invisible pointer-events-none bg-transparent opacity-0"
                    }`}
            >
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={closeDrawer}
                    tabIndex={isOpen ? 0 : -1}
                    className="absolute inset-0 h-full w-full cursor-default"
                />

                {/* Mobile Drawer */}
                <aside
                    id="unity-mobile-drawer"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Mobile navigation"
                    aria-hidden={!isOpen}
                    inert={!isOpen}
                    className={`absolute right-0 top-0 flex h-full min-h-svh w-[88vw] max-w-[420px] flex-col overflow-y-auto border-l border-[#DCE2E7] shadow-[-20px_0_60px_rgba(27,54,93,0.12)] transition-transform duration-[550ms] ease-[var(--ease-editorial)] ${isOpen ? "translate-x-0" : "translate-x-full"
                        }`}
                    style={{
                        background: `
                            radial-gradient(ellipse at 100% 0%, rgba(255,87,0,0.055), transparent 38%),
                            linear-gradient(145deg, #FFFFFF 0%, #F7F7F4 55%, #EAF0F6 100%)
                        `,
                    }}
                >
                    {/* Subtle Aluminium Texture */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.13]"
                        style={{
                            backgroundImage: `
                                repeating-linear-gradient(
                                    90deg,
                                    rgba(255,255,255,0.9) 0px,
                                    transparent 1px,
                                    transparent 4px,
                                    rgba(27,54,93,0.12) 5px
                                )
                            `,
                        }}
                    />

                    {/* Drawer Header */}
                    <div className="relative flex items-center justify-between border-b border-[#DCE2E7] px-7 py-6 sm:px-9">
                        <a
                            href="/"
                            onClick={closeDrawer}
                            aria-label="Unity Engineering home"
                            className="group flex items-center gap-3"
                        >
                            <img src={UNITY_LOGO} alt="Unity Engineering" className="h-11 w-auto object-contain" />

                            <span className="flex flex-col">
                                <span className="font-[var(--font-heading)] text-[15px] font-extrabold tracking-[0.08em] text-[var(--ue-steel-blue)]">
                                    UNITY
                                </span>
                                <span className="mt-0.5 font-[var(--font-body)] text-[8px] font-semibold tracking-[0.24em] text-[#778695]">
                                    ENGINEERING
                                </span>
                            </span>
                        </a>

                        <button
                            type="button"
                            onClick={closeDrawer}
                            aria-label="Close navigation menu"
                            className="flex h-10 w-10 items-center justify-center border border-[#DCE2E7] bg-white/70 text-[var(--ue-steel-blue)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--ue-orange)] hover:text-[var(--ue-orange)]"
                        >
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                                <path d="m6 6 12 12M18 6 6 18" />
                            </svg>
                        </button>
                    </div>

                    {/* Navigation */}
                    <div className="relative flex-1 px-7 pb-8 pt-9 sm:px-9">
                        <nav aria-label="Mobile navigation" className="flex flex-col">
                            {navigation.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    tabIndex={isOpen ? 0 : -1}
                                    onClick={() => {
                                        setActiveLink(item.label);
                                        closeDrawer();
                                    }}
                                    aria-current={activeLink === item.label ? "page" : undefined}
                                    className={`group flex min-h-[65px] items-center justify-between border-b border-[#DCE2E7] px-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--ue-orange)] hover:bg-[var(--ue-orange)] hover:text-white active:bg-[var(--ue-orange)] active:text-white ${isOpen ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
                                        } ${activeLink === item.label ? "text-[var(--ue-orange)]" : "text-[var(--ue-steel-blue)]"
                                        }`}
                                >
                                    <span className="font-[var(--font-heading)] text-[23px] font-medium tracking-[-0.035em] transition-colors duration-300 group-hover:text-white group-active:text-white">
                                        {item.label}
                                    </span>

                                    <span className="flex h-8 w-8 items-center justify-center border border-[#DCE2E7] bg-white/60 text-[#8795A2] transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:border-white/40 group-hover:bg-white/15 group-hover:text-white group-active:text-white">
                                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    </span>
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* Drawer Footer */}
                    <div className="relative border-t border-[#DCE2E7] bg-white/50 px-7 pb-7 pt-6 sm:px-9">
                        <a
                            href="#contact"
                            tabIndex={isOpen ? 0 : -1}
                            onClick={closeDrawer}
                            className="button-primary group flex min-h-[54px] w-full items-center justify-center gap-3 text-[10px] font-semibold tracking-[0.13em] transition-all duration-300 ease-[var(--ease-editorial)] hover:-translate-y-1 hover:shadow-[0_8px_22px_rgba(255,87,0,0.22)] active:translate-y-0"
                        >
                            REQUEST CONSULTATION
                            <span className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                                ↗
                            </span>
                        </a>

                        <a
                            href="#contact"
                            tabIndex={isOpen ? 0 : -1}
                            onClick={closeDrawer}
                            className="mt-3 flex min-h-[50px] w-full items-center justify-center border border-[#CBD4DD] bg-white/60 font-[var(--font-body)] text-[10px] font-semibold tracking-[0.13em] text-[var(--ue-steel-blue)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--ue-orange)] hover:text-[var(--ue-orange)]"
                        >
                            CONTACT US
                        </a>
                    </div>
                </aside>
            </div>
        </div>
    );
}
