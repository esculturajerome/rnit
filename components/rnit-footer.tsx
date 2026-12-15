import Link from "next/link"
import Image from "next/image"

import SealImage from "@/public/images/transparency_seal.webp"
import RNITLogo from "@/public/RNIT-logo.webp";

interface MenuItem {
    title: string
    links: {
        text: string
        url: string
    }[]
}

interface FooterProps {
    tagline?: string
    menuItems?: MenuItem[]
    copyright?: string
}

const isExternal = (url: string) =>
    url.startsWith("http") || url.startsWith("mailto:") || url.startsWith("tel:")

export const Footer = ({
    tagline = "A Transparency Seal, prominently displayed on the main page of the website of a particular government agency, is a certificate that it has complied with the requirements of Section 93.",
    menuItems = [
        {
            title: "Programs",
            links: [
                { text: "Automotive Servicing", url: "/programs/automotive-servicing-nc-ii" },
                { text: "Dressmaking", url: "/programs/dressmaking-nc-ii" },
                { text: "RAC Servicing", url: "/programs/rac-servicing-nc-ii" },
                { text: "Metal Arc Welding", url: "/programs/shielded-metal-arc-welding-nc-ii" },
                { text: "Food and Beverage Services", url: "/programs/food-and-beverage-services-nc-ii" },
                { text: "Bread and Pastry Production", url: "/programs/bread-and-pastry-production-nc-ii" },
                { text: "Driving", url: "/programs/driving-nc-ii" },
                { text: "Agricultural Crops Production", url: "/programs/agricultural-crops-production-nc-ii" },
                { text: "Accredited Programs", url: "/programs#accredited-programs" },
            ],
        },
        {
            title: "About Us",
            links: [
                { text: "Meet the team", url: "/about#meettheteam" },
                { text: "Organizational Chart", url: "/about#org-structure" },
                { text: "Assessment Center", url: "/about#assessment" },
                { text: "Citizen's Charter", url: "/about/#citizen-charter" },
            ],
        },
        {
            title: "Transparency",
            links: [
                { text: "Transparency Directory", url: "/transparency" },
                { text: "PhilGEPS Posting", url: "/transparency/philgeps-posting" },
                { text: "Annual Procurement Plan", url: "/transparency/annual-procurement-plan" },
            ],
        },
        {
            title: "Contact Us",
            links: [
                { text: "Poblacion, Alcantara, Romblon", url: "https://goo.gl/maps/nxYjrUPPdfPnVgx88" },
                { text: "rmit@tesda.gov.ph", url: "mailto:rmit@tesda.gov.ph" },
                { text: "09985731845", url: "tel:09985731845" },
                { text: "09487705807", url: "tel:09487705807" },
                { text: "Facebook", url: "https://www.facebook.com/DiutuRNITyTechnicalExcellence/" },
            ],
        },
    ],
    copyright = "© 2026 rnit-tesda.org. All rights reserved.",
}: FooterProps) => {
    return (
        <footer className="relative isolate overflow-hidden bg-gradient-to-br from-primary via-[#2d7da8] to-[#1b6084] text-white">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 top-12 h-96 w-96 rounded-full bg-sky-300/10 blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-secondary/10 blur-3xl"
            />

            <div className="wrapper__wide relative z-10 border-b border-white/10">
                <div className="wrapper grid gap-10 py-12 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:gap-16 lg:py-16">
                    <div className="flex flex-col gap-5">
                        <div className="flex items-center gap-4">
                            <div className="relative h-16 w-16 shrink-0">
                                <Image
                                    src={RNITLogo}
                                    alt="RNIT Logo"
                                    fill
                                    className="object-contain"
                                    sizes="64px"
                                />
                            </div>
                            <div className="space-y-1">
                                <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                                    Romblon National Institute of Technology
                                </h2>
                                <p className="max-w-md text-sm leading-relaxed text-white/75">
                                    Skilling Romblon thru quality TVET Delivery for People's Prosperity
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 shadow-sm backdrop-blur-sm sm:gap-5 sm:p-6">
                        <div className="relative h-16 w-16 shrink-0 rounded-full bg-white p-2">
                            <Image
                                src={SealImage}
                                alt="Transparency Seal"
                                fill
                                className="object-contain p-2"
                                sizes="64px"
                            />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-white">
                                Transparency Seal
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-white/75 sm:text-sm">
                                {tagline}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="wrapper__wide relative z-10">
                <div className="wrapper py-10 lg:py-14">
                    <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
                        {menuItems.map((menu) => (
                            <nav key={menu.title} aria-label={menu.title}>
                                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                                    {menu.title}
                                </h3>
                                <div className="mb-4 mt-3 h-0.5 w-9 rounded-full bg-secondary" />
                                <ul className="space-y-2.5">
                                    {menu.links.map((link) => (
                                        <li key={link.text}>
                                            <Link
                                                href={link.url}
                                                target={isExternal(link.url) ? "_blank" : undefined}
                                                rel={isExternal(link.url) ? "noopener noreferrer" : undefined}
                                                className="inline-flex text-sm leading-relaxed text-white/70 transition-all hover:translate-x-0.5 hover:text-white focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                            >
                                                {link.text}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        ))}
                    </div>
                </div>
            </div>

            <div className="wrapper__wide relative z-10 border-t border-white/10 bg-black/10">
                <div className="wrapper py-6 lg:py-7">
                    <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
                        <p className="text-sm text-white/65">
                            {copyright}
                        </p>
                        <p className="text-sm text-white/65">
                            Designed by{" "}
                            <Link
                                href="https://jeromeeeee.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-white transition-colors hover:text-secondary"
                            >
                                Jerome
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}
