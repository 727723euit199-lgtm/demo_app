import React, { useState } from 'react';

const ModelFrm = () => {
    const nameRegex = /^[A-Za-z]+$/;
    const emailRegex = /^\S+@\S+\.\S+$/;
    const phoneRegex = /^\d{10}$/; 

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [nameError, setNameError] = useState(false);
    const [emailError, setEmailError] = useState(false);
    const [phoneError, setPhoneError] = useState(false);

    const handleNameChange = (e) => {
        setName(e.target.value);
        if (e.target.value.length < 3 || !nameRegex.test(e.target.value)) {
            setNameError(true);
        } else {
            setNameError(false);
        }
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        if (!emailRegex.test(e.target.value)) {
            setEmailError(true);
        } else {
            setEmailError(false);
        }
    };

    const handlePhoneChange = (e) => {
        setPhone(e.target.value);
        if (!phoneRegex.test(e.target.value)) {
            setPhoneError(true);
        } else {
            setPhoneError(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nameError && !emailError && !phoneError) {
            alert("Successfully Completed");
            // Reset
            setName('');
            setEmail('');
            setPhone('');
        } else {
            alert("PLease Check whether filled all fields correctly.");
        }
    };

    return (
        <div>
            <h1>WELCOME!</h1>
            <h2>Please Fill out the Form</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input type="text" value={name} onChange={handleNameChange} />
                    {nameError && <p style={{ color: "red" }}>Name should not contain any other characters.</p>}
                </div>
                <div>
                    <label>Email:</label>
                    <input type="email" value={email} onChange={handleEmailChange} />
                    {emailError && <p style={{ color: "red" }}>Invalid input.</p>}
                </div>
                <div>
                    <label>Phone Number</label>
                    <input type="text" value={phone} onChange={handlePhoneChange}/>
                    {phoneError && <p style={{color:"red"}}>Phone Number should not be more than 10 digits.</p>}
                    </div>
                    <button type="submit">Submit</button>
                    </form>
                    </div>

    );
};

export default ModelFrm;