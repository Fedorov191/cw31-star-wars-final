import {Route, Routes} from "react-router-dom";
import Home from "./Home.tsx";
import {navItems} from "../utils/constants.ts";
import StarWars from "./StarWars/StarWars.tsx";
import ErrorPage from "./ErrorPage.tsx";
import AboutMeFunc from "./AboutMe/AboutMeFunc.tsx";
import ContactFunc from "./Contact/ContactFunc.tsx";


const Main = () => {

    return (
        <Routes>
            <Route path={'/'} element={<Home/>}/>
            <Route path={navItems[0].route} element={<Home/>}/>
            <Route path={`${navItems[0].route}/:heroId`} element={<Home/>}/>
            <Route path={navItems[1].route} element={<AboutMeFunc/>}/>
            <Route path={navItems[2].route} element={<StarWars/>}/>
            <Route path={navItems[3].route} element={<ContactFunc/>}/>
            <Route path={'*'} element={<ErrorPage/>}/>
        </Routes>
    )
};

export default Main;