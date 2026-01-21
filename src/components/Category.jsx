import menImg from "../assets/men.jpg";
import womenImg from "../assets/women.jpg";
import kidImg from "../assets/kids.jpg";

function Category() {
  const categories = [
    { id: 1, title: "Men", image: menImg },
    { id: 2, title: "Women", image: womenImg },
    { id: 3, title: "Kids", image: kidImg },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        Shop by Category
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map((category) => (
          <div
            key={category.id}
            className="relative rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 cursor-pointer"
          >
            <img
              src={category.image}
              alt={category.title}
              className="w-full h-64 object-cover object-top"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center transition duration-300 hover:bg-black/50">
              <h3 className="text-white text-2xl font-bold hover:text-green-400">
                {category.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Category;
