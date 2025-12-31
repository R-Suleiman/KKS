export default function Contact() {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-center mb-12">Get in Touch</h1>
          <div className="bg-white rounded-2xl shadow-xl p-8 grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Contact Info</h2>
              <p className="text-gray-700 mb-2"><strong>Email:</strong> support@kks.shop</p>
              <p className="text-gray-700 mb-2"><strong>Phone:</strong> +1 (123) 456-7890</p>
              <p className="text-gray-700 mb-2"><strong>Address:</strong> 123 Tee Street, Fashion City, USA</p>
              <p className="text-gray-700 mt-4">We're here to help with orders, designs, or questions!</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-4">Send a Message</h2>
              <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full p-4 border rounded-lg" />
                <input type="email" placeholder="Your Email" className="w-full p-4 border rounded-lg" />
                <textarea placeholder="Your Message" className="w-full p-4 border rounded-lg h-32" />
                <button type="button" className="w-full bg-indigo-600 text-white py-4 rounded-lg font-semibold hover:bg-indigo-700 transition">Send (Demo)</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }