function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">About Us</h2>
      <p className="text-gray-600 mb-6">
        Welcome to e-Shop, your number one source for all things electronics, fashion, and more. 
        We are dedicated to providing you the very best products, with an emphasis on quality, 
        customer service, and fast delivery.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-green-50 p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
          <p className="text-gray-600">
            To provide a seamless online shopping experience with a wide range of products 
            and exceptional customer service.
          </p>
        </div>
        <div className="bg-green-50 p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
          <p className="text-gray-600">
            To be the most trusted online shopping destination, empowering people to find 
            exactly what they need at the best prices.
          </p>
        </div>
      </div>
      <div className="mt-8">
        <p className="text-gray-700 mb-4">
          Join thousands of happy customers and experience shopping like never before!
        </p>
        <button className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition duration-300">
          Explore Products
        </button>
      </div>
    </div>
  );
}

export default About;
