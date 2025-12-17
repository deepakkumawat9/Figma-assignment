import Image from "next/image";

export default function Header() {
    return (
        <header className="w-full bg-white border-b">
            <div className="mx-auto max-w-[1200px] px-6 h-[80px] flex items-center justify-between">

                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2">
                        <Image
                            src="/jobs/logo.png"
                            alt="Localists logo"
                            width={18}
                            height={18}
                            priority
                        />
                    </div>
                    <span className="text-2xl font-extrabold text-[#263238]">
                        localists
                    </span>
                    <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#263238] ml-8">
                        <div className="flex items-center gap-1 cursor-pointer">
                            Explore Our Services
                            <Image
                                src="/jobs/arrow_icon.png"
                                alt="arrow icon"
                                width={15}
                                height={14}
                                priority
                            />
                        </div>
                        <div className="flex items-center gap-1 cursor-pointer">
                            Advice
                            <Image
                                src="/jobs/arrow_icon.png"
                                alt="arrowicon2"
                                width={15}
                                height={14}
                                priority
                            />
                        </div>
                    </nav>
                </div>


                <div className="flex items-center gap-10">

                    <div className="hidden lg:flex items-center border border-gray-300 rounded-full px-4 py-2 w-[200px]">
                        <input
                            type="text"
                            placeholder="Search for a service"
                            className="flex-1 text-sm outline-none placeholder:text-[#263238] placeholder:font-medium"
                        />
                        <Image
                            src="/jobs/search.png"
                            alt="searchicon"
                            width={20}
                            height={20}
                            priority
                        />
                    </div>

                    <button className="text-sm font-medium text-[#263238]">
                        Login
                    </button>

                    <button className="bg-[#00AEEF] hover:bg-[#0096C7] text-white text-sm font-semibold px-4 py-2 rounded-full flex flex-row items-center gap-2">
                        <Image
                            src="/jobs/sign-up-icon.png"
                            alt="arrowicon2"
                            width={14}
                            height={14}
                            priority
                        />
                        Sign Up
                    </button>
                </div>

            </div>
        </header>
    );
}
