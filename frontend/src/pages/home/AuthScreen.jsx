import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {ChevronRight} from "lucide-react"


const AuthScreen = () => {
    const [email, setEmail] = useState("")
    const navigate = useNavigate()

    const handleFormSubmit = (e) => {
        e.preventDefault()
        navigate("/signup?email=" + email)
    }

  return (
    <div className='hero-bg relative'>

        {/* navbar */}
        <header className="max-w-6xl mx-auto flex items-center justify-between p-4 pb-10">
            <img src="/netflix-logo.png" alt="logo" className="w-32 md:w-52" />
            <Link to={"/login"} className="text-white bg-red-600 py-1 px-2 rounded
            hover:bg-red-700 hover:cursor-pointer hover:ring-2 hover:ring-red-500/50
            hover:shadow-lg hover:shadow-red-500/50 transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-red-500">
              Sign In
            </Link>
        </header>

        {/* hero section */}
        <div className="flex flex-col items-center justify-center text-center py-40 text-white max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Unlimited Movies, TV Shows, and more</h1>
            <p className="text-lg mb-4">Watch anywhere. Cancel anytime.</p>
            <p className="mb-4">Ready to watch? Enter your email to create or restart your membership</p>
            <form className="flex flex-col md:flex-row gap-4 w-1/2" onSubmit={handleFormSubmit}>
            <input type="email"
                placeholder="Email address" 
                 className="p-3 rounded flex-1 bg-black/80 border border-gray-800" 
                 id="email"
                 value={email}
                 onChange={(e) => setEmail(e.target.value)}
            />
            <button className="bg-red-600 text-xl lg:text-2xl px-2 lg:px-6 py-1 lg:py-2 rounded flex justify-center
            items-center hover:bg-red-700 hover:cursor-pointer hover:ring-2 hover:ring-red-500/50
            hover:shadow-lg hover:shadow-red-500/50 transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-red-500">
                Get Started
                <ChevronRight className="size-6 md:size-8"/>
            </button>
            </form>
        </div>

        {/* seperator */}
        <div className="h-2 w-full  bg-gray-900" aria-hidden='true'/>

        {/* 1st section */}
        <div className="py-10 bg-black text-white">
            <div className="flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col px-4 md:px-2">
                {/* left side */}
                <div className="flex-1 text-center md:text-left">
                <h2 className=" text-4xl md:text-5xl font-extrabold mb-4"> Enjoy on your TV</h2>
                <p className="text-lg md:text-xl">
                    Watch on smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray, players and more.
                </p>
                </div>
                {/* right side */}
                <div className="flex-1 relative">
                    <img src="/tv.png" alt="tv image" className="mt-4 z-10 relative"/>
                    <video className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-1/2"
                        playsInline
                        autoPlay={true}
                        muted
                        loop
                    >
                        <source src="/hero-vid.mp4" type="video/mp4"/>
                    </video>
                </div>

            </div>

        </div>

        {/* seperator */}
        <div className="h-2 w-full  bg-gray-900" aria-hidden='true'/>

        {/* 2nd section */}
        <div className="py-10 bg-black text-white">
            <div className="flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col-reverse px-4 md:px-2">
                
                {/* left side */}
                <div className="flex-1">
                    <div className=" relative">
                        <img src="/stranger-things-lg.png" alt="stranger things image" 
                            className="mt-4"/>
                        <div className="flex items-center gap-2 absolute bottom-5 left-1/2 -translate-x-1/2
                        bg-black w-3/4 lg:w-1/2 h-24 border border-slate-500 rounded-md px-2 py-2">
                            <img src="/stranger-things-sm.png" alt="image" className="h-full rounded-md" />
                            <div className="flex justify-between items-center w-full">
                                <div className="flex flex-col gap-0">
                                    <span className="text-md lg:text-lg font-bold">Stranger Things</span>
                                    <span className="text-sm text-blue-500">Downloading...</span>
                                </div>
                                <img src="/download-icon.gif" alt="" className="h-12"/>
                            </div>
                        </div>
                    </div>
                </div>

                {/* right side */}
                <div className="flex-1 md:text-left text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-balance">
                    Download your shows to watch offline
                </h2>
                <p className="text-lg md:text-xl">
                    Save your favout=rites easily and always have something to watch
                </p>
                </div>

            </div>

        </div>

        {/* seperator */}
        <div className="h-2 w-full  bg-gray-900" aria-hidden='true'/>

        {/* 3rd section */}
        <div className="py-10 bg-black text-white">
            <div className="flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col px-4 md:px-2">
                
                {/* left side */}
                <div className="flex-1 text-center md:text-left">
                <h2 className=" text-4xl md:text-5xl font-extrabold mb-4">Watch Everywhere</h2>
                <p className="text-lg md:text-xl">
                    Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.
                </p>
                </div>

                {/* right side */}
                <div className="flex-1 relative overflow-hidden">
                    <img src="/device-pile.png" alt="device image" className="mt-4 z-10 relative"/>
                    <video className="absolute top-2 left-1/2 -translate-x-1/2 h-4/6 max-w-[63%]"
                        playsInline
                        autoPlay={true}
                        muted
                        loop
                    >
                        <source src="/video-devices.mp4" type="video/mp4"/>
                    </video>
                </div>

            </div>

        </div>

        {/* seperator */}
        <div className="h-2 w-full  bg-gray-900" aria-hidden='true'/>

        {/* 4th section */} 
        <div className="py-10 bg-black text-white">
            <div className="flex max-w-6xl mx-auto items-center justify-center md:flex-row flex-col-reverse px-4 md:px-2">
                
                {/* left side */}
                <div className="flex-1 relative">
                        <img src="/kids.png" alt="kids image" 
                            className="mt-4"/>
                </div>

                {/* right side */}
                <div className="flex-1 md:text-left text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-balance">
                    Create profile for kids
                </h2>
                <p className="text-lg md:text-xl">
                    Send kids on adeventures with their favourite characters in a space made just for them-free with your membership.
                </p>
                </div>

            </div>

        </div>

    </div>
  )
}

export default AuthScreen