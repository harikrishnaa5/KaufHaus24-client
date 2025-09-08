import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Main from "./components/Main";

function App() {
    const [showModal, setShowModal] = useState(false);
    const [isSignUp, setIsSignUp] = useState(false);
    const handleClose = () => {
        setShowModal(false);
        setIsSignUp(false);
    };
    return (
        <div className="w-screen min-h-screen bg-[rgb(241 242 244)] overflow-x-hidden">
            <Header
                showModal={showModal}
                setShowModal={setShowModal}
                isSignUp={isSignUp}
                setIsSignUp={setIsSignUp}
                handleClose={handleClose}
            />
            <Navbar />
            <Main />
        </div>
    );
}

export default App;
