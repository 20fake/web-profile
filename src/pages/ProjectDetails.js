import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import ProjectImage from "../components/ProjectImage";

const ProjectDetails = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [status, setStatus] = useState("loading");
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        setActiveImageIndex(0);
        setStatus("loading");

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
                const selectedProject = projects.find((item) => String(item.id) === id);

                setProject(selectedProject || null);
                setStatus(selectedProject ? "ready" : "notFound");
            })
            .catch((error) => {
                if (error.name !== "AbortError") {
                    setStatus("error");
                }
            });

        return () => controller.abort();
    }, [id]);

    const backLink = (
        <HashLink
            to="/#projects"
            className="inline-flex items-center text-blue-400 hover:text-blue-300"
        >
            &larr; Back to projects
        </HashLink>
    );

    if (status !== "ready") {
        const message = {
            loading: "Loading project...",
            notFound: "Project not found.",
            error: "Project details could not be loaded. Please try again later.",
        }[status];

        return (
            <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gray-50 px-6 text-center text-gray-900 dark:bg-gray-900 dark:text-white">
                <p role={status === "error" ? "alert" : undefined}>{message}</p>
                {backLink}
            </main>
        );
    }

    const images = Array.isArray(project.images)
        ? project.images.filter((image) => typeof image === "string" && image)
        : [];
    const slides = images.length > 0 ? images : [null];

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-10 text-gray-900 dark:bg-gray-900 dark:text-white">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8">{backLink}</div>
                <h1 className="mb-8 text-3xl font-bold md:text-4xl">
                    {project.title}
                </h1>
                <section
                    aria-label="Project images"
                    aria-roledescription="carousel"
                    className="mb-8"
                >
                    <div className="relative overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-800">
                        <div
                            id="project-image-carousel"
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{ transform: `translateX(-${activeImageIndex * 100}%)` }}
                        >
                            {slides.map((image, index) => (
                                <div
                                    key={`${image || "placeholder"}-${index}`}
                                    className="w-full flex-shrink-0"
                                    aria-hidden={index !== activeImageIndex}
                                >
                                    <ProjectImage
                                        src={image}
                                        alt={`${project.title} screenshot ${index + 1}`}
                                        className="h-64 w-full object-contain md:h-[32rem]"
                                    />
                                </div>
                            ))}
                        </div>
                        {images.length > 1 && (
                            <>
                                <button
                                    type="button"
                                    aria-label="Previous image"
                                    aria-controls="project-image-carousel"
                                    onClick={() => setActiveImageIndex((currentIndex) => (
                                        (currentIndex - 1 + images.length) % images.length
                                    ))}
                                    className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl text-white transition hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-white"
                                >
                                    <span aria-hidden="true">&lsaquo;</span>
                                </button>
                                <button
                                    type="button"
                                    aria-label="Next image"
                                    aria-controls="project-image-carousel"
                                    onClick={() => setActiveImageIndex((currentIndex) => (
                                        (currentIndex + 1) % images.length
                                    ))}
                                    className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl text-white transition hover:bg-black/80 focus:outline-none focus:ring-2 focus:ring-white"
                                >
                                    <span aria-hidden="true">&rsaquo;</span>
                                </button>
                            </>
                        )}
                    </div>
                    {images.length > 1 && (
                        <div className="mt-4 flex justify-center gap-2">
                            {images.map((image, index) => (
                                <button
                                    key={`${image}-${index}`}
                                    type="button"
                                    aria-label={`Show image ${index + 1}`}
                                    aria-current={index === activeImageIndex ? "true" : undefined}
                                    onClick={() => setActiveImageIndex(index)}
                                    className={`h-2.5 w-2.5 rounded-full transition focus:outline-none focus:ring-2 focus:ring-white ${
                                        index === activeImageIndex ? "bg-blue-400" : "bg-gray-500 hover:bg-gray-300"
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </section>
                <section aria-labelledby="project-description">
                    <h2 id="project-description" className="mb-3 text-xl font-semibold">
                        Description
                    </h2>
                    <p className="whitespace-pre-line leading-relaxed text-gray-700 dark:text-gray-300">
                        {project.description}
                    </p>
                </section>
            </div>
        </main>
    );
};

export default ProjectDetails;
