import React from "react";
import { BsFillLightningFill } from "react-icons/bs";

const Home = () => {
  return (
    <section className="min-h-screen bg-linear-to-br from-black to-green-950">
      <div className="py-40 px-8 text-white">
        {/* button and logo */}
        <div className="flex items-center gap-3 pl-1 pr-3 py-1 text-[10px] rounded-full border border-white/20 w-fit">
          <p className="bg-white size-5 flex justify-center items-center rounded-full">
            <BsFillLightningFill className="text-black" />
          </p>
          <span>Series O funding round was closed</span>
        </div>
        {/* hero text */}
        <div className="max-w-xl space-y-6">
          <h1 className="text-[50px]  leading-15">
            Your smartest AI assistant{" "}
            <span className="text-green-600">work faster and smarter</span>
          </h1>
          <p className="text-sm">
            {" "}
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            Perferendis, provident commodi! Qui modi, maxime atque sapiente quod
            nulla id. Omnis.
          </p>
        </div>

        {/* cta's */}
        <div>
          <button>get started</button>
          <button>discover more</button>
        </div>
      </div>
    </section>
  );
};

export default Home;
