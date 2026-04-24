import "bootstrap/dist/css/bootstrap.css"; // used for styling the UI
import {Link} from "react-router-dom" // used for routing
import axios from "axios"; // used for api access
import { useState } from "react";  // used for state management


const Signup = () => {
    // hooks to help indicate state of our sign up process
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");


    //  initialize the hooks 
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("") ;
    const [passwrd, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    // function to help submit the form
    const submit = async (e) => {
        e.preventDefault() // prevents the default javascript action

        setLoading("Please wait as we try to upload data...");

        try{
            // add data in the hooks im a variable

            const data = new FormData();
            data.append("username", username);
            data.append("email", email);
            data.append("password", passwrd);
            data.append("phone", phone);

            // post the data to the API
            const response = await axios.post("https://otieno.alwaysdata.net/api/signup", data);

            // update the state to loading 
            setLoading("");

            // Set the success hook to show a message 
            // setSuccess("Data upload was successful") 
            setSuccess(response.data.message);

            // clear the form input fields after data submission
            setUsername("");
            setEmail("");
            setPassword("");
            setPhone("");
        } catch (error) {
            setLoading("");
            setError(error.message);
            
        }


    };


    return (
        <div className="row justify-content-center mt-4">
           <div className="col-md-6 card shadow p-4">
            <h2>Sign Up</h2>

            {/* form  */}
            <form onSubmit={submit}>
                {loading}
                {success}
                {error}


                <input 
                type="text" 
                className="form-control pop-up"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)} 
                required/>

                <br />

                <input type="email"
                className="form-control pop-up"
                placeholder="Enter  your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
                required />

                <br />

                <input type="password"
                className="form-control pop-up"
                placeholder="Enter your password"
                value={passwrd}
                onChange={(e) => setPassword(e.target.value)} 
                required />

                <br />

                <input type="text"
                className="form-control pop-up"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)} 
                required />

                <br />

                <button type="submit" className="btn btn-primary">Create Account</button>

            </form>

            Already have an account ? <Link to="/signin" >Sign In</Link>
           </div>
        </div>
    );
};

export default Signup;