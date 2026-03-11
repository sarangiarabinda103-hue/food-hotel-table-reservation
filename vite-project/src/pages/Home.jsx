import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

// High-quality food and restaurant images for table reservations with fallbacks
const restaurantImages = [
  {
    url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
    fallbackUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
    alt: "Elegant restaurant dining room with wooden tables and chairs",
    title: "Fine Dining Experience"
  },
  {
    url: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1000&q=80",
    fallbackUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    alt: "Beautifully plated gourmet meal with wine",
    title: "Gourmet Cuisine"
  },
  {
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
    fallbackUrl: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80",
    alt: "Cozy restaurant interior with ambient lighting",
    title: "Cozy Atmosphere"
  },
  {
    url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=80",
    fallbackUrl: "https://images.unsplash.com/photo-1551218377-a37d4c4776a7?auto=format&fit=crop&w=1000&q=80",
    alt: "Fresh seafood platter with various dishes",
    title: "Fresh Seafood"
  },
  {
    url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80",
    fallbackUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
    alt: "Modern restaurant with contemporary design",
    title: "Modern Elegance"
  },
  {
    url: "https://images.unsplash.com/photo-1551218377-a37d4c4776a7?auto=format&fit=crop&w=1000&q=80",
    fallbackUrl: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1000&q=80",
    alt: "Delicious pasta dish with fresh ingredients",
    title: "Authentic Italian"
  }
];

