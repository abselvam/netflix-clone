import { useEffect, useRef, useState } from "react"
import { useContentStore } from "../store/content"
import axios from "axios"
import { Link } from "react-router-dom"
import { SMALL_IMG_BASE_URL } from "../utils/constants"
import { ChevronLeft, ChevronRight } from "lucide-react"

const MovieSlider = ({category}) => {
    const [content, setContent]  = useState([])
    const [showArrows, setShowArrows] = useState(false)

    const sliderRef = useRef(null)
    
    const {contentType} = useContentStore()
    const formattedContentType = contentType === "movie" ? "Movies" : "TV Shows"
    const formattedCategoryName = category.replaceAll("_", " ")[0].toUpperCase() + 
    category.replaceAll("_", " ").slice(1)

    useEffect(() => {
        const getContent = async () => {
            const res = await axios.get(`/api/v1/${contentType}/${category}`)
            setContent(res.data.content)
        }
        getContent()
    }, [contentType, category])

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
    

    return (
    <div className="bg-black text-white relative px-5 md:px-20"
    onMouseEnter={() => setShowArrows(true)}
    onMouseLeave={() => setShowArrows(false)}>
        <h2 className="mb-4 text-2xl font-bold">
            {formattedCategoryName} {formattedContentType}
        </h2>

        <div className="slider flex space-x-4 overflow-x-auto 
        [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" ref={sliderRef}>
            {content.map((item) => (
                <Link to={`/watch/${item.id}`} className="min-w-[250px] relative group" key={item.id}>
                    <div className="rounded-lg overflow-hidden">
                        <img src={SMALL_IMG_BASE_URL+item.backdrop_path} alt="Movie image" 
                         className="transition-transform duration-300 ease-in-out group-hover:scale-125"/>
                    </div>
                    <p className="mt-2 text-center">
                       {item.title || item.name}
                    </p>
                </Link>
            ))}
        </div>

        {showArrows && (
            <>
            <button className="absolute top-1/2 -translate-y-1/2 left-5 md:left-20 flex items-center
            justify-center size-12 rounded-full bg-black/50 hover:bg-black/75 hover:cursor-pointer text-white z-10"
            onClick={scrollLeft}>
                <ChevronLeft size={24}/>

            </button>
            <button className="absolute top-1/2 -translate-y-1/2 right-5 md:right-20 flex items-center
            justify-center size-12 rounded-full bg-black/50 hover:bg-black/75 hover:cursor-pointer text-white z-10"
            onClick={scrollRight}>
                <ChevronRight size={24}/>

            </button>
            </>
        )}
    </div>
  )
}

export default MovieSlider