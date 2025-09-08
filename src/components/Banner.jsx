import { useEffect, useState } from "react";

const images = [
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/b5e1c1f078a81563.jpg?q=60",
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/1338bd4fc60390d8.jpg?q=60",
    "https://rukminim2.flixcart.com/fk-p-flap/3240/540/image/8ddecd3ef85da64f.jpeg?q=60",
];

const Banner = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    const nextSlide = () => setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative w-full overflow-hidden">
            <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
                {images.map((img, idx) => (
                    <img key={idx} src={img} alt={`Slide ${idx}`} className="w-full flex-shrink-0 object-cover" />
                ))}
            </div>
            <button
                onClick={prevSlide}
                className="absolute top-1/2 left-0 -translate-y-1/2 bg-white bg-opacity-70 rounded-sm px-1 md:px-2 py-3 md:py-6 shadow-md hover:bg-opacity-90 transition text-sm"
                aria-label="Previous Slide"
            >
                &#9664;
            </button>
            <button
                onClick={nextSlide}
                className="absolute top-1/2 right-0 -translate-y-1/2 bg-white bg-opacity-70 rounded-sm px-1 md:px-2 py-3 md:py-6 shadow-md hover:bg-opacity-90 transition text-sm"
                aria-label="Next Slide"
            >
                &#9654;
            </button>
        </div>
    );
};

export default Banner;
