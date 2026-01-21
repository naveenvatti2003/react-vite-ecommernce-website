import { 
  FaShippingFast, 
  FaHeadset, 
  FaMoneyBillWave, 
  FaLock, 
  FaTag 
} from "react-icons/fa";

function InfoSection() {
  const features = [
    {
      id: 1,
      icon: <FaShippingFast />,
      title: "Fast Delivery",
      description: "Get your products delivered quickly and safely to your doorstep."
    },
    {
      id: 2,
      icon: <FaHeadset />,
      title: "24/7 Support",
      description: "Our team is always ready to help you with any queries."
    },
    {
      id: 3,
      icon: <FaMoneyBillWave />,
      title: "Best Prices",
      description: "We offer competitive prices on all our products."
    },
    {
      id: 4,
      icon: <FaLock />,
      title: "Secure Shopping",
      description: "Your personal and payment information is completely safe with us."
    },
    {
      id: 5,
      icon: <FaTag />,
      title: "Amazing Deals",
      description: "Discover great deals and discounts every day."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Why Shop With Us?</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition duration-300"
          >
            {/* Circular Icon Badge */}
            <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4 rounded-full bg-green-50 text-green-600 text-2xl">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default InfoSection;
