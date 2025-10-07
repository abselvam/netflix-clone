import { User } from "../models/user.model.js"
import { fetchFromTMDB } from "../services/tmdb.service.js"

export async function searchPerson(req, res){
    const {query} = req.params
    try {
        const response = await fetchFromTMDB(`https://api.themoviedb.org/3/search/person?query=${query}&include_adult=false&language=en-US&page=1`)

        if(response.results.length === 0){
            res.status(404).send(null)
        }

        await User.findByIdAndUpdate(req.user._id, {
            $push:{
                searchHistory:{
                    id: response.results[0].id,
                    image: response.results[0].profile_path,
                    title: response.results[0].name,
                    searchType: "person",
                    createedAt: new Date()
                }
            }
        })

        res.status(200).json({success: true, content: response.results})

    } catch (error) {
        console.log("Error in searchPerson controller", error.message)
        res.status(500).json({success: false, message: "Error in searchPerson controller"})
    }
}

export async function searchMovie(req, res){
   const {query} = req.params
   try {
        const response = await fetchFromTMDB(`https://api.themoviedb.org/3/search/movie?query=${query}&include_adult=false&language=en-US&page=1`)

        if(response.results.length === 0){
            res.status(404).send(null)
        }

        await User.findByIdAndUpdate(req.user._id, {
            $push:{
                searchHistory:{
                    id: response.results[0].id,
                    image: response.results[0].poster_path,
                    title: response.results[0].title,
                    searchType: "movie",
                    createedAt: new Date()
                }
            }
        })

        res.status(200).json({success: true, content: response.results})

   } catch (error) {
        console.log("Error in searchMovie controller", error.message)
        res.status(500).json({success: false, message: "Error in searchMovie controller"})
   }
}

export async function searchTv(req, res){
    const {query} = req.params
   try {
        const response = await fetchFromTMDB(`https://api.themoviedb.org/3/search/tv?query=${query}&include_adult=false&language=en-US&page=1`)

        if(response.results.length === 0){
            res.status(404).send(null)
        }

        await User.findByIdAndUpdate(req.user._id, {
            $push:{
                searchHistory:{
                    id: response.results[0].id,
                    image: response.results[0].poster_path,
                    title: response.results[0].name,
                    searchType: "tv",
                    createedAt: new Date()
                }
            }
        })

        res.status(200).json({success: true, content: response.results})

   } catch (error) {
        console.log("Error in searchTv controller", error.message)
        res.status(500).json({success: false, message: "Error in searchTv controller"})
   }
}

export async function getSearchHistory(req, res){
    try {
        res.status(200).json({success: true, content: req.user.searchHistory})
    } catch (error) {
        console.log("Error in getSearchHistory controller", error.message)
        res.status(500).json({success: false, message: "Error in getSearchHistory controller"})
    }
}

export async function removeItemFromSearchHistory(req, res){
    let {id} = req.params
    id = parseInt(id)
    try {
        await User.findByIdAndUpdate(req.user.id, {
            $pull:{
                searchHistory: {id:id}
            }
        })

        res.status(200).json({success: true, message: "Item removed from search history"})

    } catch (error) {
        console.log("Error in removeItemFromSearchHistory controller", error.message)
        res.status(500).json({success: false, message: "Error in removeItemFromSearchHistory controller"})
    }
}