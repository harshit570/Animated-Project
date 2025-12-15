import React, { useContext, useRef } from "react";
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { NavbarContext } from "../../context/NavContext";

const FullNavbar = () => {
  const fullLinknavRef = useRef(null)
  const fullScreenRef = useRef(null)
  const [NavOpen, setNavOpen] = useContext(NavbarContext)

  function gsapAnimation(){
    const tl = gsap.timeline()
    tl.to('.fullScreenNav',{
        display:'block'
      })
    tl.to('.stairing', {
      delay:0.2,
      height:'100%',
      stagger:{
        amount:-0.3
      }
    })
     tl.to('.link',{
      opacity:1,
      rotateX:0,
      stagger:{
        amount:0.2
      }
    })
    tl.to('.navLink',{
      opacity:1
    })
  }
  function gsapAnimationReverse(){
     const tl = gsap.timeline()
      tl.to('.link',{
      opacity:0,
      rotateX:90,
      stagger:{
        amount:0.1
      }
    })
    tl.to('.stairing', {
      height:0,
      stagger:{
        amount:-0.3
      }
    })
    tl.to('.navLink',{
      opacity:0
    })
    tl.to('.fullScreenNav',{
        display:'none',
      })
  }

  useGSAP(()=>{  
    if(NavOpen){
      gsapAnimation()
    }else{
      gsapAnimationReverse()
    }
  },[NavOpen])

  return (
    <div ref={fullScreenRef} id="fullScreenNav" className=" fullScreenNav hidden text-white h-screen w-full overflow-hidden absolute z-50">
      <div className="h-screen w-full fixed">
        <div className="h-full w-full flex">
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
          <div className="stairing h-full w-1/5 bg-black"></div>
        </div>
      </div>
      <div ref={fullLinknavRef} className="relative">
        <div className=" navLink w-full flex justify-between items-start lg:p-5 p-2 ">
          <div className="h-20 w-30 sm:h-20 sm:w-30 lg:h-30 lg:w-40">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 103 44">
              <path
                fill="white"
                fillRule="evenodd"
                d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"
              ></path>
            </svg>
          </div>
          <div onClick={()=>{
            setNavOpen(false);
          }} className="h-20 w-30 relative cursor-pointer">
            <div className="absolute bg-[#d3fd50] origin-top h-36 w-0.5 -rotate-55"></div>
            <div className="absolute bg-[#d3fd50] origin-top h-36 w-0.5 rotate-55 right-0"></div>
          </div>
        </div>
        <div className="-my-4 mt-5">
          <div className="link origin-top relative border-t-2 border-white">
            <h1 className="font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
              work
            </h1>
            <div className="moveLink flex absolute top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  see everything
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  see everything
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  see everything
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290.jpg?w=640&h=290&s=ac50a70feaaa2601b3aacad544c6045b"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  see everything
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail.jpg?w=640&h=290&s=c3eae0b44f029a1f39a666ffa3c2ca99"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative border-t-2 border-white">
            <h1 className="font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
              agency
            </h1>
            <div className="moveLink flex absolute top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  known us
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  known us
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/teamMembers/MEGGIE_640X290_2.jpg?w=640&h=290&s=547adc6f80885f8627de0683f7e03362"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  known us
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/teamMembers/PLP_640x280.jpg?w=640&h=290&s=e675a180832a690a53a22b25ea7fa365"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  known us
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/teamMembers/MEGGIE_640X290_2.jpg?w=640&h=290&s=547adc6f80885f8627de0683f7e03362"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative border-t-2 border-white">
            <h1 className="font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
              contact
            </h1>
            <div className="moveLink flex absolute top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  send us a fax
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  send us a fax
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  send us a fax
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  send us a fax
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/teamMembers/blank_copie_2.jpg?w=640&h=290&s=b6f8d41383b2ee7821dcaec8b68295ec"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="link origin-top relative border-y-2 border-white">
            <h1 className="font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
              blog
            </h1>
            <div className="moveLink flex absolute top-0 bg-[#D3FD50] text-black">
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  read articles
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  read articles
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif"
                  alt=""
                />
              </div>
              <div className="moveX flex items-center">
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  read articles
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/images/blog/blogImg/K72_article_ChatGPT_blogue.jpg?w=640&h=290&s=cec2aa341c22369e36e602c558c49e2a"
                  alt=""
                />
                <h2 className="whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl uppercase lg:leading-[0.8] lg:pt-6 pt-3 text-center">
                  read articles
                </h2>
                <img
                  className="lg:h-24 h-15 mx-5 shrink-0 lg:w-57 w-29 object-cover rounded-full"
                  src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullNavbar;
