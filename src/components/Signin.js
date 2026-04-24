import "bootstrap/dist/css/bootstrap.min.css"; // used for styling UI
import { Link, useNavigate } from "react-router-dom"; // used for routing or Navigation
import axios from "axios"; // used for accessing API
import { useState } from "react"; // used to manage state



const Signin = () => {
    // define the hook 
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const [loading, setLoading] = useState("");
    const [error, setError] =useState ("");
    
    // hook for navigation 
    const navigate = useNavigate();    


    // function to help submit the data 
    const submit = async (e) => {
        e.preventDefault() // prevent default form submission 


        setLoading("pleas wait as we log you in...")

        try{

            const data = new FormData();
            data.append("email", email);
            data.append("password", password);

            // post data to the Api 
            const response = await axios.post("https://otieno.alwaysdata.net/api/signin", data);

            setLoading("");

            // Check if the response has the user
            if (response.data.user) {
                // take us to the home page
                navigate("/")
            } else {
                // user not found
                setError("Login Failed")
            }
 
        } catch(error) {
            setLoading("")
            setError("There was a server error");
        }
    };



    return(
        <div className="row justify-content-center mt-5 " >
           <div className="col-md-6 card shadow p-4 border-success  ">

            <h2 className="text-primary ">Sign In</h2>

            {/* form  */}
            <form onSubmit={submit}>

                {/* bind  */}
                {loading}
                {error}


                <input 
                type="email" 
                className="form-control pop-up"
                placeholder="Enter your username" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required/>

                <br />

                <input  
                type="password"
                className="form-control pop-up"
                placeholder="Enter your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required/>

                <br />
                
                <button  type="submit" className="btn btn-primary w-100">Log In</button>


            

            </form>

            Don't have an account? <Link to="/signup" > Sign up</Link>

           </div>
        </div>
    );

}; 

export default Signin;