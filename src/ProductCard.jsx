export default function ProductCard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white rounded-xl shadow-lg p-6 w-80">

        <img
          src="https://tools.toywiz.com/_images/_webp/_products/me/191726427247.webp"
          alt="Product"
          className="rounded-lg mb-4 w-full"
        />

        <h1 className="text-2xl font-bold mb-2">
          Zoey - Fortnite
        </h1>

        <p className="text-green-600 text-lg mb-4">
          $16.99
        </p>

        <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
          Buy Now
        </button>

      </div>

    </div>
  );
}