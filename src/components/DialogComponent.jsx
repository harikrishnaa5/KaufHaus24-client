const DialogComponent = ({ showModal, formData, handleFormDataChange, isSignUp, setIsSignUp, handleClose, handleSubmit, auth }) => {
    return (
        <div
            onClick={handleClose}
            className={`fixed inset-0 flex justify-center items-center bg-[#4d4d4da7] p-6 transition-opacity duration-200 ease-in-out opacity-100 ${
                showModal ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="w-full md:w-[640px] h-[480px] bg-white flex overflow-hidden"
            >
                {auth && (
                    <>
                        <div className="hidden md:flex flex-col h-full w-2/5 bg-gray-700 px-8 py-10 items-start gap-4 text-white">
                            <h2 className="font-semibold text-3xl">{isSignUp ? "Looks like you're new here!" : "Login"}</h2>
                            <p className="text-lg font-medium text-gray-200">
                                {isSignUp
                                    ? "Sign up with your email to get started"
                                    : "Get access to orders, wishlist and more"}
                            </p>
                        </div>
                        <div className="flex flex-col px-8 py-12 gap-8 flex-grow justify-between">
                            <div className="flex flex-col gap-4">
                                <div className="flex flex-col gap-1">
                                    {isSignUp && (
                                        <>
                                            <label htmlFor="fullName" className="text-sm font-semibold text-gray-400">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleFormDataChange}
                                                autoComplete="off"
                                                className="border-b-2 border-gray-300 w-full focus:border-orange-400 focus:border-b-2 focus:outline-none py-1 text-sm"
                                            />
                                        </>
                                    )}
                                    <label htmlFor="email" className="text-sm font-semibold text-gray-400 mt-2">
                                        Email
                                    </label>
                                    <input
                                        type="text"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleFormDataChange}
                                        autoComplete="off"
                                        className="border-b-2 border-gray-300 w-full focus:border-orange-400 focus:border-b-2 focus:outline-none py-1 text-sm"
                                    />
                                    <label htmlFor="password" className="text-sm font-semibold text-gray-400 mt-2">
                                        Password
                                    </label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleFormDataChange}
                                        autoComplete="off"
                                        className="border-b-2 border-gray-300 w-full focus:border-orange-400 focus:border-b-2 focus:outline-none py-1 text-sm"
                                    />
                                </div>
                                <button onClick={handleSubmit} className="bg-orange-500 font-medium text-white py-3">
                                    {isSignUp ? "Continue" : "Request OTP"}
                                </button>
                                {isSignUp && (
                                    <button
                                        className="font-medium text-orange-500 py-3 shadow-md"
                                        onClick={() => setIsSignUp(false)}
                                    >
                                        Existing User? Log in
                                    </button>
                                )}
                            </div>
                            {!isSignUp && (
                                <p
                                    className="text-sm self-center text-orange-500 font-medium cursor-pointer"
                                    onClick={() => setIsSignUp(true)}
                                >
                                    New to Flipkart? Create an account
                                </p>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default DialogComponent;
