import {createContext} from "react";
import type {HeroInfo} from "./sw-types";

export const SWContext = createContext({
    mainHero: "luke",
    setMainHero: (hero: string) => {
        console.log(hero)
    },
    selectedFriend: null as HeroInfo | null,
    setSelectedFriend: (friend: HeroInfo | null) => {
        console.log(friend)
    }
});