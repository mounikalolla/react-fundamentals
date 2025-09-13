import "./Productcard.css"
function Productcard(object)
{
    return(
        <>
        <p className="product">product : {object.product}</p>
        <p className="cost">cost : {object.cost}</p>
        {object.isavailable=== true ?<p className="avail"> IN stock</p> : <p className="not avail">out of stock</p>}
        </>
    )
}
export default Productcard