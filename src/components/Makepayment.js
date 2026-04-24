import "bootstrap/dist/css/bootstrap.min.css"; // used for styling UI
import { useState } from "react"; // used for state mabnagement
import { useLocation } from "react-router-dom";
import axios from "axios"; // used for API access



const Makepayment = ( ) => {
    // extract the data received from a product using useLocation 
    const {product} = useLocation().state || {};

    // hook to hold phone number 
    const [phone, setPhone] = useState("")
    const [message, setMessage] = useState("");

    // function to help submit transaction details 
    const submit = async (e) => {
        e.preventDefault();

        // update the message to load ... 
        setMessage("Please wait as we process")

        // store the updated hooks in a variable
        const data = new FormData ();
        data.append("phone", phone)
        data.append("amount", product.product_cost);

        // post the data to the API for the transaction to occur 
        const response = await axios.post("https://otieno.alwaysdata.net/api/mpesa_payment", data)


        // set message to the transaction status
        setMessage("Please complete payment on your phone")
    }
    return(

        <div className="container ">
            <h1  >LIPA NA MPESA</h1>
            <p>Product Name: {product.product_name}</p>
            <p>Product cost{product.product_cost}</p>


            {/* form  */}
            <form onSubmit={submit}>
                {message} <br />

                {/* input fields  */}
                <input 
                type="text"
                placeholder="Enter the phone number"
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                /> <br /> <br />

                {/* button */}
                <button
                className="btn btn-dark"
                 >
                    Make payment
                 </button>
            </form>

        </div>
    );
};

export default Makepayment;