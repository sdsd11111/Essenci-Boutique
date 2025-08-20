"use client"

import { useEffect } from "react"

export default function Home() {
  useEffect(() => {
    // Smooth scroll para navegación
    const links = document.querySelectorAll('a[href^="#"]')
    links.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault()
        const target = document.querySelector(link.getAttribute("href") as string)
        if (target) {
          target.scrollIntoView({ behavior: "smooth" })
        }
      })
    })

    // Carousel functionality
    const carousel = document.querySelector(".carousel")
    if (carousel) {
      let isDown = false
      let startX: number
      let scrollLeft: number

      carousel.addEventListener("mousedown", (e) => {
        isDown = true
        startX = (e as MouseEvent).pageX - carousel.getBoundingClientRect().left
        scrollLeft = carousel.scrollLeft
      })

      carousel.addEventListener("mouseleave", () => {
        isDown = false
      })

      carousel.addEventListener("mouseup", () => {
        isDown = false
      })

      carousel.addEventListener("mousemove", (e) => {
        if (!isDown) return
        e.preventDefault()
        const x = (e as MouseEvent).pageX - carousel.getBoundingClientRect().left
        const walk = (x - startX) * 2
        carousel.scrollLeft = scrollLeft - walk
      })
    }
  }, [])

  return (
    <div className="smooth-scroll">
      {/* Header */}
      <header style={{ backgroundColor: "#FADADD" }} className="fixed top-0 w-full z-50 shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo a la izquierda */}
          <div className="flex items-center">
            <img 
              src="/Images/Logo.jpg" 
              alt="Essenci Boutique Logo" 
              className="h-10 w-10 mr-3 object-cover rounded-full"
            />
            <h1 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl font-bold">
              Essenci Boutique
            </h1>
          </div>
          
          {/* Menú centrado */}
          <nav className="hidden md:flex items-center justify-center flex-1">
            <div className="flex gap-8">
              <a href="#productos" style={{ color: "#1A1A1A" }} className="hover:opacity-70 transition-opacity">
                Productos
              </a>
              <a href="#testimonios" style={{ color: "#1A1A1A" }} className="hover:opacity-70 transition-opacity">
                Testimonios
              </a>
              <a href="#contacto" style={{ color: "#1A1A1A" }} className="hover:opacity-70 transition-opacity">
                Contáctanos
              </a>
            </div>
          </nav>
          
          {/* Botón a la derecha */}
          <div className="hidden md:block">
            <a 
              href="https://wa.me/593989722525" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              Escríbenos
            </a>
          </div>

          {/* Botón de menú móvil */}
          <button className="md:hidden" style={{ color: "#1A1A1A" }}>
            <i className="fas fa-bars text-xl"></i>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section 
        className="min-h-screen flex items-center justify-center text-center text-white pt-20 relative"
        style={{
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/Images/Hero Background.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed',
            zIndex: 0
          }}
        ></div>
        <div 
          className="absolute inset-0 bg-black opacity-30"
          style={{
            zIndex: 1
          }}
        ></div>
        <div className="container mx-auto px-4 relative z-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg" style={{ fontFamily: 'var(--font-playfair)' }}>
            Bienvenidos a Essenci Boutique
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-lg">
            Descubre la esencia de la belleza en cada fragancia
          </p>
          <a 
            href="#productos" 
            className="inline-block bg-white text-pink-600 px-8 py-3 rounded-full font-semibold hover:bg-pink-100 transition-colors shadow-lg"
          >
            Ver Colección
          </a>
        </div>
      </section>

      {/* Quiénes Somos Section */}
      <section id="quienes-somos" className="py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2
                  style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }}
                  className="text-4xl md:text-5xl mb-6"
                >
                  Una Pasión Hecha Fragancia
                </h2>
                <p style={{ color: "#1A1A1A" }} className="text-lg opacity-80 leading-relaxed mb-6">
                  En Essenci Boutique, creemos que cada aroma tiene el poder de evocar recuerdos y despertar emociones.
                  Lo que comenzó como una pasión por la perfumería fina se transformó en un espacio dedicado a traer las
                  mejores esencias del mundo hasta Loja y a cada rincón de Ecuador.
                </p>
                <p style={{ color: "#1A1A1A" }} className="text-lg opacity-80 leading-relaxed">
                  Somos una empresa familiar comprometida con la excelencia y con ofrecerte una selección curada de
                  perfumes, fragancias para el hogar y productos de cuidado personal. Más que una tienda, somos tu guía
                  en el fascinante mundo de los aromas.
                </p>
              </div>
              <div className="text-center">
                <img
                  src="/Images/1.jpg"
                  alt="Interior de Essenci Boutique"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Productos Section */}
      <section id="productos" style={{ backgroundColor: "#FADADD" }} className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-4xl md:text-5xl mb-6">
              Nuestros Productos
            </h2>
            <p style={{ color: "#1A1A1A" }} className="text-lg max-w-3xl mx-auto opacity-80">
              Desde exclusivas fragancias de alta gama hasta el bienestar en tu hogar. Essenci Boutique te ofrece una
              experiencia sensorial completa y única en Loja, con entregas a nivel nacional.
            </p>
          </div>

          <div className="carousel flex justify-center">
            <div className="carousel-item">
              <div className="product-card">
                <div className="mb-6">
                  <img
                    src="/Images/2.jpg"
                    alt="Perfumería Fina"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-3">
                  Perfumería Fina
                </h3>
                <p style={{ color: "#1A1A1A" }} className="opacity-70 mb-4">
                  Fragancias exclusivas de las mejores casas perfumeras del mundo. Desde notas florales hasta aromas
                  orientales intensos.
                </p>
                <div style={{ color: "#D4AF37" }} className="font-semibold">
                  Colección Premium
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <div className="product-card">
                <div className="mb-6">
                  <img
                    src="/Images/3.jpg"
                    alt="Cuidado Personal"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-3">
                  Cuidado Personal
                </h3>
                <p style={{ color: "#1A1A1A" }} className="opacity-70 mb-4">
                  Productos de belleza y cuidado personal de marcas reconocidas mundialmente. Cuida tu piel con lo
                  mejor.
                </p>
                <div style={{ color: "#D4AF37" }} className="font-semibold">
                  Belleza Premium
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <div className="product-card">
                <div className="mb-6">
                  <img
                    src="/Images/4.jpg"
                    alt="Aromas para el Hogar"
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-3">
                  Aromas para el Hogar
                </h3>
                <p style={{ color: "#1A1A1A" }} className="opacity-70 mb-4">
                  Transforma tu hogar en un santuario de aromas con nuestras velas, difusores y ambientadores de lujo.
                </p>
                <div style={{ color: "#D4AF37" }} className="font-semibold">
                  Ambiente Único
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestra Promesa de Calidad */}
      <section id="promesa" className="py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-4xl md:text-5xl mb-6">
              Una Experiencia, No Solo un Producto
            </h2>
            <p style={{ color: "#1A1A1A" }} className="text-lg max-w-4xl mx-auto opacity-80 leading-relaxed">
              En Essenci Boutique, cada fragancia es una historia. Seleccionamos cuidadosamente productos que te
              ofrezcan la más alta calidad y una experiencia sensorial inolvidable. Desde la frescura de un perfume
              importado hasta la calidez de una vela artesanal, nuestra pasión es llevar un toque de lujo a tu vida
              diaria.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto justify-items-center">
            <div className="text-center p-6">
              <div className="mb-6">
                <i className="fas fa-gem text-5xl" style={{ color: "#D4AF37" }}></i>
              </div>
              <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-4">
                Fragancias Exclusivas
              </h3>
              <p style={{ color: "#1A1A1A" }} className="opacity-70">
                Importamos fragancias de diseñadores y casas de perfumería reconocidas.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="mb-6">
                <i className="fas fa-user-tie text-5xl" style={{ color: "#D4AF37" }}></i>
              </div>
              <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-4">
                Atención Personalizada
              </h3>
              <p style={{ color: "#1A1A1A" }} className="opacity-70">
                Te asesoramos para que encuentres el aroma perfecto que se adapte a tu personalidad.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="mb-6">
                <i className="fas fa-shield-alt text-5xl" style={{ color: "#D4AF37" }}></i>
              </div>
              <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-4">
                Calidad Garantizada
              </h3>
              <p style={{ color: "#1A1A1A" }} className="opacity-70">
                Cada producto es verificado para garantizar su pureza y autenticidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Aromas del Mes */}
      <section id="aromas-mes" style={{ backgroundColor: "#FADADD" }} className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-4xl md:text-5xl mb-6">
              Descubre Nuestro Aroma del Mes
            </h2>
            <p style={{ color: "#1A1A1A" }} className="text-lg max-w-3xl mx-auto opacity-80">
              Cada mes, destacamos nuestras fragancias favoritas. ¡No te pierdas estas exclusivas recomendaciones!
            </p>
          </div>

          <div className="carousel flex justify-center">
            <div className="carousel-item">
              <div className="product-card">
                <div className="mb-6">
                  <img
                    src="/Images/5.jpg"
                    alt="Fragancia del Mes 1"
                    className="w-full h-56 object-cover rounded-lg"
                  />
                </div>
                <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-3">
                  Elegancia Nocturna
                </h3>
                <p style={{ color: "#1A1A1A" }} className="opacity-70 mb-4">
                  Una fragancia sofisticada con notas de bergamota, rosa y sándalo. Perfect para ocasiones especiales.
                </p>
                <button className="btn-secondary">Ver más</button>
              </div>
            </div>

            <div className="carousel-item">
              <div className="product-card">
                <div className="mb-6">
                  <img
                    src="/Images/6.jpg"
                    alt="Fragancia del Mes 2"
                    className="w-full h-56 object-cover rounded-lg"
                  />
                </div>
                <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-3">
                  Frescura Matutina
                </h3>
                <p style={{ color: "#1A1A1A" }} className="opacity-70 mb-4">
                  Energizante y fresca, con cítricos vibrantes y toques de menta. Ideal para comenzar el día.
                </p>
                <button className="btn-secondary">Ver más</button>
              </div>
            </div>

            <div className="carousel-item">
              <div className="product-card">
                <div className="mb-6">
                  <img
                    src="/Images/7.jpg"
                    alt="Fragancia del Mes 3"
                    className="w-full h-56 object-cover rounded-lg"
                  />
                </div>
                <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-3">
                  Misterio Oriental
                </h3>
                <p style={{ color: "#1A1A1A" }} className="opacity-70 mb-4">
                  Exótica y cautivadora, con especias orientales, ámbar y vainilla. Una experiencia sensorial única.
                </p>
                <button className="btn-secondary">Ver más</button>
              </div>
            </div>

            <div className="carousel-item">
              <div className="product-card">
                <div className="mb-6">
                  <img
                    src="/Images/8.jpg"
                    alt="Fragancia del Mes 4"
                    className="w-full h-56 object-cover rounded-lg"
                  />
                </div>
                <h3 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-2xl mb-3">
                  Jardín Primaveral
                </h3>
                <p style={{ color: "#1A1A1A" }} className="opacity-70 mb-4">
                  Delicada y romántica, con pétalos de rosa, jazmín y toques de madera blanca. Feminidad pura.
                </p>
                <button className="btn-secondary">Ver más</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonios Section */}
      <section id="testimonios" className="py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-4xl md:text-5xl mb-6">
              Lo Que Dicen Nuestros Clientes
            </h2>
            <p style={{ color: "#1A1A1A" }} className="text-lg max-w-3xl mx-auto opacity-80">
              La mejor prueba de nuestra calidad es la felicidad de nuestros clientes. Aquí te compartimos algunas de
              sus experiencias.
            </p>
          </div>

          <div className="carousel flex justify-center">
            <div className="carousel-item">
              <div className="testimonial-card">
                <div className="mb-6">
                  <div className="flex justify-center mb-4">
                    <img 
                      src="/Images/María Elena Vásquez.jpg" 
                      alt="María Elena Vásquez" 
                      className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-gold-500"
                    />
                  </div>
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star text-2xl" style={{ color: "#D4AF37" }}></i>
                    ))}
                  </div>
                  <p style={{ color: "#1A1A1A" }} className="text-lg italic leading-relaxed mb-6">
                    "Increíble atención y productos de primera calidad. Encontré mi perfume favorito y ahora es mi lugar
                    de confianza para todos mis aromas. ¡Recomendado al 100%!"
                  </p>
                </div>
                <div className="text-center">
                  <h4
                    style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }}
                    className="text-xl font-semibold"
                  >
                    María Elena Vásquez
                  </h4>
                  <p style={{ color: "#D4AF37" }} className="font-medium">
                    Loja, Ecuador
                  </p>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <div className="testimonial-card">
                <div className="mb-6">
                  <div className="flex justify-center mb-4">
                    <img 
                      src="/Images/Carlos Mendoza.jpg" 
                      alt="Carlos Mendoza" 
                      className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-gold-500"
                    />
                  </div>
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star text-2xl" style={{ color: "#D4AF37" }}></i>
                    ))}
                  </div>
                  <p style={{ color: "#1A1A1A" }} className="text-lg italic leading-relaxed mb-6">
                    "El servicio de entrega a Quito fue perfecto. Llegó en tiempo récord y el empaque era hermoso.
                    Definitivamente volveré a comprar aquí."
                  </p>
                </div>
                <div className="text-center">
                  <h4
                    style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }}
                    className="text-xl font-semibold"
                  >
                    Carlos Mendoza
                  </h4>
                  <p style={{ color: "#D4AF37" }} className="font-medium">
                    Quito, Ecuador
                  </p>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <div className="testimonial-card">
                <div className="mb-6">
                  <div className="flex justify-center mb-4">
                    <img 
                      src="/Images/Ana Lucía Torres.jpg" 
                      alt="Ana Lucía Torres" 
                      className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-gold-500"
                    />
                  </div>
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star text-2xl" style={{ color: "#D4AF37" }}></i>
                    ))}
                  </div>
                  <p style={{ color: "#1A1A1A" }} className="text-lg italic leading-relaxed mb-6">
                    "Me encanta la variedad de productos y la asesoría personalizada. Siempre encuentro algo nuevo y
                    especial. ¡Una experiencia de compra única!"
                  </p>
                </div>
                <div className="text-center">
                  <h4
                    style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }}
                    className="text-xl font-semibold"
                  >
                    Ana Lucía Torres
                  </h4>
                  <p style={{ color: "#D4AF37" }} className="font-medium">
                    Cuenca, Ecuador
                  </p>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <div className="testimonial-card">
                <div className="mb-6">
                  <div className="flex justify-center mb-4">
                    <img 
                      src="/Images/Roberto Jiménez.jpg" 
                      alt="Roberto Jiménez" 
                      className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-gold-500"
                    />
                  </div>
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star text-2xl" style={{ color: "#D4AF37" }}></i>
                    ))}
                  </div>
                  <p style={{ color: "#1A1A1A" }} className="text-lg italic leading-relaxed mb-6">
                    "Productos auténticos y de calidad excepcional. La atención al cliente es extraordinaria y los
                    precios son muy justos. ¡Mi boutique favorita!"
                  </p>
                </div>
                <div className="text-center">
                  <h4
                    style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }}
                    className="text-xl font-semibold"
                  >
                    Roberto Jiménez
                  </h4>
                  <p style={{ color: "#D4AF37" }} className="font-medium">
                    Guayaquil, Ecuador
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sigue Nuestras Novedades */}
      <section id="comunidad" className="py-20" style={{ backgroundColor: "#FFFFFF" }}>
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-4xl md:text-5xl mb-6">
              Únete a Nuestra Comunidad
            </h2>
            <p style={{ color: "#1A1A1A" }} className="text-lg max-w-3xl mx-auto opacity-80 mb-8">
              Sigue nuestro perfil de Instagram y sé el primero en conocer nuestras novedades, promociones y
              lanzamientos.
            </p>
          </div>

          {/* Instagram Gallery */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
            {[10, 11, 12, 13, 14, 5, 3, 9, 8].map((img, index) => (
              <div key={index} className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
                <img 
                  src={`/Images/${img}.jpg`} 
                  alt={`Instagram Post ${index + 1}`} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="#" target="_blank" rel="noopener noreferrer" className="btn-primary text-lg">
              <i className="fab fa-instagram"></i>
              Síguenos en Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Entregas Section */}
      <section className="py-20" style={{ backgroundColor: "#FADADD" }}>
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <i className="fas fa-truck text-6xl" style={{ color: "#D4AF37" }}></i>
            </div>
            <h2 style={{ fontFamily: "var(--font-playfair)", color: "#1A1A1A" }} className="text-4xl md:text-5xl mb-6">
              Llegamos a donde estés
            </h2>
            <p style={{ color: "#1A1A1A" }} className="text-lg opacity-80 leading-relaxed">
              No importa en qué ciudad de Ecuador te encuentres, llevamos nuestros productos premium directamente a tu
              puerta. Contamos con un sistema de entregas seguro y confiable que garantiza que recibas tus fragancias
              favoritas en perfectas condiciones, sin importar la distancia.
            </p>
          </div>
        </div>
      </section>

      {/* Footer / Contacto */}
      <footer id="contacto" style={{ backgroundColor: "#1A1A1A" }} className="py-20 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 style={{ fontFamily: "var(--font-playfair)" }} className="text-4xl md:text-5xl mb-6">
              Contáctanos
            </h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Estamos listos para ayudarte a encontrar tu fragancia perfecta. Nuestro equipo de expertos está disponible
              para asesorarte y resolver todas tus dudas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="text-center md:text-left">
              <h3 style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl mb-4">
                Información de Contacto
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <i className="fas fa-map-marker-alt" style={{ color: "#D4AF37" }}></i>
                  <span>18 de noviembre e/ Mercadillo y Lourdes, Loja, Ecuador</span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <i className="fas fa-phone" style={{ color: "#D4AF37" }}></i>
                  <span>098 972 2525 / 098 590 6857</span>
                </div>
              </div>
            </div>

            <div className="text-center md:text-left">
              <h3 style={{ fontFamily: "var(--font-playfair)" }} className="text-2xl mb-6">
                Síguenos
              </h3>
              <div className="flex justify-center space-x-6 mb-8">
                <a href="https://www.facebook.com/essenciboutique/?locale=es_LA" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">
                  <i className="fab fa-facebook-f text-2xl"></i>
                </a>
                <a href="https://www.facebook.com/essenciboutique/?locale=es_LA" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">
                  <i className="fab fa-instagram text-2xl"></i>
                </a>
                <a href="https://wa.me/593989722525" target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300">
                  <i className="fab fa-whatsapp text-2xl"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="text-center mt-12 pt-8 border-t border-gray-700">
            <p className="opacity-80">
              &copy; 2025 Diseñado por <a href="https://cesarreyesjaramillo.com" target="_blank" rel="noopener noreferrer" className="hover:underline">César Reyes Jaramillo</a>. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
