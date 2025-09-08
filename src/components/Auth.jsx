import React, { useState } from "react";
import DialogComponent from "./DialogComponent";

const Auth = ({ showModal, setShowModal, isSignUp, setIsSignUp, handleClose }) => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
    });

    const handleFormDataChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleSubmit = (e) => {
      e.preventDefault()
    };

    return (
        <div>
            {showModal && (
                <DialogComponent
                    showModal={showModal}
                    setShowModal={setShowModal}
                    isSignUp={isSignUp}
                    setIsSignUp={setIsSignUp}
                    handleClose={handleClose}
                    formData={formData}
                    handleFormDataChange={handleFormDataChange}
                    handleSubmit={handleSubmit}
                    auth
                />
            )}
        </div>
    );
};

export default Auth;
