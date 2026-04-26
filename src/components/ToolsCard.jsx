import { use } from "react";
import toast from "react-hot-toast";

const toolsPromise = fetch('./tools.json').then(res => res.json());

const ToolsCard = ({carts,setCarts}) => {

    const tools = use(toolsPromise)
    

    const addToCart = (tool)=>{
        const isExist = carts.find(c=> c.id == tool.id);
        if(isExist){
            toast.error('item is already in cart')
            return
        }
        setCarts([...carts,tool])
        toast.success('Item added to cart')
    }

    const isInCart = (id) => carts.find(cart=> cart.id == id)
  

    return (
        <div className="grid grid-cols-3 justify-center gap-6">
            {
                tools.map(tool => (
                    <div
                    key={tool.id}
                    className="card w-96 bg-base-100 card-md shadow-sm">
                        <div className="card-body">
                            <button className={`btn ${tool.tag=='new'? "bg-green-400" : tool.tag == 'popular' ? "bg-amber-500" : tool.tag == "new arrival" ? "bg-red-500": "bg-purple-600" }`}>{tool.tag}</button>
                            <h2 className="card-title">{tool.name}</h2>
                            <p>{tool.desc}</p>
                            <div className="justify-end card-actions">
                                <button
                                disabled={isInCart(tool.id)}
                                 onClick={()=> addToCart(tool)} className="btn btn-primary">Buy Now</button>
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
    );
};

export default ToolsCard;