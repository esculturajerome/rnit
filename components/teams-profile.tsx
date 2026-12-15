"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import TitleRow from "./title-row"
import { Employees, type EmployeeProps } from "@/data/employees"

// Chunking function for the desktop 2x4 grid
const chunk = (arr: EmployeeProps[], size: number) =>
    Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
        arr.slice(i * size, i * size + size)
    )

const navigationButtonClassName =
    "static size-11 translate-y-0 rounded-full border-0 bg-gradient-to-br from-slate-800 to-primary text-white shadow-lg shadow-primary/20 ring-1 ring-white/60 transition duration-200 hover:-translate-y-0.5 hover:from-primary hover:to-slate-800 hover:shadow-xl hover:shadow-primary/30 active:translate-y-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-35 [&_svg]:size-5"

export const TeamsProfile = () => {
    const [isDesktop, setIsDesktop] = useState(false)
    const desktopSlides = chunk(Employees, 8); // 8 items per slide (2 rows of 4)

    useEffect(() => {
        const mediaQuery = window.matchMedia("(min-width: 768px)")
        const updateViewport = () => setIsDesktop(mediaQuery.matches)

        updateViewport()
        mediaQuery.addEventListener("change", updateViewport)
        return () => mediaQuery.removeEventListener("change", updateViewport)
    }, [])

    return (
        <section id="meettheteam" className="bg-white">
            <div className="wrapper py-20">
                <TitleRow
                    title="Meet the Team"
                    subText="Our instructors and staff are dedicated to delivering quality, industry-relevant training."
                />

                <div className="mt-10 w-full relative">
                    <Carousel key={isDesktop ? "desktop" : "mobile"} opts={{ align: "start", loop: false, slidesToScroll: 1 }}>
                        <CarouselContent>
                            {isDesktop
                                ? desktopSlides.map((group, index) => (
                                    <CarouselItem key={`desktop-${index}`}>
                                        <div className="grid grid-cols-4 grid-rows-2 gap-6">
                                            {group.map((employee) => (
                                                <EmployeeCard key={employee.id} employee={employee} />
                                            ))}
                                        </div>
                                    </CarouselItem>
                                ))
                                : Employees.map((employee) => (
                                    <CarouselItem key={`mobile-${employee.id}`}>
                                        <EmployeeCard employee={employee} />
                                    </CarouselItem>
                                ))}
                        </CarouselContent>
                        {/* Navigation Buttons */}
                        <div className="flex items-center justify-center gap-4 mt-8">
                            <CarouselPrevious
                                aria-label="Previous team member"
                                className={navigationButtonClassName}
                            />
                            <CarouselNext
                                aria-label="Next team member"
                                className={navigationButtonClassName}
                            />
                        </div>
                    </Carousel>
                </div>
            </div>
        </section>
    )
}

// Reusable Card Component to keep code clean
const EmployeeCard = ({ employee }: { employee: EmployeeProps }) => (
    <div className="h-full overflow-hidden rounded-2xl border border-border/70 bg-white/85 p-4 text-center shadow-sm backdrop-blur-sm">
        <Image
            src={employee.image}
            alt={employee.name}
            width={128}
            height={128}
            className="mx-auto h-32 w-32 rounded-xl object-cover object-top"
        />
        <h3 className="mt-4 font-medium text-slate-900 line-clamp-1">
            {employee.name}
        </h3>
        <p className="text-sm text-slate-600">
            {employee.position}
        </p>
    </div>
)