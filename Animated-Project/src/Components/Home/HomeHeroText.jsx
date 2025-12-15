import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] text-center lg:pt-0 pt-[65vh] transition-all duration-700 ease-in-out">
      <div className="text-[9.5vw] uppercase  flex justify-center items-center leading-[9.5vw]">
        The spark for
      </div>
      <div className="text-[9.5vw] uppercase leading-[9.5vw] flex  justify-center items-start">
        all
        <div className="h-[7.5vw] w-[16vw] rounded-full overflow-hidden opacity-80">
          <Video />
        </div>
        things
      </div>
      <div className="text-[9.5vw] uppercase  flex justify-center items-center leading-[9.5vw]">
        creative
      </div>
    </div>
  );
};

export default HomeHeroText;
