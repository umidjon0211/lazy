import { useEffect, useRef, useState } from 'react';

const LazyImage = ({ src, alt }) => {
  const [showImage, setShowImage] = useState(false);
  const imageRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setShowImage(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => {
      if (imageRef.current) {
        observer.unobserve(imageRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={imageRef}
      className="w-full h-64 bg-gray-200 rounded overflow-hidden relative animate-pulse"
    >
      {showImage ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover transition-opacity duration-500"
          onLoad={(e) => e.target.classList.remove('animate-pulse')}
        />
      ) : (
        <div className="w-full h-full bg-gray-300" />
      )}
    </div>
  );
};

export default LazyImage;
