function Footer(){
    return(
        <>
            <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-white text-xl font-bold mb-2">e-Shop</h3>
                        <p className="text-sm">
                                Your one-stop destination for quality products and great deals.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-2">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li className="hover:text-green-400 cursor-pointer">Home</li>
                            <li className="hover:text-green-400 cursor-pointer">About</li>
                            <li className="hover:text-green-400 cursor-pointer">Contact</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-2">Contact</h4>
                        <p className="text-sm">Hyderabad, India</p>
                        <p className="text-sm">support@eshop.com</p>
                    </div>
                </div>
            </footer>
        </>
    )
}
export default Footer