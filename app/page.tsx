'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalImage, setModalImage] = useState({ src: '', alt: '' });

  useEffect(() => {
    // Importar AOS dinamicamente no cliente
    import('aos').then((AOS) => {
      AOS.init({
        duration: 1000,
        once: true,
      });
    });
  }, []);

  const openModal = (src: string, alt: string) => {
    setModalImage({ src, alt });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const produtos = [
    { img: '/banco.jpg', fullImg: '/banco_full.jpg', alt: 'banco de madeira', title: 'bancos', delay: 0 },
    { img: '/jardineira.jpg', fullImg: '/jardineira_full.jpg', alt: 'jardineira de madeira', title: 'jardineiras', delay: 100 },
    { img: '/mesa.jpg', fullImg: '/mesa_full.jpg', alt: 'mesa de madeira', title: 'mesas', delay: 200 },
    { img: '/estante.jpg', fullImg: '/estante_full.jpg', alt: 'estante de madeira', title: 'estantes', delay: 300 },
    { img: '/balcao.jpg', fullImg: '/balcao_full.jpg', alt: 'balcão de madeira', title: 'balcões', delay: 400 },
  ];

  return (
    <>
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="#top" className="flex-shrink-0">
              <Image src="/logo.jpeg" alt="ecopremium logo" width={40} height={40} className="h-10 w-auto rounded-md" />
            </Link>
            <div className="flex items-center">
              <div className="hidden md:flex space-x-6">
                <Link href="#pinus" className="text-gray-700 hover:text-green-600 transition duration-300 font-medium">
                  pinus
                </Link>
                <Link href="#palete" className="text-gray-700 hover:text-green-600 transition duration-300 font-medium">
                  palete
                </Link>
                <Link href="#possibilidades" className="text-gray-700 hover:text-green-600 transition duration-300 font-medium">
                  possibilidades
                </Link>
                <Link href="#sobre" className="text-gray-700 hover:text-green-600 transition duration-300 font-medium">
                  sobre
                </Link>
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100 transition duration-300 ml-6"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link
                href="#pinus"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600"
              >
                pinus
              </Link>
              <Link
                href="#palete"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600"
              >
                palete
              </Link>
              <Link
                href="#possibilidades"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600"
              >
                possibilidades
              </Link>
              <Link
                href="#sobre"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600"
              >
                sobre
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Header */}
      <header id="top" className="relative bg-green-900 text-white">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center py-24 px-6 min-h-[50vh]">
          <Image
            src="/logo.jpeg"
            alt="ecopremium logo"
            width={128}
            height={128}
            className="h-32 w-auto mb-6 rounded-md"
            data-aos="fade-down"
            data-aos-delay="50"
          />
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-center mb-6" data-aos="fade-up" data-aos-delay="150">
            Móveis Premium = Impacto zero.
          </h1>
          <p className="text-lg sm:text-xl text-center max-w-3xl mb-10 opacity-90 px-2" data-aos="fade-up" data-aos-delay="250">
            Transforme pinus de reflorestamento e paletes em móveis de excelência. Design moderno com responsabilidade ambiental.
          </p>
          <a
            href="https://wa.me/5531995397429?text=gostaria+de+fazer+orçamento"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-green-600 text-white font-bold text-lg sm:text-xl rounded-xl shadow-2xl hover:bg-green-700 transition transform hover:scale-105"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            quero um orçamento agora!
          </a>
        </div>
      </header>

      {/* Pinus Section */}
      <section id="pinus" className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div data-aos="fade-right" className="order-2 md:order-1">
            <Image src="/pinus.jpg" alt="madeira de pinus" width={600} height={400} className="rounded-2xl shadow-xl w-full h-auto object-cover" />
          </div>
          <div data-aos="fade-left" className="order-1 md:order-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-5">Pinus: sustentabilidade que mobilia</h2>
            <p className="text-base sm:text-lg text-gray-700 mb-4">
              O pinus é mais que uma madeira: é a escolha inteligente e ecológica do futuro do mobiliário comercial.
            </p>
            <p className="text-base sm:text-lg text-gray-700 mb-4">
              cansado de soluções caras e de origem duvidosa? o pinus é a resposta. extraído de reflorestamento rápido e certificado, esta madeira leve e versátil é a prova de que design e responsabilidade ambiental podem andar juntos.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-3 pl-4">
              <li><strong>impacto zero:</strong> preserva florestas nativas com ciclo acelerado.</li>
              <li><strong>versatilidade ilimitada:</strong> aceita qualquer acabamento, do rústico ao minimalista.</li>
              <li><strong>custo-benefício superior:</strong> beleza e durabilidade a preço justo.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Palete Section */}
      <section id="palete" className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div data-aos="fade-right" className="order-1 md:order-1">
            <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-5">O palete não é lixo. É oportunidade.</h2>
            <p className="text-base sm:text-lg text-gray-700 mb-4">
              O palete de madeira é o segredo mais bem guardado do design sustentável. mais que reciclagem, é <strong>upcycling</strong> que transforma lixo logístico em mobiliário de impacto e história.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-3 pl-4">
              <li><strong>eco-responsabilidade:</strong> cada peça prova que sua marca valoriza o planeta.</li>
              <li><strong>estética autêntica:</strong> do industrial rústico ao moderno customizado.</li>
              <li><strong>funcionalidade:</strong> balcões, estantes e assentos modulares e resistentes.</li>
            </ul>
          </div>
          <div data-aos="fade-left" className="order-2 md:order-2">
            <Image src="/palete.jpg" alt="palete de madeira" width={600} height={400} className="rounded-2xl shadow-xl w-full h-auto object-cover" />
          </div>
        </div>
      </section>

      {/* Possibilidades Section */}
      <section id="possibilidades" className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-12" data-aos="zoom-in">
            algumas possibilidades
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8">
            {produtos.map((produto, index) => (
              <div
                key={index}
                className="bg-gray-50 p-4 sm:p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1 cursor-pointer"
                data-aos="fade-up"
                data-aos-delay={produto.delay}
                onClick={() => openModal(produto.fullImg, produto.alt)}
              >
                <Image
                  src={produto.img}
                  alt={produto.alt}
                  width={300}
                  height={200}
                  className="rounded-xl mb-3 sm:mb-4 h-32 sm:h-48 w-full object-cover"
                />
                <h3 className="text-base sm:text-xl font-semibold text-green-800">{produto.title}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12" data-aos="zoom-in" data-aos-delay="500">
            <p className="text-lg font-semibold text-green-900">
              Fale conosco para começar seu projeto, com as suas próprias ideias.
            </p>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="bg-gray-50 py-16 px-6">
        <div className="max-w-4xl mx-auto text-center" data-aos="zoom-in">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-5">Nossa missão: design sustentável</h2>
          <p className="text-base sm:text-lg text-gray-700 mb-8">
            A ecopremium nasceu com a missão de transformar materiais simples em móveis sofisticados e sustentáveis. unimos design moderno, responsabilidade ambiental e custo-benefício para entregar soluções que impactam positivamente o planeta e os negócios.
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold text-green-800 mb-4">Pronto para mobiliar com consciência?</h3>
          <a
            href="https://wa.me/5531995397429?text=gostaria+de+fazer+orçamento"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-green-600 text-white font-bold text-base sm:text-xl rounded-xl shadow-2xl hover:bg-green-700 transition transform hover:scale-105"
          >
            Solicitar orçamento no whatsapp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-8 text-center">
        <p className="text-xs sm:text-sm">© 2025 ecopremium. todos os direitos reservados. design sustentável.</p>
      </footer>

      {/* Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-90"
          onClick={closeModal}
        >
          <span
            className="absolute top-4 right-9 text-white text-5xl font-bold cursor-pointer hover:text-gray-300 transition z-[10000]"
            onClick={closeModal}
          >
            &times;
          </span>
          <div className="relative max-w-[90%] max-h-[90%]">
            <Image
              src={modalImage.src}
              alt={modalImage.alt}
              width={1200}
              height={800}
              className="rounded-lg animate-zoom"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="text-center text-gray-300 mt-4 text-lg">{modalImage.alt}</p>
          </div>
        </div>
      )}
    </>
  );
}