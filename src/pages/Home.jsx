import { useState } from "react";
import AllTools from "../components/AllTools";
import Banner from "../components/Banner";
import Navbar from "../components/Navbar";


const Home = () => {

const [carts, setCarts] = useState([]);

    return (
        <div>
            <Navbar carts={carts}/>

            <div className="px-36">
                <Banner/>
                <AllTools  setCarts={setCarts} carts={carts}/>
            </div>


        </div>
    );
};

export default Home;