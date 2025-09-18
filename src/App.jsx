import { useEffect, useRef, useState } from "react";

const BATCH_SIZE = 20;

const generateRandomImageUrls = (count) => {
  return Array.from({ length: count }, () => {
    const randomId = Math.floor(Math.random() * 300);
    return `https://picsum.photos/id/${randomId}/300/200`;
  });
};

function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const loaderRef = useRef(null);

  const loadMoreImages = () => {
    setIsLoading(true);

    setTimeout(() => {
      const newImages = generateRandomImageUrls(BATCH_SIZE);
      setImages((prev) => [...prev, ...newImages]);
      setIsLoading(false);
    }, 1000);
  };

  useEffect(() => {
    loadMoreImages(); // Initial load
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoading) {
          loadMoreImages();
        }
      },
      {
        rootMargin: "100px",
      }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) {
      observer.observe(currentLoader);
    }

    return () => {
      if (currentLoader) observer.unobserve(currentLoader);
    };
  }, [isLoading]);

  return (
    // Scroll qila olish uchun body o‘rniga shu container scroll bo‘lsin
    <div className="min-h-screen min-w-full max-w-full bg-gray-100 py-10 px-4 overflow-y-auto" style={{ height: "100vh" }}>
      <h1 className="text-3xl font-bold text-center mb-8 sticky top-0 bg-gray-100 z-10 py-4">
        Infinite Scroll Imgs
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.length === 0 && !isLoading &&
          Array.from({ length: BATCH_SIZE }).map((_, i) => (
            <div
              key={i}
              className="w-full h-48 bg-gray-300 rounded animate-pulse"
            ></div>
          ))}

        {images.map((url, idx) => (
          <img
            key={idx}
            src={url}
            alt={`Rasm ${idx}`}
            className="w-full h-48 object-cover rounded shadow-md transition-transform duration-200 hover:scale-105"
            loading="lazy"
            onError={(e) => {
              e.target.src =
                "https://dummyimage.com/300x200/cccccc/000000&text=No+Image";
            }}
          />
        ))}

        {isLoading &&
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={"loading-skel-" + i}
              className="w-full h-48 bg-gray-300 rounded animate-pulse"
            ></div>
          ))}
      </div>

      <div ref={loaderRef} className="h-20 flex justify-center items-center mt-6">
        {isLoading ? (
          <p className="text-gray-500 animate-pulse">Rasmlar yuklanmoqda...</p>
        ) : (
          <p className="text-gray-400">Pastga scroll qiling...</p>
        )}
      </div>
    </div>
  );
}

export default App;
