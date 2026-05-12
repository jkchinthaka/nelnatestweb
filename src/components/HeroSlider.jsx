import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, ChevronRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/pagination'

import gallery01 from '../assets/nelna-gallery-01.jpg'
import gallery01Webp from '../assets/nelna-gallery-01.jpg?format=webp'
import gallery01Avif from '../assets/nelna-gallery-01.jpg?format=avif'
import gallery02 from '../assets/nelna-gallery-02.jpg'
import gallery02Webp from '../assets/nelna-gallery-02.jpg?format=webp'
import gallery02Avif from '../assets/nelna-gallery-02.jpg?format=avif'
import gallery03 from '../assets/nelna-gallery-03.jpg'
import gallery03Webp from '../assets/nelna-gallery-03.jpg?format=webp'
import gallery03Avif from '../assets/nelna-gallery-03.jpg?format=avif'
import gallery04 from '../assets/nelna-gallery-04.jpg'
import gallery04Webp from '../assets/nelna-gallery-04.jpg?format=webp'
import gallery04Avif from '../assets/nelna-gallery-04.jpg?format=avif'

const slideImages = [
  { fallback: gallery01, webp: gallery01Webp, avif: gallery01Avif },
  { fallback: gallery02, webp: gallery02Webp, avif: gallery02Avif },
  { fallback: gallery03, webp: gallery03Webp, avif: gallery03Avif },
  { fallback: gallery04, webp: gallery04Webp, avif: gallery04Avif },
]

const fallbackSlides = [
  {
    title: 'Delivering Sri Lanka\'s Trusted Poultry Excellence Since 1998',
    subtitle:
      'Nelna Farm produces high-quality frozen chicken and value-added poultry products with international processing standards, natural taste, trusted nutrition, and nationwide availability.',
    button: 'Explore Products',
  },
  {
    title: 'Premium Frozen Food Backed by Food Safety and Quality Control',
    subtitle:
      'From breeder stock and veterinary supervision to certified cold-chain distribution, every stage is monitored for consistent quality.',
    button: 'Contact Sales',
  },
  {
    title: 'Supporting Distributors, Retailers, and Families Across Sri Lanka',
    subtitle:
      'Reliable supply, trusted certifications, and responsive service for modern commerce in every province.',
    button: 'Find Products Near You',
  },
]

function HeroSlider() {
  const { t } = useTranslation()
  const prefersReducedMotion = useReducedMotion()
  const swiperRef = useRef(null)
  const [paused, setPaused] = useState(prefersReducedMotion)

  const translatedSlides = t('heroSlides', { ns: 'home', returnObjects: true })
  const slides = useMemo(() => {
    if (Array.isArray(translatedSlides) && translatedSlides.length > 0) {
      return translatedSlides
    }
    return fallbackSlides
  }, [translatedSlides])

  return (
    <section className="relative min-h-[620px] overflow-hidden bg-brand-green-950 pt-16 md:pt-20">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        speed={prefersReducedMotion ? 0 : 700}
        loop
        pagination={{ clickable: true }}
        autoplay={
          paused || prefersReducedMotion
            ? false
            : {
                delay: 5500,
                disableOnInteraction: false,
              }
        }
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper
        }}
        className="h-full"
      >
        {slides.map((slide, index) => {
          const image = slideImages[index % slideImages.length]
          return (
            <SwiperSlide key={`hero-slide-${index}`} className="relative min-h-[620px]">
              <div className="absolute inset-0">
                <picture>
                  <source srcSet={image.avif} type="image/avif" />
                  <source srcSet={image.webp} type="image/webp" />
                  <img
                    src={image.fallback}
                    alt={slide.title || 'Nelna Farm premium poultry production'}
                    className="h-full w-full object-cover"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-r from-brand-green-950/96 via-brand-green-900/86 to-brand-green-900/56" />
              </div>

              <div className="relative z-10 mx-auto flex min-h-[620px] max-w-7xl items-end px-4 pb-14 pt-12 sm:px-6 lg:px-8">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="w-full max-w-4xl"
                >
                  <h1 className="sr-only">{slide.title || fallbackSlides[0].title}</h1>
                  <p className="sr-only">{slide.subtitle || fallbackSlides[0].subtitle}</p>

                  <div className="rounded-2xl border border-white/35 bg-brand-green-950/52 p-3.5 shadow-[0_20px_44px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md md:p-4">
                    <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                      <Link to="/products" className="btn-primary w-full justify-center px-6 py-3.5 text-sm sm:w-auto md:text-base">
                      Explore Products
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link to="/contact" className="btn-secondary w-full justify-center px-6 py-3.5 text-sm sm:w-auto md:text-base">
                      Contact Sales
                      </Link>
                      <Link
                        to="/product-finder"
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-pill border border-white/80 bg-white/12 px-6 py-3.5 text-sm font-bold text-white transition hover:border-brand-yellow-300 hover:bg-brand-green-900/55 hover:text-brand-yellow-100 sm:w-auto md:text-base"
                      >
                        Find Products Near You
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            </SwiperSlide>
          )
        })}
      </Swiper>

      <button
        type="button"
        className="absolute bottom-4 right-4 z-20 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/65 bg-black/45 text-white backdrop-blur transition hover:border-brand-yellow-300 hover:text-brand-yellow-200"
        onClick={() => {
          const nextPaused = !paused
          setPaused(nextPaused)
          if (!swiperRef.current) {
            return
          }
          if (nextPaused) {
            swiperRef.current.autoplay?.stop()
          } else {
            swiperRef.current.autoplay?.start()
          }
        }}
        aria-label={paused ? 'Resume hero slider' : 'Pause hero slider'}
      >
        {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
      </button>
    </section>
  )
}

export default HeroSlider
