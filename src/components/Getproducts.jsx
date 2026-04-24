import "bootstrap/dist/css/bootstrap.min.css"; // used for UI styling
import axios from "axios"; //used for API access
import {useState, useEffect} from "react"; //used for state management
import {useNavigate} from "react-router-dom"; //used for navigation


const Getproducts = () => {
    // initialize the hooks
    const [products, setProducts] = useState([]) //by default it's an empty array
    const [loading, setLoading] = useState("") //used for updating the loading message
    const [error, setError] = useState("") //for error message

    // hook for navigation
    const navigation = useNavigate()

    // variable to specify where the images are located in the database
    const img_url = "https://otieno.alwaysdata.net/static/images/"


    // function to help in retrieval of  data
    const getproducts = async () => {

        setLoading("Please wait, we are retrieving the products .. ");

        try {
            const response = await axios.get("https://otieno.alwaysdata.net/api/get_product_details")

            setProducts(response.data)
            setLoading("")

        } catch(error) {
            setLoading(" ")
            setError("There was an error")
        }
    }

    // function to call the getproducts() function
    useEffect(() => {
        getproducts()
    }, []); // useEffect hook makes the getproducts function to run only once which only runs when the component has been fully loaded/ has finished loaded


    return (
        <div className="row bg-success ">            
           <h3 className="mt-5 "><b>Available Products</b></h3>

           {/* binding the success and the error messages */}

            {loading && <p className="text-dark">{loading}</p>}  
            {error && <p className="tAvailable Productsext-danger">{error}</p>}
            

            {products.map( (product) =>  (
                <div className="col-md-3 justify-content-center mb-3 bg-success" key={product.id}>
                {/* card to display the product on the page */}
                    <div className="card shadow card-margin border-success  bg-secondary  " >
                        <img
                            src={img_url + product.product_photo}
                            alt={product.product_name}
                            className="product_img mt-4 pop-up card-image"
                            height={250}
                            width={250}
                            
                            
                        />
                        <div className="card-body stars ">
                            <h5 className="mt-2  card-price">{product.product_name}</h5>
                            <p className="text-muted">{product.product_description}</p>
                            <p className="text-warning ">Ksh{product.product_cost}</p>

                            <br />

                            <span className="fa fa-star checked"></span>
                            <span className="fa fa-star checked"></span>
                            <span className="fa fa-star checked"></span>
                            <span className="fa fa-star "></span>
                            <span className="fa fa-star "></span>

                            <button 
                                className="btn btn-dark mt-2 w-100"
                                onClick={() => navigation("/makepayment", {state: {product}})}
                            >Purchase Now</button>
                            
                        </div>
                    </div>

                </div>
            ))}
        </div>
    );
};

export default Getproducts;