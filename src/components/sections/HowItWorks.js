import Image from "next/image";

export default function HowItWorks() {
    return (
        <section className="py-15 bg-[#F7F7F7]">
            <div className="mx-auto max-w-[1200px] px-4 sm:px-6">

                <h2 className="text-3xl sm:text-4xl font-extrabold mb-16">
                    <span className="text-[#00AEEF]">How</span>{" "}
                    <span className="text-[#263238]">it works.</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    <div className="rounded-[32px] border-2 border-[#D9DEE3] px-8 py-12 text-center">
                        <div className="mb-8 flex justify-center">

                            <Image
                                src="/jobs/fill.png"
                                alt="fill details icon"
                                width={70}
                                height={55}
                                priority
                            />
                        </div>

                        <p className="text-xl font-extrabold text-[#263238] leading-snug">
                            Fill in your
                            <br />
                            details for your
                            <br />
                            project
                        </p>
                    </div>

                    <div className="rounded-[32px] border-2 border-[#D9DEE3] px-8 py-12 text-center">
                        <div className="mb-8 flex justify-center">
                            <Image
                                src="/jobs/receive.png"
                                alt="receive quotes icon"
                                width={70}
                                height={55}
                                priority
                            />
                        </div>

                        <p className="text-xl font-extrabold text-[#263238] leading-snug">
                            Receive
                            <br />
                            quotes from
                            <br />
                            Professionals
                        </p>
                    </div>

                    <div className="rounded-[32px] border-2 border-[#D9DEE3] px-8 py-12 text-center">
                        <div className="mb-8 flex justify-center">
                            <Image
                                src="/jobs/compare.png"
                                alt="compare quotes icon"
                                width={70}
                                height={55}
                                priority
                            />
                        </div>

                        <p className="text-xl font-extrabold text-[#263238] leading-snug">
                            Compare your
                            <br />
                            quotes and enjoy
                            <br />
                            great savings
                        </p>
                    </div>

                </div>

                <div className="mt-16 flex justify-center">
                    <button className="bg-[#22C55E] hover:bg-[#16A34A] text-white px-10 py-3 rounded-full font-semibold">
                        Get Started
                    </button>
                </div>

            </div>
        </section>
    );
}
