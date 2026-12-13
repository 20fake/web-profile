import React, { useEffect, useState } from "react";

const ProjectImage = ({ src, alt, className }) => {
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setHasError(false);
    }, [src]);

    if (!src || hasError) {
        return (
            <div
                role="img"
                aria-label={alt}
                className={`${className} flex items-center justify-center bg-gray-700 text-sm text-gray-300`}
            >
                Project image unavailable
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            onError={() => setHasError(true)}
        />
    );
};

export default ProjectImage;
