import { useState } from "react";

function App() {
  const [tab, setTab] = useState("about");
 const [photos, setPhotos] = useState([
  "/images/image1.jpg",
  "/images/image2.jpg",
  "/images/image3.jpg",
  "/images/image4.jpg",
]);


  const handleAddPhoto = () => {
    const newPhoto = `https://picsum.photos/200/150?${photos.length + 1}`;
    setPhotos([...photos, newPhoto]);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl w-full">
        
        {/* ===== Left Section (Profile Tabs) ===== */}
        <div className="bg-gray-800 text-white rounded-2xl shadow-lg p-6">
          <div className="flex gap-3 mb-6">
            {["about", "experience", "recommended"].map((name) => (
              <button
                key={name}
                onClick={() => setTab(name)}
                className={`px-4 py-2 rounded-lg capitalize ${
                  tab === name ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-300"
                }`}
              >
                {name}
              </button>
            ))}
          </div>

          {tab === "about" && (
            <p className="text-gray-300">
              Hi, I'm Harikrishna, I'm from Hyderabad.I've completed my Bsc in computers. I love building UI designs with React and Tailwind!.As a fresher i'll try my level best.
            </p>
          )}
          {tab === "experience" && (
            <p className="text-gray-300">
              I have developed multiple projects using HTML, CSS, JavaScript, and React. My work includes building responsive web pages, interactive user interfaces, and single-page applications. Through these projects, I gained hands-on experience in front-end development, component-based architecture, and using modern tools like Tailwind CSS, React Hooks, and APIs.
            </p>
          )}
          {tab === "recommended" && (
            <p className="text-gray-300">
              Recommended by top clients for delivering high-quality user interfaces, strong visual design, and engaging user experiences. Recognized for understanding client requirements, translating them into intuitive UI designs, and ensuring smooth user interaction across all devices.
            </p>
          )}
        </div>

        {/* ===== Right Section (Gallery) ===== */}
        <div className="bg-gray-800 text-white rounded-2xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Gallery</h2>
            <button
              onClick={handleAddPhoto}
              className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              + Add Image
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {photos.map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt="Gallery item"
                className="rounded-lg w-full h-40 object-cover hover:scale-105 transition-transform"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
