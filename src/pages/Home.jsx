import mockData from "../assets/mockData";
import heroImage from "../assets/4021509.jpg";
import InfoSection from "../components/InfoSection";
import Category from "../components/Category";
import Shop from "./Shop";

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8"> 
      <h2 className="text-xl font-bold mb-6">SHOP BY CATEGORY</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="border rounded-md p-4 shadow-sm">
          <ul className="space-y-3">
            {mockData.map((category) => (
              <li
                key={category}
                className="flex items-center cursor-pointer text-gray-700 hover:text-green-600 font-medium"
              >
                {/* Circle */}
                 <span className="w-3 h-3 rounded-full border-2 border-black mr-3"></span>
                {category}
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2 relative rounded-lg overflow-hidden">
          <img
            src={heroImage}
            alt="Shopping Mall"
            className="w-full h-80 object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start px-8">
            <h3 className="text-white text-3xl font-bold mb-2">
              Big Shopping Deals
            </h3>
            <p className="text-white text-sm mb-4">
              Discover the best products across all categories
            </p>
            <button className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700">
              Shop Now
            </button>
          </div>
        </div>
      </div>
      <InfoSection/>
      <Category/>
      <Shop/>
    </div>

  );
}

export default Home;
