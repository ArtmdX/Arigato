import Image from "next/image";

export default function Hero() {
  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    productsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-ocean-50 via-ocean-100 to-ocean-200 px-4 py-16 pt-24">
      <div className="max-w-5xl mx-auto text-center space-y-8">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-48 h-48 md:w-64 md:h-64 relative">
            {/* Placeholder para logo - usuário adicionará public/logo.png */}
            <div className="w-full h-full rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <span className="text-4xl md:text-6xl font-bold text-ocean-blue">Arigatô</span>
            </div>
          </div>
        </div>

        {/* Título */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
          Arigatô - Frutos do Mar Premium
        </h1>

        {/* Subtítulo */}
        <p className="text-lg md:text-xl lg:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Qualidade excepcional do mar para sua mesa. Distribuição de frutos do mar frescos com tradição e sabor.
        </p>

        {/* CTA Button */}
        <div className="pt-4">
          <a
            href="#products"
            className="inline-block px-8 py-4 bg-coral-red text-white text-lg font-semibold rounded-full shadow-lg hover:bg-coral-red-dark hover:scale-105 transition-all duration-300"
          >
            Conheça Nossos Produtos
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="pt-8 animate-bounce">
          <svg
            className="w-6 h-6 mx-auto text-ocean-blue-dark"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
    </section>
  );
}
