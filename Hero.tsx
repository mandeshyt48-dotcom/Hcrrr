export default function Hero() {
  const scrollToProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative bg-gradient-to-br from-[#1a1a2e]/95 via-[#1a1a2e]/90 to-[#1a1a2e]/85 text-white text-center py-20 px-6"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Premium Clothing for Every Occasion
        </h2>
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Discover our exclusive collection of 100+ high-quality T-Shirts, Jeans, and Shirts.
          Inspired by the latest fashion trends with the comfort you deserve.
        </p>
        <button
          onClick={scrollToProducts}
          className="inline-block bg-[#ff6b6b] text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-[#ff5252] transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          Shop Now
        </button>
      </div>
    </section>
  );
}
