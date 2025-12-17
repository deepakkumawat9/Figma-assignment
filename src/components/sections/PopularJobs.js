"use client";

import Image from "next/image";
import { useRef } from "react";
import jobs from "@/data/jobs";

export default function PopularJobs() {
    const scrollRef = useRef(null);

    const scrollLeft = () => {
        scrollRef.current.scrollBy({
            left: -350,
            behavior: "smooth",
        });
    };

    const scrollRight = () => {
        scrollRef.current.scrollBy({
            left: 350,
            behavior: "smooth",
        });
    };

    return (
        <section className="py-10 bg-white">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6">

                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold">
                        <span className="text-[#00AEEF]">Popular</span> jobs.
                    </h2>

                    <div className="flex gap-2">
                        <button
                            onClick={scrollLeft}
                            className="w-10 h-10 rounded-full bg-[#A6E6F8] flex items-center justify-center"
                        >
                            ‹
                        </button>
                        <button
                            onClick={scrollRight}
                            className="w-10 h-10 rounded-full bg-[#A6E6F8] flex items-center justify-center"
                        >
                            ›
                        </button>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="
            flex gap-8
            overflow-x-auto
            scroll-smooth
            pb-6
            no-scrollbar
          "
                >


                    {jobs.map((job) => (
                        <div
                            key={job.title}
                            className="
      min-w-[260px] sm:min-w-[280px]
      bg-[#00AEEF]
      rounded-[28px]
      p-5
      flex-shrink-0
    "
                        >
                            <p className="text-white font-semibold text-lg mb-4">
                                {job.title}
                            </p>

                            <div className="relative rounded-[22px] overflow-hidden aspect-[3/4]">
                                <Image
                                    src={job.image}
                                    alt={job.title}
                                    fill
                                    className="object-cover"
                                />

                                <button
                                    className="
          absolute bottom-4 left-1/2 -translate-x-1/2
          bg-white rounded-full
          px-6 py-2
          text-sm font-medium
          shadow-md
        "
                                >
                                    Explore
                                </button>
                            </div>
                        </div>
                    ))}

                </div>

                <div className="flex justify-center gap-3 mt-8">
                    <span className="w-12 h-3 rounded-full bg-gray-800" />
                    <span className="w-3 h-3 rounded-full bg-gray-400" />
                    <span className="w-3 h-3 rounded-full bg-gray-400" />
                    <span className="w-3 h-3 rounded-full bg-gray-400" />
                </div>

            </div>
        </section>
    );
}
