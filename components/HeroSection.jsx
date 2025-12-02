import Image from "next/image";
import { TbArrowUpRight } from "react-icons/tb";

export default function HeroSection() {

    return (

        <div className="bg-black w-full h-full">
            <div className="container py-0 text-center lg:py-0 lg:text-left lg:flex lg:justify-between ">
                <div className="lg:w-1/2 xl:py-14 lg:py-8">
                    {/* <p className="tracking-widest"></p> */}
                    <h1 className="py-4 text-3xl font-extrabold leading-tight text-white xl:text-6xl lg:text-4xl">Spesialis <br/> Interior Rumah</h1>
                    <p className="pb-6 text-gray-500 xl:pb-10">
                        Mitra Terpercaya anda dalam membuat  <br />Interiro rumah <br />
                    </p>
                    <button className="inline-flex items-center px-8 py-3 text-white rounded-full shadow-lg bg-gray-950 hover:bg-gray-800 hover:ring-2 hover:ring-gray-950 ring-offset-2 ">Konsultasi Sekarang <TbArrowUpRight className="w-5 h-5 ml-2" /></button>
                </div>

                <div className="w-full">
                    <Image src="/image/project2.jpg" width={1000} height={500} alt="" className="absolute right-0 xl:h-[448px] xl:w-[700px] lg:h-[344px] lg:w-[500px]  hidden lg:block" />
                </div>

            </div>
        </div>
    );
}