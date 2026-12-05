"use client";
import React, { useState, useEffect } from "react";
import LearnMoreButton from "../ui/LearnMoreButton";
import JoinAIMButton from "../ui/JoinAIMButton";

interface Slide {
  title: string;
  subtitle: string;
  description?: string;
  ctaText?: string;
  ctaHref?: string;
  backgroundImage?: string;
  overlay?: boolean;
}

interface HeroSectionProps {
  slides: Slide[];
  autoPlay?: boolean;
  interval?: number;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  slides = [],
  autoPlay = true,
  interval = 5000,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);

  useEffect(() => {
    if (!isAutoPlaying || !slides || slides.length === 0) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, interval);

    return () => clearInterval(timer);
  }, [isAutoPlaying, interval, slides?.length, slides]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Don't render if no slides are provided
  if (!slides || slides.length === 0) {
    return null;
  }

  const currentSlideData = slides[currentSlide];

  return (
    <section className="relative bg-gradient-to-br from-primary-800 via-primary-800 to-primary-900 text-white min-h-[85vh] py-24 md:py-0 flex items-center justify-center">
      {/* Subtle texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
          backgroundSize: "22px 22px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-1 bg-saffron-500 z-10"
      />

      {/* Background Image */}
      {currentSlideData.backgroundImage && (
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-1000"
            style={{
              backgroundImage: `url(${currentSlideData.backgroundImage})`,
            }}
          />
          {currentSlideData.overlay !== false && (
            <div className="absolute inset-0 bg-primary-900/75" />
          )}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-center" key={currentSlide}>
          <div className="mb-6 animate-fade-in">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 animate-fade-in">
              {currentSlideData.title}
            </h1>
            <p className="text-lg md:text-2xl font-medium text-primary-200 mb-6 animate-fade-in">
              {currentSlideData.subtitle}
            </p>
          </div>

          {currentSlideData.description && (
            <p className="text-base md:text-lg text-primary-200 mb-8 leading-relaxed animate-fade-in">
              {currentSlideData.description}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <LearnMoreButton
              href={currentSlideData.ctaHref || "/about"}
              size="lg"
              variant="secondary"
              className="bg-saffron-500 text-primary-900 font-semibold hover:bg-saffron-400"
              showArrow={false}
              text={currentSlideData.ctaText || "Learn More"}
            />

            <JoinAIMButton
              href="/membership"
              size="lg"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white hover:text-primary"
            />
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevSlide}
        className="hidden md:block absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-primary-900/50 hover:bg-primary-900/80 border border-white/20 text-white backdrop-blur-sm p-3 rounded-full transition-all duration-200"
        aria-label="Previous slide"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        onClick={goToNextSlide}
        className="hidden md:block absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-primary-900/50 hover:bg-primary-900/80 border border-white/20 text-white backdrop-blur-sm p-3 rounded-full transition-all duration-200"
        aria-label="Next slide"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-200 ${
              index === currentSlide
                ? "bg-white"
                : "bg-white/40 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Pause/Play Button */}
      <button
        onClick={() => setIsAutoPlaying(!isAutoPlaying)}
        className="absolute top-4 right-4 md:top-8 md:right-8 z-20 bg-primary-900/50 hover:bg-primary-900/80 border border-white/20 text-white backdrop-blur-sm p-2 rounded-full transition-all duration-200"
        aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
      >
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {isAutoPlaying ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 9v6m4-6v6"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          )}
        </svg>
      </button>
    </section>
  );
};

export default HeroSection;
