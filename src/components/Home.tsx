import Hero from "./Hero.tsx";
import FarGalaxyFunc from "./FarGalaxy/FarGalaxyFunc.tsx";
import GalleryFunc from "./Gallery/GalleryFunc.tsx";
import {useParams} from "react-router-dom";
import {useContext, useEffect} from "react";
import {SWContext} from "../utils/SWContext.ts";



const Home = () => {
    const {setMainHero} = useContext(SWContext)
    const {heroId} = useParams();
    useEffect(() => {
        setMainHero(heroId??"luke")
    }, [heroId, setMainHero]);



  //  console.log(params)
    return (
        <main>
            <Hero/>
            <GalleryFunc/>
            <FarGalaxyFunc/>
        </main>
    );
};

export default Home;