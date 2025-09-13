import "./Productcard.css"
function Productcard({product,cost,isAvailable})
{
    return(
        <div>
        <p className="product">product : {product}</p>
        <p className="cost">cost : {cost}</p>
        {isAvailable=== true ?<p className="avail"> IN stock</p> : <p className="not avail">out of stock</p>}
        </div>
    )
}
export default Productcard