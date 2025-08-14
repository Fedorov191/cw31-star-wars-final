import {useContext} from "react";
import {SWContext} from "./SWContext.ts";
import {friends} from "../components/Gallery/GalleryFunc.tsx";

export const useMainHero = () => {
    const {mainHero} = useContext(SWContext);
    const mainHeroInfo =
        friends.find(item => item.id === mainHero)
    return mainHeroInfo;
}