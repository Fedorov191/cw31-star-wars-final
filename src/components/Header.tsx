import Navigation from "./Navigation.tsx";
import {useMainHero} from "../utils/hooks.ts";



const Header=() => {
    const mainHeroInfo = useMainHero();
    return (
        <header>
            <Navigation/>
            <h1>{mainHeroInfo!.name}</h1>
        </header>
    );
};

export default Header;