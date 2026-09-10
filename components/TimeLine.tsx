"use client";

import { anim, data } from "@/data/dataAM";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function Timeline() {
  const [progress, setProgress] = useState(0);
  const [height, setHeight] = useState(2000);

  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateHeight = () => {
      if (timelineRef.current) {
        setHeight(timelineRef.current.scrollHeight);
      }
    };

    updateHeight();

    window.addEventListener("resize", updateHeight);

    return () => {
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const section = timelineRef.current;

      if (!section) return;

      const rect = section.getBoundingClientRect();

      const sectionTop = window.scrollY + rect.top;
      const sectionHeight = section.offsetHeight;

      const start = sectionTop - window.innerHeight / 2;
      const end = sectionTop + sectionHeight - window.innerHeight / 2;

      const progress = Math.min(
        Math.max((window.scrollY - start) / (end - start), 0),
        1
      );
      setProgress(progress);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const SVG_TOP_OFFSET = 200;

  return (
    <section className="relative -mt-15 overflow-hidden py-5">

      {/* SVG PATH */}

      <svg
        className="absolute left-1/2 -translate-x-1/2 pointer-events-none z-0"
        style={{ top: SVG_TOP_OFFSET }}
        width="300"
        height={height}
        viewBox={`0 0 250 ${height}`}
      >
        <path
          id="timeline-path"
          d={`
      M125 0
      C380 ${height * 0.18}
        60 ${height * 0.16}
        51 ${height * 0.30}

      C50 ${height * 0.39}
        40 ${height * 0.40}
        160 ${height * 0.48}

      C410 ${height * 0.66}
        110 ${height * 0.69}
        30 ${height * 0.77}

      C0 ${height * 0.8}
        0 ${height * 0.9}
        50 ${height}
    `}
          fill="none"
          stroke="#fdf8ee"
          strokeWidth="2"
          strokeDasharray=""
        />
      </svg>

      {/* HEART */}
      <Heart
        progress={progress}
      />

      {/* CONTENT */}
      <div
        ref={timelineRef}
        className="relative z-9  py-5 tracking-[25%]"
      >

        <div className=" relative z-9 mx-auto w-max text-center text-4xl mb-20">

          <h1 className=" text-3xl mt-15 mb-9">{data.days[0]}</h1>
          <div className="flex gap-4">
          </div>
        </div>

        <div className="flex flex-col gap-24">
          {data.program.map((el: any, i: number) => (
            <div
              key={i}
              className={`flex items-center justify-end ${i % 2 === 0 ? "justify-start" : ""
                }`}
            >
              <Link
                href={
                  el.address}
                className={`px-3 ${i % 2 === 0
                  ? "text-center justify-items-center"
                  : "text-center justify-items-center"
                  }`}
              >
                  <Image
                    src={el.loc}
                    alt=""
                    width={200}
                    height={200}
                    className={` ${ i==0 || i==1 ?"h-35" :i==3 ?"w-70!" :  i==2 ?"h-45" : "" }  w-max object-contain  `}
                  />
                <motion.h2
                  {...anim}
                  className="text-3xl mt-5"
                >
                  {el.time}
                </motion.h2>

                <motion.p
                  {...anim}
                  className="text-xl  my-5"
                >
                  {el.title}
                </motion.p>
                
                <motion.p
                  {...anim}
                  className="text-base  my-5"
                >
                  {el.sub}
                </motion.p>
                <motion.h3
                  {...anim}
                  className={`flex gap-2 bg-[#fdf8ee] w-max  mx-auto mt-5 rounded-xl py-1 px-4 text-guyn items-center text-բասե ${i % 2 !== 0
                    ? "flex-row-reverse"
                    : ""
                    }`}
                >
                  <span className="mt-1">Հասցե</span>

                </motion.h3>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Heart({ progress }: { progress: number }) {
  const [position, setPosition] = useState({
    x: 125,
    y: 0,
  });

  const SVG_TOP_OFFSET = 200;

  useEffect(() => {
    const path = document.getElementById(
      "timeline-path"
    ) as SVGPathElement | null;

    if (!path) return;

    const length = path.getTotalLength();

    const point = path.getPointAtLength(
      length * Math.min(progress, 1)
    );

    setPosition({
      x: point.x,
      y: point.y,
    });
  }, [progress]);

  return (
    <div
      className="absolute z-50"
      style={{
        left: `calc(50% + ${position.x - 125}px)`,
        top: position.y + SVG_TOP_OFFSET,
        transform: "translate(-50%, -50%)",
      }}
    >
      <div className="relative w-14 h-14">
        <Image
          src="/icon2.png"
          alt="heart"
          fill
        />

        <span className="absolute inset-0 flex items-center justify-center text-[#efe7dc] font-bold text-sm">
          {data.days[2]}
        </span>
      </div>
    </div>
  );
}