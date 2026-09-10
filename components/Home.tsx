"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MusicPlayer } from "./music";
import { motion } from "framer-motion";
import { Footer } from "./footer";
import AttendanceGuests from "./RSVP";
import { anim, data } from "@/data/dataAM";
import { TimeBox } from "./TimeBox";
import { Calendar } from "./Calendar";
import Timeline from "./TimeLine";

export function Home() {
  const [openEnvelope, setOpenEnvelope] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  let {
    day,
    names,
    txt1,
    txt1Title,
    txt3,
    vazox1 } = data

  useEffect(() => {
    if (openEnvelope) {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [openEnvelope]);

  return (
    <div
      className={`${openEnvelope ? "" : "relative h-dvh overflow-hidden"} ${data.font} mx-auto max-w-md tracking-[20%] text-center overflow-x-hidden text-vrayi `}
    >
      <div
        onClick={() => setOpenEnvelope(true)}
        className={`${openEnvelope ? "animate-bounceYB" : ""} bg-center bg-cover z-52 w-100 h-screen right-1/2  absolute shadow-2xl  shadow-amber-100 `}
        style={{ backgroundImage: `url("/envelope.png")` }}
      ></div>
      <div
        onClick={() => setOpenEnvelope(true)}
        className={`${openEnvelope ? "animate-bounceYT" : ""} bg-center bg-cover z-51 w-100 left-1/2 h-screen  shadow-2xl shadow-amber-100  absolute `}
        style={{ backgroundImage: `url("/envelope2.png")` }}
      ></div>
      <img
        src="/forenvelope.png"
        alt="envelop"
        onClick={() => setOpenEnvelope(true)}
        className={`${openEnvelope ? "opacity-0" : ""}  transition-all duration-100  absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2  cursor-pointer z-60 w-50 `}
      />

      <p
        onClick={() => setOpenEnvelope(true)}
        className={`${openEnvelope ? "opacity-0" : ""} w-full text-center z-70 absolute left-1/2 top-1/5 -translate-x-1/2 -translate-y-1/2 text-[#fdf7eb] text-2xl tracking-widest `}
      >{data.open[0]}<br /> {data.open[1]}</p>
      <p
        onClick={() => setOpenEnvelope(true)}
        className={`${openEnvelope ? "opacity-0" : ""} z-70 absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 text-[#fdf7eb] text-2xl tracking-widest mt-10 `}
      >{data.open[2]}</p>


      {/* music button */}
      <div>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="fixed z-50 p-1  rounded-[20px] right-7 top-7 w-15  h-15 flex justify-center items-center"
        >
          <Image
            src="/icon1.png"
            alt="icon1"
            width={500}
            height={500}
            className=" w-full p-2 object-contain "
          />
        </button>

        <MusicPlayer isPlaying={isPlaying} />
      </div>

      <div className=" bg-cover bg-center m-auto max-w-md w-full h-max" style={{ backgroundImage: `url("/bg.png")` }}>
        <div className="relative   h-[80vh]">
          <Image
            width={500}
            height={500}
            src="/firsticonn.png"
            alt=""
            className="w-[90vw] left-1/2 -translate-x-1/2   h-[80vh] object-contain absolute  "
          />
          <Image
            width={500}
            height={500}
            src="/first2iconn.png"
            alt=""
            className="w-[45vw] h-full object-contain top-1/2 left-1/2 -translate-x-1/2  -translate-y-1/2 mx-auto absolute  "
          />
        </div>

          <motion.h2
            {...anim}
            className="text-center text-[#fff8ee]   mb-30 w-full  text-3xl font-bold"
          >
            {names}
          </motion.h2>

        <div className=" relative w-full  text-2xl text-vrayi ">
          <div className="  bg-[#efe7dc] text-guyn rotate-4 ">

            <div className="  whitespace-nowrap animate-marquee-2   -translate-x-full">
              {vazox1}
            </div>
          </div>
          <div className="relative text-[#fff8ee] my-15">
            <motion.h2 {...anim} className={` mt-10 text-4xl  `}>
              {day}
            </motion.h2>
          </div>
          <div className=" bg-[#efe7dc] text-guyn rotate-4 ">

            <div className="  whitespace-nowrap animate-marquee-2   -translate-x-full">
              {vazox1}
            </div>

          </div>
        </div>

        <div className=" mt-20 py-35 text-guyn grid gap-8 w-full bg-cover bg-no-repeat  bg-center" style={{ backgroundImage: `url("/bg-1.png")` }} >
          <motion.h2 {...anim} className="FontArmHmk text-2xl font-bold">
            {txt1Title}
          </motion.h2>
          <motion.p {...anim} className=" px-4 text-xl ">
            {txt1}
          </motion.p>
        </div>

        <Timeline />

        <TimeBox />

        <Calendar year={data.calendar[2]} month={data.calendar[1]} highlightDay={data.calendar[0]} />

        {/* <AttendanceGuests />

        <div className=" py-25  mt-20 text-guyn grid gap-8 w-full bg-cover bg-no-repeat  bg-center" style={{ backgroundImage: `url("/bg-3.png")` }} >

          <motion.h2 {...anim} className=" mx-5 text-xl">
            {txt3}
          </motion.h2>
        </div> */}
        <Footer />
      </div>
    </div>
  );
}
