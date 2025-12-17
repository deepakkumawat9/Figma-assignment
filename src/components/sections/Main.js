import Image from "next/image";

export default function Hero() {
    return (
        <section className="w-full bg-[#00AEEF]">
            <div
                className="
          mx-auto max-w-[1200px]
          px-4 sm:px-6
          py-16 sm:py-20 lg:py-[60px]
          grid
          grid-cols-1 lg:grid-cols-2
          gap-12 lg:gap-[80px]
        "
            >
                <div className="text-white text-center lg:text-left">
                    <div
                        className="
              inline-flex items-center gap-2
              bg-[#A6E6F8] text-[#102A43]
              px-4 py-2
              rounded-full text-sm
              mb-6
            "
                    >
                        <span className="font-semibold">Excellent</span>
                        <span className="text-green-600">★★★★★</span>
                        <span>Trustpilot</span>
                    </div>

                    <h1
                        className="
              font-extrabold
              text-[40px] leading-[48px]
              sm:text-[52px] sm:leading-[60px]
              lg:text-[64px] lg:leading-[72px]
            "
                    >
                        Find Local
                        <br />
                        Services.
                        <br />
                        <span className="text-[#263238]">Fast.</span>
                    </h1>

                    <p className="mt-4 sm:mt-6 text-base sm:text-lg text-white/90">
                        Get instant quotes from local professionals.
                    </p>

                    <div
                        className="mt-8 sm:mt-10 bg-white rounded-full
              px-6 sm:px-8 py-4 sm:py-5
              flex items-center
              max-w-full sm:max-w-[320px]
              mx-auto lg:mx-0
              shadow-[0_20px_40px_rgba(0,0,0,0.25)]
            "
                    >
                        <input
                            type="text"
                            placeholder="Search for a service"
                            className="flex-1 text-gray-600 text-base sm:text-lg outline-none placeholder:text-[#263238] placeholder:font-medium"
                        />
                        <Image
                            src="/jobs/search.png"
                            alt="searchicon"
                            width={20}
                            height={20}
                            priority
                        />
                    </div>
                </div>

                <div className="text-white text-center lg:text-left">
                    <p className="font-semibold mb-4 sm:mb-6 text-base sm:text-lg">
                        Popular Services:
                    </p>

                    <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                        {[
                            "Landscapers",
                            "Patio Layers",
                            "Private Tutors",
                            "Fence & Gate Installers",
                            "Personal Trainers",
                            "Tree Surgeons",
                            "Architects",
                            "Painter Decorators",
                            "Airport Transfers",
                            "Physics and Maths Tutors",
                        ].map((item) => (
                            <span
                                key={item}
                                className="
                  border-2 border-white
                  rounded-full
                  px-4 py-2
                  text-sm
                  whitespace-nowrap
                "
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
