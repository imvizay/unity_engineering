
import React, { useEffect, useState } from "react";
import {
    LuCalendarDays,
    LuAward,
    LuSettings2,
    LuShieldCheck,
} from "react-icons/lu";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import MobileDrawerNav from "../../../layout/Navbar";

// Assets
const HERO_BACKGROUND = "/images/hero/Brushed_Metal_Arc_Gradient.png";
const REACTOR_IMAGE = "/images/hero/Stainless_Steel_Reactor_Dome_with_Blue_Motor.png";
const UNITY_LOGO = "/logo/UnityEngineeringLogo.png";

// Trust Features
const features = [
    {
        icon: <LuCalendarDays />,
        value: "15+",
        label: "YEARS OF EXPERIENCE",
        description: "Engineering expertise",
    },
    {
        icon: <LuAward />,
        value: "GRADE A",
        label: "SUPERIOR GRADE MATERIAL",
        description: "Built for durability",
    },
    {
        icon: <LuSettings2 />,
        value: "CUSTOM",
        label: "ENGINEERED SOLUTIONS",
        description: "Designed around your needs",
    },
    {
        icon: <LuShieldCheck />,
        value: "ASSURED",
        label: "QUALITY & SAFETY",
        description: "Standards you can trust",
    },
];

export default function HeroSection() {
    const [showNavbar, setShowNavbar] = useState(true);

    // Show navbar until 80% of the page scroll distance
    useEffect(() => {
        const handleScroll = () => {
            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight;

            if (scrollableHeight <= 0) {
                setShowNavbar(true);
                return;
            }

            const scrollProgress = window.scrollY / scrollableHeight;
            setShowNavbar(scrollProgress < 0.8);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section className="relative isolate flex min-h-svh w-full flex-col text-[var(--color-text)]">

            {/* Navigation */}
            <header
                className={`fixed top-0 z-50 w-full border-b border-[var(--color-border)] bg-white/80 px-[var(--page-gutter)] backdrop-blur-xl transition-all duration-500 ease-out ${showNavbar
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none -translate-y-full opacity-0"
                    }`}
            >
                <div className="mx-auto flex h-[76px] max-w-[var(--content-width)] items-center justify-between">

                    {/* Brand */}
                    <a
                        href="/"
                        aria-label="Unity Engineering home"
                        className="group flex shrink-0 items-center gap-3"
                    >
                        <img
                            src={UNITY_LOGO}
                            fetchPriority="high"
                            loading="eager"
                            decoding="async"
                            alt="Unity Engineering"
                            className="h-11 w-11 object-contain transition-transform duration-300 group-hover:scale-105"
                        />

                        <span className="flex flex-col">
                            <span className="font-[var(--font-heading)] text-[20px] font-extrabold leading-none tracking-[-0.055em] text-[var(--ue-steel-blue)]">
                                UNITY
                            </span>
                            <span className="mt-1.5 font-[var(--font-body)] text-[9px] font-semibold tracking-[0.25em] text-[#C16D43]">
                                ENGINEERING
                            </span>
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <nav aria-label="Main navigation" className="hidden h-full items-center gap-10 lg:flex">
                        {[
                            ["Company", "#company"],
                            ["Industries", "#industries"],
                            ["Projects", "#projects"],
                            ["About", "#about"],
                        ].map(([label, href]) => (
                            <a
                                key={label}
                                href={href}
                                className="flex h-full items-center font-[var(--font-body)] text-[12px] font-normal tracking-[0.10em] text-[#536174] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:!text-[var(--ue-orange)]"
                            >
                                {label}
                            </a>
                        ))}
                    </nav>

                    {/* Navigation Action */}
                    <div className="flex items-center gap-3">
                        <a
                            href="#contact"
                            className="hidden min-h-11 items-center justify-center gap-3 border border-[var(--color-brand-copper)] bg-[var(--color-brand-copper)] px-5 text-[10px] font-semibold tracking-[0.12em] text-[var(--color-obsidian)] transition-all duration-300  hover:border-[var(--ue-orange)] hover:bg-[var(--ue-orange)] hover:!text-white sm:inline-flex"
                        >
                            REQUEST CONSULTATION
                            <span className="text-base leading-none">↗</span>
                        </a>

                        <MobileDrawerNav />
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <main className="relative isolate flex min-h-svh flex-1 flex-col overflow-hidden bg-[var(--color-obsidian)] pt-[76px] lg:justify-center lg:bg-transparent">

                {/* Desktop Background Image */}
                <img
                    src={HERO_BACKGROUND}
                    fetchPriority="high"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 hidden h-full w-full object-cover lg:block"
                />

                {/* Background Overlay */}
                <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_80%_90%,rgba(255,255,255,0.12),transparent_48%),linear-gradient(150deg,var(--color-obsidian),var(--ue-gunmetal))] lg:bg-gradient-to-r lg:from-[var(--color-background-primary)]/85 lg:via-[var(--color-background-primary)]/45 lg:to-transparent" />

                {/* Hero Content */}
                <div className="relative z-20 mx-auto w-full max-w-[var(--content-width)] px-[var(--page-gutter)] pt-12 pb-44 sm:pt-16 sm:pb-64 lg:absolute lg:left-[4.5%] lg:top-[calc(50%+38px)] lg:w-[49%] lg:-translate-y-1/2 lg:px-0 lg:py-0">
                    <div className="max-w-[650px]">

                        <h1 className="mt-6 max-w-[650px] select-none font-[var(--font-heading)] text-[clamp(2.8rem,7vw,4.4rem)] font-extrabold leading-[0.99] tracking-[-0.065em] text-[var(--ue-steel-blue)] sm:text-[clamp(3.5rem,6vw,5rem)] lg:text-[clamp(3.2rem,4.8vw,4.8rem)]">
                            High-Performance
                            <span className="block">
                                <span className="text-[var(--ue-orange)]">Reactors</span>
                                <span className="text-[var(--ue-steel-blue)]">{" "}For</span>
                            </span>
                            Chemical & Pharma
                        </h1>

                        <p className="mt-6 max-w-[450px] select-none border-l border-[var(--color-border-strong)] pl-4 text-sm leading-[1.8] text-[var(--color-text-secondary)] sm:text-base">
                            Leveraging 15+ years of manufacturing excellence to deliver custom reactor solutions engineered for precision, performance and demanding industry standards.
                        </p>

                        {/* Hero CTA */}
                        <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">

                            {/* Primary CTA */}
                            <a
                                href="#contact"
                                className="group inline-flex min-h-[54px] items-center justify-center gap-8 border border-[var(--ue-orange)] bg-[var(--ue-orange)] px-6 text-[13px] font-semibold tracking-[0.015em] !text-white shadow-[0_5px_16px_rgba(255,87,0,0.14)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#E94F00] hover:bg-[#E94F00] hover:shadow-[0_9px_24px_rgba(255,87,0,0.22)] active:translate-y-0 active:scale-[0.98] lg:hidden"
                            >
                                <span>Request Consultation</span>
                                <span className="flex h-7 w-7 items-center justify-center border border-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:border-white/60 group-hover:bg-white/10">
                                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                                </span>
                            </a>

                            {/* Secondary / Desktop Primary CTA */}
                            <a
                                href="#capabilities"
                                className="group inline-flex min-h-[54px] items-center justify-center gap-3 border border-[var(--ue-steel-blue)]/25 bg-white/70 px-6 text-[13px] font-semibold tracking-[0.015em] text-[var(--ue-steel-blue)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[var(--ue-steel-blue)] hover:bg-white hover:shadow-[0_5px_16px_rgba(27,54,93,0.08)] active:translate-y-0 active:scale-[0.98] lg:border-[var(--ue-orange)] lg:bg-[var(--ue-orange)] lg:!text-white lg:hover:border-[var(--ue-orange)] lg:hover:bg-[var(--ue-orange)] lg:hover:text-white"
                            >
                                <span>Explore Capabilities</span>
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.8} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Reactor Image */}
                <img
                    src={REACTOR_IMAGE}
                    alt="Stainless steel industrial process reactor"
                    loading="eager"
                    fetchPriority="high"
                    className="pointer-events-none absolute bottom-5 right-[-10%] z-10 w-[105%] max-w-none object-contain object-bottom sm:bottom-0 sm:right-[-5%] sm:w-[80%] sm:max-w-[850px] lg:right-[-3%] lg:w-[58%]"
                />
            </main>

            {/* Industrial Trust Strip */}
            <div className="relative isolate overflow-hidden border-y border-[#D8DEE3] bg-gradient-to-r from-[#F0F3F5] via-[#FAFBFC] to-[#EDF1F4]">

                {/* Brushed Aluminium Texture */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.10]"
                    style={{
                        backgroundImage: `
                            repeating-linear-gradient(
                                90deg,
                                rgba(255,255,255,0.9) 0px,
                                transparent 1px,
                                transparent 3px,
                                rgba(65,85,105,0.15) 4px
                            )
                        `,
                    }}
                />

                {/* Trust Features */}
                <div className="relative mx-auto grid max-w-[var(--content-width)] grid-cols-2 px-[var(--page-gutter)] lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`group relative flex min-h-[100px] items-center gap-3 px-3 py-5 sm:min-h-[112px] sm:justify-center sm:gap-4 sm:px-5 ${index < 2 ? "border-b border-[#D8DEE3] lg:border-b-0" : ""
                                } ${index % 2 === 0 ? "border-r border-[#D8DEE3]" : ""
                                } ${index !== 3 ? "lg:border-r" : "lg:border-r-0"
                                }`}
                        >
                            {/* Feature Icon */}
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E2C8B9] bg-white/70 text-[#E96A2C] transition-all duration-300 ease-out group-hover:border-[#E96A2C] group-hover:bg-[#FFF3EC] sm:h-11 sm:w-11">
                                <span className="[&>svg]:h-5 [&>svg]:w-5">
                                    {feature.icon}
                                </span>
                            </div>

                            {/* Feature Content */}
                            <div className="min-w-0">
                                <div className="font-[var(--font-heading)] text-[clamp(15px,2vw,21px)] font-extrabold leading-none tracking-[-0.045em] text-[#E96A2C] sm:text-[23px]">
                                    {feature.value}
                                </div>

                                <div className="mt-2 text-[9px] font-bold leading-[1.35] tracking-[0.07em] text-[#35485B] sm:text-[10px]">
                                    {feature.label}
                                </div>

                                <p className="mt-1 text-[10px] leading-tight text-[#788590] sm:text-[11px]">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom Metallic Edge */}
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
            </div>
        </section>
    );
}
