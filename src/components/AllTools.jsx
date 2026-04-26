import { useState } from "react";
import Carts from "./Carts";
import ToolsCard from "./ToolsCard";


const AllTools = ({carts, setCarts}) => {

    const [activeTab, setActiveTab] = useState('tools')

    return (
        <div className="mt-36">
            {/* Static Content */}
            <div className="text-center space-y-4">
                <p className="text-orange-500">OUR TOOLKIT</p>
                <h1 className="text-5xl font-bold">Tools Built for Every Stage</h1>
                <p>From outlining to publishing — every tool you need, priced fairly. No bloated subscriptions.</p>
                <div className="space-x-4">
                    <button onClick={()=> setActiveTab('tools')} className="btn">All Tools</button>
                    <button onClick={()=> setActiveTab('carts')} className="btn">Cart</button>
                </div>
            </div>

            {/* dynamic Content */}
            <div>
               {/* <ToolsCard  setCarts={setCarts} carts={carts}/>
               <Carts carts={carts} /> */}

               {
                activeTab == 'tools' ?(<ToolsCard  setCarts={setCarts} carts={carts}/>) : ( <Carts setCarts = {setCarts} carts={carts} />)
               }
            </div>
        </div>
    );
};

export default AllTools;