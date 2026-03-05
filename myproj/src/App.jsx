import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <div className="outline-amber-800 outline-3"> */}
      <div>
        {/* <h1 className="text-3xl font-bold underline">Main</h1>
        <p className="text-[#ff0000] italic">Hello World</p>
        <p className="text-[rgb(87,184,124)]">First Paragraph</p>
        <div className="bg-gray-200 mx-2 my-3">
          <p className="text-blue-500 pl-3">First Div tag</p>
          <p className="text-blue-500 px-3">Second Div tag</p>
        </div>
        <p> New Paragraph </p> */}

        {/* <div>
          <p> TypoGraphy </p>
          <p className="text-base"> Get me some water Javascript </p>
          <p className="text-3xl"> Get me some water </p>
          <p className="text-2xl font-black"> Go for a break </p>
          <p className="font-sans"> Normal Heading </p>
          <p className="font-serif"> Articles </p>
          <p className="font-mono"> For code </p>
          <p className="font-['-apple-system']">Normal Heading - Segoe_UI</p>
          <p className="lg:font-['Times_New_Roman',serif] ">
            Normal Heading - Hurry -Internal
          </p>
          <p className="leading-relaxed"> Line Height </p>
          <p className="tracking-widest"> Letter spacing </p>
          <p className="text-left"> Text-align </p>
          <p className="uppercase"> Case </p>
          <p className="capitalize">hurry - internal</p>
          <p className="line-through">Text Decoration</p>
          <p className="text-2xl md:text-4xl lg:text-6xl"> Responsiveness</p>
        </div> */}

        {/* <h1 className="border-4 border-double rounded-lg"> Hello </h1>

        <div className="border-2 p-2 w-full">Stranger Things - width</div> */}
        {/* <div className="h-screen">
          <div className="rounded-lg bg-gray-200 p-2 h-1/3">Stranger Things - height </div>
        </div> */}

        <div className="gap-4 m-1 bg-amber-200 text-[Times_New_Roman]">
          Dark Mode
        </div>
        <div>
          <button
            className="bg-emerald-200 rounded p-2
                                dark:bg-gray-300"
          >
            Click-me
          </button>
        </div>

        <div className="gap-4 m-3 bg-amber-200"> Block & overflow </div>
        <span className="bg-blue-200 m-2 p-1 inline-block h-20 w-20 overflow-auto">
          This is a span span span span span span
        </span>
        <div className="gap-4 m-3 bg-amber-200"> span -static </div>
        <div className="flex flex-wrap">
          <div className="bg-gray-100 m-2 p-2 flex-1"> code io </div>
          <div className="bg-gray-300 m-2 p-2 shrink-0 order-2 flex-2/3">
            logic io
          </div>
          <div className="bg-gray-300 m-2 p-2 order-1 flex-1/3"> new io </div>
        </div>

        <div className="gap-4 m-3 bg-amber-200"> Grid -static </div>
        <div className="m-3 grid grid-cols-3 gap-4 gap-x-4 gap-y-2">
          <div className="bg-blue-300 h-26 col-span-2">Home</div>
          <div className="bg-blue-400"> Login </div>
          <div className="bg-blue-500"> Signup </div>
          <div className="bg-blue-300 h-26 row-span-2">Home</div>
          <div className="bg-blue-400"> Login </div>
          <div className="bg-blue-500"> Final </div>
        </div>

        <div className="gap-4 m-1 bg-amber-200"> Responsive Type - below </div>

        <div className="m-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 gap-x-4 gap-y-2">
          <div className="bg-blue-300 h-10">Home</div>
          <div className="bg-blue-400 h-10"> Login </div>
          <div className="bg-blue-500 h-10"> Signup </div>
          <div className="bg-blue-300 h-10">Home</div>
          <div className="bg-blue-400 h-10"> Login </div>
          <div className="bg-blue-500 h-10"> Final </div>
        </div>

        <div className="gap-4 m-1 bg-amber-200"> Menu Bar & contents </div>

        <div className="m-3 grid grid-cols-6">
          <div className="bg-cyan-200 col-span-1"> Navigation </div>
          <div className="bg-cyan-300 col-span-5"> Contents </div>
        </div>

        <div className="gap-4 m-1 bg-amber-200"> Interactivity </div>

        <div className="m-2 p-2">
          <button className="bg-emerald-200 rounded p-2 hover:bg-amber-600">
            Click-me
          </button>
          <br></br> <br></br>
          <button className="bg-red-200 rounded p-2 active:bg-amber-600 active:scale-90">
            Active
          </button>
          <br></br> <br></br>
          <input
            type="text"
            className="border focus:ring-2 focus:ring-green-200 rounded"
          />
          <div className="gap-4 m-1 bg-amber-200">
            Transtion,duration, hover-scale+
          </div>
          <div
            className="group transition duration-300 
                        ease-in-out shadow-md
                        hover:scale-105 hover:shadow-xl
                        opacity-90
                      bg-orange-100 m-2 p-2 rounded"
          >
            <div className="group-hover:text-red-400 text-center"> Titanic</div>
            <div className="group-hover:text-green-400 text-center"> Rose </div>
          </div>
          <div className="gap-4 m-1 bg-amber-200">Accent with disable</div>
          <div>
            <input
              className="accent-fuchsia-300 disabled:opacity-50"
              type="checkbox"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
