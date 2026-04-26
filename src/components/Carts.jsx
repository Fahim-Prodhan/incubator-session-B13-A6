

const Carts = ({ setCarts, carts }) => {

    const total = carts.reduce((sum,cart)=> sum + cart.price, 0)


    const removeCartItem= (id)=>{
        console.log(id);
        const filteredCart = carts.filter(cart=> cart.id != id)
        console.log(filteredCart);
        setCarts(filteredCart)
    }

    console.log("cart:", carts);

    if (carts.length == 0) {
        return <div className="text-2xl text-center">No Carts</div>
    }

    return (
        <div className="space-y-4 w-1/2 mx-auto">
            <p className="text-center text-2xl ">You cart Items</p>
            {
                carts.map(cart => (
                    <div key={cart.id} className="shadow-md p-4 flex justify-between">
                        <div className="flex flex-col">
                            <p>{cart.name}</p>
                            <p> {cart.price}</p>

                        </div>
                        <div>
                            <button onClick={()=> removeCartItem(cart.id)} className="btn">Remove</button>
                        </div>
                    </div>
                ))
            }
            <hr />
            {/* Cart Summary */}
            <div className="flex justify-between">
                <h1 className="text-2xl">Your Total</h1>
                <h1 className="text-2xl">${total}</h1>
            </div>
        </div>
    );
};

export default Carts;