import img from "../src/assets/read.jpg"

function App() {
  return (
    <div className="fixed overflow-hidden inset-0 z-0">
      <img src={img} className="absolute h-screen w-screen object-cover inset-0"/>
      <div className="absolute flex flex-col gap-47 w-full justify-center items-center text-white top-4">
        <div className="flex w-full justify-between p-3 px-5">
          <h1 className="font-Hero text-2xl">Bloomora</h1>

          <div className="flex gap-7 text-sm">
            <div className="font-semibold">Home</div>
            <div>Product</div>
            <div>About</div>
            <div>Blog</div>
            <div>Contact</div>
          </div>

          <div className="border rounded-4xl p-2 px-4 border-white/20 text-xs">Start Creating</div>
        </div>

        <div className="flex flex-col gap-5 justify-center items-center">
          <div className="flex gap-2.5 text-5xl w-full font-Hero" style={{ transform: 'scaleY(1.2)' }}>
            <div className="text-slate-300">Your space to</div> 
            <div className="">think, dream,</div>
            <div className="text-slate-300">and</div>
            <div className="">build.</div>
          </div>
          <h1 className="text-[0.7rem] text-center text-slate-300"> We design digital spaces where thinkers and dreamers can focus deeply and create meaningfully <br/> thinkers and dreamers can focus deeply and create meaningfully </h1>
          <div className="border rounded-4xl p-2.5 px-7 bg-white/10 border-white/20 text-sm mt-2">
            <h1>Start Creating</h1>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
