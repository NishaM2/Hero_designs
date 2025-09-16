import { useState } from "react";
import img1 from "../src/assets/pic.jpg"
import vid from "../src/assets/vid.mp4"
import pic2 from "../src/assets/pic 2.jpg"

export default function App() {
  const [position, setPosition] = useState(50);

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden">
      <video
        src={vid}
        autoPlay
        playsInline
        loop
        muted
        className="absolute inset-0 w-screen h-screen object-cover filter grayscale"
      />
   
      <video
        src={vid}
        autoPlay
        playsInline
        loop
        muted
        className="absolute inset-0 w-screen h-screen object-cover pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />

      <div className="absolute flex flex-col gap-10 text-white font-Hero font-light p-10 w-full">
        <div className="text-xs text-gray-300">5000+ Photos Retouched</div>
        <div className="flex flex-col gap-4 text-6xl">
          <div className="flex gap-4 mt-10 items-center">
            <h1>Making</h1>
            <img src={img1} className="h-10"/>
            <h1>bad shots</h1>
          </div>
          <div className="flex gap-4 items-center">
            <h1>look truly</h1>
            <h1 className="text-red-600">cinematic</h1>
            <img src={img1} className="h-10"/>
          </div>
        </div>

        <div className="mt-35">
          <img src={pic2} className="h-25"/>
          <h1 className="text-xs text-gray-300 mt-5"> I specialize in advanced photo retouching, cinematic color grading, and <br/> creative editing for portraits, fashion, landscapes, and product photography<br/> Let's give your images the Magic they deserve </h1>
        </div>

        <div className="flex w-full justify-between mt-3 ">
            <div className="flex items-center gap-5">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" className="h-10 w-10 rounded-full"/>
              <h1 className="font-semibold text-lg">Jason Cole
                <h1 className="font-light text-xs">
                  Photo Editor, Los Angeles
                </h1>
              </h1>
            </div>

            <div className="flex gap-2 text-xs justify-center items-center">
              <div className="bg-white/5 p-2 rounded-md">Portfolio</div>
              <div className="bg-white/5 p-2 rounded-md">Services</div>
              <div className="bg-white/5 p-2 rounded-md">About</div>
            </div>

            <div className="flex justify-center items-center gap-2 bg-red-600 rounded-xs px-2 text-xs">
              <h1>Lets talk</h1>
              <div className="bg-white p-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="red" className="bi bi-arrow-up-right" viewBox="0 0 16 16">
                  <path fill-rule="evenodd" d="M14 2.5a.5.5 0 0 0-.5-.5h-6a.5.5 0 0 0 0 1h4.793L2.146 13.146a.5.5 0 0 0 .708.708L13 3.707V8.5a.5.5 0 0 0 1 0z"/>
                </svg>
              </div>
            </div>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="absolute inset-y-0 left-0 w-screen appearance-none bg-transparent cursor-grab"
        style={{
          accentColor: "white"
        }}
      />

      <div
        className="absolute top-0 h-full w-0.5 bg-white"
        style={{ left: `${position}%` }}
      />
    </div>
  )
}