function Home() {
  const [checkDate, setCheckDate] = useState('');
  const [availability, setAvailability] = useState(null);
  const [availabilityMessage, setAvailabilityMessage] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState({});
  const [imageLoading, setImageLoading] = useState({});
  const [pricingTables] = useState(() => {
    const savedTables = JSON.parse(localStorage.getItem('pricingTables') || '[]');
    if (savedTables.length > 0) {
      return savedTables;
    }
    const defaultTables = [
      { id: 1, name: 'High', price: 100, description: 'Luxury seating with premium services', color: 'red' },
      { id: 2, name: 'Medium', price: 70, description: 'Comfortable seating with standard services', color: 'yellow' },
      { id: 3, name: 'Low', price: 50, description: 'Basic seating with essential services', color: 'green' }
    ];
    localStorage.setItem('pricingTables', JSON.stringify(defaultTables));
    return defaultTables;
  });

  const [tables] = useState(() => {
    const savedTables = JSON.parse(localStorage.getItem('tables') || '[]');
    if (savedTables.length > 0) {
      return savedTables;
    }
    const defaultTables = [
      { id: 1, number: 1, capacity: 2, isAvailable: true, pricingTier: 'Low' },
      { id: 2, number: 2, capacity: 4, isAvailable: true, pricingTier: 'Medium' },
      { id: 3, number: 3, capacity: 6, isAvailable: true, pricingTier: 'High' },
      { id: 4, number: 4, capacity: 2, isAvailable: true, pricingTier: 'Low' },
      { id: 5, number: 5, capacity: 4, isAvailable: true, pricingTier: 'Medium' },
      { id: 6, number: 6, capacity: 8, isAvailable: true, pricingTier: 'High' },
      { id: 7, number: 7, capacity: 2, isAvailable: true, pricingTier: 'Low' },
      { id: 8, number: 8, capacity: 4, isAvailable: true, pricingTier: 'Medium' }
    ];
    localStorage.setItem('tables', JSON.stringify(defaultTables));
    return defaultTables;
  });

  // Auto-play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === restaurantImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(timer);
  }, []);

  const checkAvailability = () => {
    if (!checkDate) {
      alert('Please select a date first!');
      return;
    }

    // Check actual table availability
    const availableTables = tables.filter(table => table.isAvailable);
    const totalTables = tables.length;
    const availableCount = availableTables.length;

    if (availableCount === 0) {
      setAvailabilityMessage('❌ No tables available. Try another date.');
    } else if (availableCount === totalTables) {
      setAvailabilityMessage(`✅ All ${totalTables} tables available for this date!`);
    } else {
      setAvailabilityMessage(`✅ ${availableCount} out of ${totalTables} tables available for this date.`);
    }

    setAvailability(availableCount > 0);
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === restaurantImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? restaurantImages.length - 1 : prevIndex - 1
    );
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  const handleImageError = (index) => {
    setImageErrors(prev => ({
      ...prev,
      [index]: true
    }));
    setImageLoading(prev => ({
      ...prev,
      [index]: false
    }));
  };

  const handleImageLoad = (index) => {
    setImageLoading(prev => ({
      ...prev,
      [index]: false
    }));
  };

  const handleImageLoadStart = (index) => {
    setImageLoading(prev => ({
      ...prev,
      [index]: true
    }));
  };

  const getColorClasses = (color) => {
    const colors = {
      red: 'bg-red-500',
      yellow: 'bg-yellow-500',
      green: 'bg-green-500',
      blue: 'bg-blue-500',
      purple: 'bg-purple-500',
      pink: 'bg-pink-500'
    };
    return colors[color] || colors.red;
  };

  // Auto-play slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === restaurantImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6">

      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          Welcome to FoodHotel
        </h1>
        <p className="text-gray-700 text-lg mb-6">
          Reserve your table online easily and enjoy the best meals in town
        </p>
        <Link
          to="/reservation"
          className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition mr-4"
        >
          Reserve Now
        </Link>
      </section>

      {/* Quick Availability Check */}
      <section className="bg-white rounded-lg shadow-md p-6 mb-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Quick Table Availability Check</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <input
            type="date"
            value={checkDate}
            onChange={(e) => setCheckDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={checkAvailability}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Check Availability
          </button>
        </div>
        {availabilityMessage && (
          <div className={`mt-4 p-3 rounded-md ${availability ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {availabilityMessage}
            {availability && (
              <div className="mt-2 text-sm">
                <strong>Available tables:</strong> {tables.filter(table => table.isAvailable).map(table => `Table ${table.number} (${table.capacity} seats)`).join(', ')}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Restaurant Image Slider */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">Experience Our Restaurant</h2>
        <div className="relative overflow-hidden rounded-xl shadow-2xl">
          {/* Main Image */}
          <div className="relative h-96 md:h-[500px]">
            {imageErrors[currentImageIndex] ? (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-lg font-medium">Image not available</p>
                  <p className="text-sm">Please try refreshing the page</p>
                </div>
              </div>
            ) : (
              <>
                {imageLoading[currentImageIndex] && (
                  <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                  </div>
                )}
                <img
                  src={restaurantImages[currentImageIndex].url}
                  alt={restaurantImages[currentImageIndex].alt}
                  className="w-full h-full object-cover transition-opacity duration-500"
                  onError={() => handleImageError(currentImageIndex)}
                  onLoad={() => handleImageLoad(currentImageIndex)}
                  onLoadStart={() => handleImageLoadStart(currentImageIndex)}
                  loading="lazy"
                />
              </>
            )}

            {/* Overlay with title */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
              <h3 className="text-white text-2xl font-bold">
                {restaurantImages[currentImageIndex].title}
              </h3>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-200 hover:scale-110"
            aria-label="Previous image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-all duration-200 hover:scale-110"
            aria-label="Next image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {restaurantImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToImage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentImageIndex
                    ? 'bg-white scale-125'
                    : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail Strip (Optional - shows on larger screens) */}
        <div className="hidden md:flex justify-center mt-6 space-x-2 overflow-x-auto">
          {restaurantImages.map((image, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                index === currentImageIndex
                  ? 'border-blue-500 scale-105'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              {imageErrors[index] ? (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              ) : (
                <>
                  {imageLoading[index] && (
                    <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                    </div>
                  )}
                  <img
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                    onError={() => handleImageError(index)}
                    onLoad={() => handleImageLoad(index)}
                    onLoadStart={() => handleImageLoadStart(index)}
                    loading="lazy"
                  />
                </>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-center">Table Pricing</h2>
        <div className="grid md:grid-cols-3 gap-6 text-white">
          {pricingTables.map((table) => (
            <div key={table.id} className={`p-6 rounded-lg ${getColorClasses(table.color)} shadow-lg text-center`}>
              <h3 className="text-xl font-bold mb-2">{table.name}</h3>
              <p className="text-lg">${table.price}</p>
              <p className="mt-2 text-sm">{table.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call-to-action Section */}
      <section className="bg-gray-100 rounded-lg p-8 text-center shadow-lg">
        <h2 className="text-3xl font-bold mb-4">Ready to Book Your Table?</h2>
        <p className="text-gray-700 mb-6">
          Check availability and reserve your table in just a few clicks.
        </p>
        <Link
          to="/reservation"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-500 transition"
        >
          Go to Reservation
        </Link>
      </section>

    </div>
  );
}

// ✅ Export the Home component for use in App.jsx
export default Home;