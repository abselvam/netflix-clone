import { Link, useParams } from "react-router-dom"
import { useContentStore } from "../store/content"
import { useEffect, useRef, useState } from "react"
import axios from "axios"
import Navbar from "../components/Navbar"
import { ChevronLeft, ChevronRight } from "lucide-react"
import {ORIGINAL_IMG_BASE_URL, SMALL_IMG_BASE_URL} from "../utils/constants"
import WatchPageSkeleton from "../components/skeletons/WatchPageSkeleton"


function formatReleaseDate(date) {
    return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    })
}

const WatchPage = () => {
    const {id} = useParams()
    const [trailers, setTrailers] = useState([])
    const [currentTrailerIdx, setCurrentTrailerIdx] = useState(0)
    const [loading, setLoading] = useState(true)
    const [content, setContent] = useState({})
    const [similarContent, setSimilarContent] = useState([])
    const {contentType} = useContentStore()

    const [videoStarted, setVideoStarted] = useState(false);

    const getThumbnailUrl = (videoKey) => {
    return `https://img.youtube.com/vi/${videoKey}/hqdefault.jpg`;
    };

    const sliderRef = useRef(null)

    useEffect(() => {
    window.scrollTo(0, 0);
    }, [id])

    const smoothScroll = (element, distance, duration = 400) => {
    let start = element.scrollLeft;
    let startTime = null;

    const animation = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;

        const run = easeInOutQuad(timeElapsed, start, distance, duration);
        element.scrollLeft = run;

        if (timeElapsed < duration) requestAnimationFrame(animation);
    };

    const easeInOutQuad = (t, b, c, d) => {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    };

    requestAnimationFrame(animation);
};

    useEffect(() => {
        const getTrailers = async () => {
            try {
                const res = await axios.get(`/api/v1/${contentType}/${id}/trailers`)
                setTrailers(res.data.trailers)
            } catch (error) {
                if(error.message.includes('404')){
                    console.log('No trailers found')
                    setTrailers([])
                }
            }
        } 
        getTrailers()
    }, [contentType, id])

    useEffect(() => {
        const getSimilarContent = async () => {
            try {
                const res = await axios.get(`/api/v1/${contentType}/${id}/similar`)
                setSimilarContent(res.data.similar)
            } catch (error) {
                if(error.message.includes('404')){
                    console.log('No trailers found')
                    setSimilarContent([])
                }
            }
        } 
        getSimilarContent()
    }, [contentType, id])

    useEffect(() => {
        const getContentDetails = async () => {
            try {
                const res = await axios.get(`/api/v1/${contentType}/${id}/details`)
                setContent(res.data.content)
            } catch (error) {
                if(error.message.includes('404')){
                    console.log('No trailers found')
                    setContent(null)
                }
            }
            finally{
                setLoading(false)
            }
        } 
        getContentDetails()
    }, [contentType, id])

    const handleNext = () => {
        if(currentTrailerIdx < trailers.length - 1){
            setCurrentTrailerIdx(currentTrailerIdx+1)
        }
    }
    const handlePrev = () => {
        if(currentTrailerIdx>0){
            setCurrentTrailerIdx(currentTrailerIdx-1)
        }
    }

    const scrollLeft = () => {
        if(sliderRef.current){
            smoothScroll(sliderRef.current, -sliderRef.current.offsetWidth)
        }
    }
    const scrollRight = () => {
        if(sliderRef.current){
            smoothScroll(sliderRef.current, sliderRef.current.offsetWidth)
        }
    }

    if(loading){
        return(
            <div className="min-h-screen bg-black p-10">
                <WatchPageSkeleton/>
            </div>
        )
    }

    if(!content){
        return(
            <div className="bg-black text-white h-screen">
                <div className="max-w-6xl mx-auto">
                    <Navbar/>
                    <div className="text-center mx-auto px-4 py-8 h-full mt-40">
                        <h2 className="text-2xl sm:text-5xl font-bold text-black"> 404 CONTENT NOT FOUND</h2>

                    </div>

                </div>

            </div>
        )
    }

  return (
    <div className="bg-black min-h-screen text-white">
        <div className="mx-auto container px-4 py-8 h-full">
            <Navbar/>
            {trailers.length > 0 && (
                <div className="flex justify-between items-center mb-4">
                    <button onClick={handlePrev} className={`
                        bg-gray-500/70 hover:bg-gray-500 text-white py-2 px-4 rounded 
                        ${currentTrailerIdx === 0 ? 
                            'cursor-not-allowed opacity-50' : ' cursor-pointer'
                        }`}
                        disabled={currentTrailerIdx === 0}>
                        <ChevronLeft size={24}/>
                    </button>

                    <button onClick={handleNext} className={`
                        bg-gray-500/70 hover:bg-gray-500 text-white py-2 px-4 rounded 
                        ${currentTrailerIdx === trailers.length - 1 ? 
                            'cursor-not-allowed opacity-50' : 'cursor-pointer'
                        }`}
                        disabled={currentTrailerIdx === trailers.length - 1}>
                        <ChevronRight size={24}/>
                    </button>
                </div>
            )}

            <div className="aspect-video mb-8 p-2 sm:px-10 md:px-32">
                {trailers.length > 0 && (
                    <div className="w-full h-[70vh] mx-auto overflow-hidden rounded-lg bg-black relative">
                    {!videoStarted ? (
                        <div 
                        className="w-full h-full cursor-pointer relative group"
                        onClick={() => setVideoStarted(true)}
                        >
                        {/* YouTube Thumbnail */}
                        <img 
                            src={getThumbnailUrl(trailers[currentTrailerIdx].key)}
                            alt={`${trailers[currentTrailerIdx].name} thumbnail`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                            // If thumbnail fails, hide the image and rely on background
                            e.target.style.display = 'none';
                            }}
                        />
                        
                        {/* Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-transparent via-black/20 to-black/60">
                            <div className="text-center">
                            <div className="w-20 h-20 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 transform hover:scale-110">
                                <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z"/>
                                </svg>
                            </div>
                            <p className="text-white text-xl font-semibold mb-2">Play Trailer</p>
                            <p className="text-white text-sm opacity-90">
                                {trailers[currentTrailerIdx].name}
                            </p>
                            </div>
                        </div>
                        </div>
                    ) : (
                        <iframe
                        src={`https://www.youtube.com/embed/${trailers[currentTrailerIdx].key}?autoplay=1&rel=0`}
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title={`${trailers[currentTrailerIdx].name}`}
                        />
                    )}
                    </div>
                )}
            

                {trailers?.length === 0 && (
                    <h2 className="text-xl text-center mt-5">
                    No trailers available for {" "}
                    <span className="font-bold text-red-600">
                        {content?.title || content.name}
                    </span>
                    </h2>
                )}
            </div>

            {/* movie details */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-20
            max-w-6xl mx-auto">
                <div className="mb-4 md:mb-0 ">
                    <h2 className="text-5xl font-bold text-balance">
                        {content?.title || content?.name}
                    </h2>
                    <p className="mt-4">
                        {formatReleaseDate(content?.release_date || content?.first_air_date)} | {" "}
                        {content?.adult ? (
                            <span className="text-red-600">18+</span>
                        ) : (
                            <span className="text-green-600">PG-13</span>
                        )}{" "}
                    </p>

                    <p className="mt-4 text-lg">{content?.overview}</p>

                </div>

                <img src={ORIGINAL_IMG_BASE_URL + content?.poster_path} alt="poster image" 
                className="max-h-[600px] rounded-md"/>

            </div>
            
            {similarContent.length > 0 && (
                <div className="mt-12 max-w-5xl mx-auto relative">
                    <h3 className="text-3xl font-bold mb-4">
                        Similar Movies / TV Shows 
                    </h3>

                    <div className="flex overflow-x-auto gap-4 pb-4 group
                    [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" ref={sliderRef}>
                        {similarContent.map((content) => {
                            if (content.poster_path === null) return null;
                            return(
                            <Link key={content.id} to={`/watch/${content.id}`}
                            className="w-52 flex-none">
                                <img src={SMALL_IMG_BASE_URL+content?.poster_path} alt="poster image" 
                                className="w-full h-auto rounded-md"/>
                                <h4 className="mt-2 text-lg font-semibold">
                                    {content?.title || content?.name}
                                </h4>
                            </Link>)
                            })}

                        <ChevronRight
                        className="absolute top-1/2 -translate-y-1/2 right-2 w-8 h-8
                        opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer
                        bg-red-600 text-white rounded-full"
                        onClick={scrollRight}
                        />
                        <ChevronLeft
                        className="absolute top-1/2 -translate-y-1/2 left-2 w-8 h-8
                        opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer
                        bg-red-600 text-white rounded-full"
                        onClick={scrollLeft}
                        />

                    </div> 

                </div>
            )}

        </div>

    </div>
  )
}

export default WatchPage