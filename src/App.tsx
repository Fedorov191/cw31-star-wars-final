import './App.css'
import Header from "./components/Header.tsx";
import Footer from "./components/Footer.tsx";
import Main from "./components/Main.tsx";
import {useState} from "react";
import {SWContext} from "./utils/SWContext.ts";
import type {HeroInfo} from "./utils/sw-types";



const App = () => {

    const [mainHero, setMainHero] = useState("luke");
    const [selectedFriend, setSelectedFriend] = useState<HeroInfo | null>(null);
    return (
        <SWContext.Provider value={{mainHero, setMainHero, selectedFriend, setSelectedFriend}}>
            <Header/>
            <Main/>
            <Footer/>
        </SWContext.Provider>
    );
};

export default App;

