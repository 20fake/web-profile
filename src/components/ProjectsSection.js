import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTypewriter } from "react-simple-typewriter";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import ProjectImage from "./ProjectImage";
// import CardsComponent from "./MobileCard";

const ProjectsSection = () => {
    const [data, setData] = useState([]);
    const [error, setError] = useState("");
    const [isTablet, setIsTablet] = useState(window.innerWidth < 768);
    const [slidesToShow, setSlidesToShow] = useState(isTablet ? 1 : 3);

    useEffect(() => {
        const controller = new AbortController();

        fetch("/db/detaildata.json", { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Project data request failed");
                }
                return response.json();
            })
            .then((projects) => {
                if (!Array.isArray(projects)) {
                    throw new Error("Project data is not a list");
                }
                setData(projects);
            })
            .catch((error) => {
                if (error.name !== "AbortError") {
                    setError("Projects could not be loaded. Please try again later.");
                }
            });

        const handleResize = () => {
            const tablet = window.innerWidth < 768;
            setIsTablet(tablet);
            setSlidesToShow(tablet ? 1 : 3);
        };

        window.addEventListener("resize", handleResize);
        return () => {
            controller.abort();
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const [text] = useTypewriter({
        words: ["My Works"],
        loop: 3,
        typeSpeed: 80,
        deleteSpeed: 80,
    });

    const settings = {
        dots: data.length > 1,
        infinite: data.length > slidesToShow,
        autoplay: data.length > slidesToShow,
        speed: 500,
        slidesToShow: slidesToShow,
        slidesToScroll: 1,
    };

    return (
        <>
            <section className="flex h-max flex-col justify-center bg-gray-50 dark:bg-gray-900 lg:h-screen" id="projects">
                <div className="flex flex-col items-center justify-center mt-10">
                    <div className="mb-5 md:mb-0">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white md:mt-0 md:mb-5">
                            {text}
                        </h1>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 md:text-lg lg:text-xl">This is my past work, including my bootcamp, task, etc.</p>
                </div>
                <div className="flex items-center justify-center mt-10 mb-10">
                    <div className="w-72 md:w-10/12 md:max-w-4xl">
                        {error ? (
                            <p role="alert" className="text-center text-red-300">{error}</p>
                        ) : (
                            <Slider {...settings}>
                                {data.map((item) => {
                                    const images = Array.isArray(item.images)
                                        ? item.images.filter((image) => typeof image === "string" && image)
                                        : [];

                                    return (
                                        <div key={item.id}>
                                            <article className="h-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow dark:border-gray-700 dark:bg-gray-800">
                                                <ProjectImage
                                                    src={images[0]}
                                                    alt={`${item.title} project preview`}
                                                    className="h-40 w-full object-cover"
                                                />
                                                <div className="p-4">
                                                    <h2 className="mb-2 h-14 overflow-hidden font-semibold text-gray-900 dark:text-white">
                                                        {item.title}
                                                    </h2>
                                                    <p className="mb-4 h-20 overflow-hidden text-sm text-gray-600 dark:text-gray-400">
                                                        {item.description}
                                                    </p>
                                                    <Link
                                                        to={`/projects/${item.id}`}
                                                        className="inline-flex items-center rounded-lg bg-blue-700 px-3 py-2 text-sm text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300"
                                                    >
                                                        Read More
                                                    </Link>
                                                </div>
                                            </article>
                                        </div>
                                    );
                                })}
                            </Slider>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
};

export default ProjectsSection;
