import Image from "next/image";
import CountUp from "react-countup";

export default function AboutComponent() {
  return (
    <div className="container py-16 bg-black text-white">
      {/* TITLE */}
      <div className="flex items-center justify-between pb-4">
        <h2 className="py-4 text-3xl font-extrabold leading-tight lg:text-5xl">
          Ruang yang estetik muncul  <br /> ketika unsur-unsurnya selaras.
        </h2>
        {/* <p className="tracking-wider">WORLD AWARD</p> */}
      </div>

      {/* CONTENT GRID */}
      <div className="grid lg:grid-cols-2 gap-10 place-items-center pt-6">
        {/* LEFT IMAGE */}
        <Image
          src="/image/aboutfront.png"
          width={900}
          height={500}
          alt="About Image"
          className="max-md:hidden rounded-lg"
        />

        {/* RIGHT TEXT */}
        <div>
          <p className="px-2 lg:px-12 pb-4">
            Sembilan Puluh interior adalah perusahaan yang bergerak di bidang
            desain interior. Kami menyediakan desain interior terbaik untuk
            rumah Anda. Telah dipercaya oleh banyak klien dan mendapatkan
            penghargaan internasional atas karya kami.
          </p>

          {/* AWARDS */}
          {/* <div className="flex px-2 lg:px-12 pt-4 gap-x-4">
            <Image
              src="/image/awards.png"
              width={100}
              height={80}
              alt="Award"
              className="h-[80px] object-contain"
            />
            <Image
              src="/image/awards1.png"
              width={100}
              height={80}
              alt="Award"
              className="h-[80px] object-contain"
            />
          </div> */}
        </div>
      </div>

      {/* COUNT UP */}
      {/* <div className="pt-16 text-center">
        <CountUp
          start={0}
          end={1000}
          duration={2}
          separator=","
        >
          {({ countUpRef, start }) => (
            <div>
              <span ref={countUpRef} className="text-4xl font-bold" />
              <div className="mt-4">
                <button
                  onClick={start}
                  className="px-4 py-2 bg-white text-black rounded-md hover:bg-gray-200"
                >
                  Start Count
                </button>
              </div>
            </div>
          )}
        </CountUp>
      </div> */}
    </div>
  );
}
