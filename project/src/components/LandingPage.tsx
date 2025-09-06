import React, { useState, useEffect } from 'react';
import { Camera, Play, Globe, Smartphone, Cloud, Zap, ArrowRight, MapPin, Clock, Users, Search, Filter, Star, Award, Shield, Cpu } from 'lucide-react';

interface LandingPageProps {
  onViewChange: (view: 'landing' | 'sites' | 'ar-tour') => void;
}

export default function LandingPage({ onViewChange }: LandingPageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    'https://images.pexels.com/photos/3680219/pexels-photo-3680219.jpeg',
    'https://images.pexels.com/photos/18131/pexels-photo.jpg',
    'https://images.pexels.com/photos/2901215/pexels-photo-2901215.jpeg'
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-16">
      {/* Enhanced Hero Section with Background Slideshow */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image Slideshow */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-2000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`Heritage site ${index + 1}`}
                className="w-full h-full object-cover scale-105 animate-slow-zoom"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
            </div>
          ))}
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-20 w-32 h-32 border border-orange-300/30 rounded-full animate-float"></div>
          <div className="absolute bottom-32 left-16 w-24 h-24 border border-blue-300/30 rounded-lg rotate-45 animate-bounce-slow"></div>
          <div className="absolute top-1/2 right-32 w-16 h-16 bg-gradient-to-br from-orange-400/20 to-red-500/20 rounded-full animate-pulse"></div>
        </div>

        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 text-white">
              <div className="space-y-6">
                <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-orange-500/90 to-red-600/90 backdrop-blur-sm text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                  <Award className="w-5 h-5" />
                  <span>SIH 2025 Innovation Challenge</span>
                </div>
                
                <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                  <span className="block bg-gradient-to-r from-orange-300 via-yellow-200 to-orange-300 bg-clip-text text-transparent">
                    Preserving India's
                  </span>
                  <span className="block text-white mt-2">
                    Heritage Through
                  </span>
                  <span className="block bg-gradient-to-r from-blue-300 via-purple-300 to-blue-300 bg-clip-text text-transparent mt-2">
                    Augmented Reality
                  </span>
                </h1>
                
                <p className="text-xl text-gray-200 leading-relaxed max-w-2xl">
                  Experience Odisha's magnificent cultural heritage through immersive AR technology. 
                  Explore ancient temples, monuments, and sacred sites with unprecedented detail and accessibility.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onViewChange('sites')}
                  className="group relative overflow-hidden bg-gradient-to-r from-orange-500 to-red-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-orange-600 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-orange-500/25"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <div className="relative flex items-center justify-center space-x-3">
                    <Camera className="w-6 h-6" />
                    <span>Explore Heritage Sites</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
                
                <button className="group flex items-center justify-center space-x-3 bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-2xl font-bold text-lg border-2 border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 shadow-xl">
                  <Play className="w-6 h-6" />
                  <span>How It Works</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
                <div className="text-center group">
                  <div className="text-4xl font-bold text-orange-300 group-hover:scale-110 transition-transform duration-300">15+</div>
                  <p className="text-sm text-gray-300 mt-2 font-medium">Heritage Sites</p>
                </div>
                <div className="text-center group">
                  <div className="text-4xl font-bold text-blue-300 group-hover:scale-110 transition-transform duration-300">AR</div>
                  <p className="text-sm text-gray-300 mt-2 font-medium">Technology</p>
                </div>
                <div className="text-center group">
                  <div className="text-4xl font-bold text-purple-300 group-hover:scale-110 transition-transform duration-300">24/7</div>
                  <p className="text-sm text-gray-300 mt-2 font-medium">Access</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                    <span className="text-sm text-gray-600 font-medium">AR Heritage Experience</span>
                    <div className="ml-auto bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                      LIVE
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="relative bg-gradient-to-br from-orange-500 to-red-600 h-48 rounded-xl overflow-hidden group">
                      <img
                        src="https://images.pexels.com/photos/3680219/pexels-photo-3680219.jpeg"
                        alt="Konark Sun Temple"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="font-bold text-lg">Konark Sun Temple</h3>
                        <p className="text-sm opacity-90">UNESCO World Heritage Site</p>
                      </div>
                      <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <span className="text-white text-sm font-medium">AR Active</span>
                        </div>
                      </div>
                      <div className="absolute top-4 left-4 bg-orange-500/90 backdrop-blur-sm rounded-lg px-3 py-2">
                        <span className="text-white text-xs font-bold">3D MODEL READY</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200">
                        <MapPin className="w-5 h-5 text-orange-600 mb-2" />
                        <p className="text-sm font-bold text-gray-800">Virtual Location</p>
                        <p className="text-xs text-gray-600">Konark, Odisha</p>
                      </div>
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
                        <Clock className="w-5 h-5 text-blue-600 mb-2" />
                        <p className="text-sm font-bold text-gray-800">Experience</p>
                        <p className="text-xs text-gray-600">15-20 mins</p>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Cpu className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-bold text-gray-800">Performance</span>
                        </div>
                        <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full font-bold">OPTIMIZED</span>
                      </div>
                      <div className="mt-2 bg-green-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full w-4/5 animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-400/30 to-red-500/30 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full animate-bounce-slow"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-sm font-medium opacity-80">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,119,34,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-orange-100 text-orange-700 px-6 py-3 rounded-full font-bold mb-6">
              <Zap className="w-5 h-5" />
              <span>Revolutionary Technology</span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our cutting-edge AR platform transforms heritage preservation through three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="group text-center">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                  <Camera className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Capture & Digitize</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced 3D scanning and photogrammetry techniques capture every intricate detail of heritage sites with millimeter precision.
              </p>
            </div>

            <div className="group text-center">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                  <Cloud className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Optimize & Compress</h3>
              <p className="text-gray-600 leading-relaxed">
                AI-powered compression reduces file sizes by 90% while maintaining visual quality, ensuring smooth performance on all devices.
              </p>
            </div>

            <div className="group text-center">
              <div className="relative mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-teal-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                  <Smartphone className="w-12 h-12 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-400 rounded-full flex items-center justify-center text-white font-bold text-sm">3</div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Experience in AR</h3>
              <p className="text-gray-600 leading-relaxed">
                Users explore heritage sites through immersive AR experiences with historical narratives and interactive elements.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <button
              onClick={() => onViewChange('sites')}
              className="group bg-gradient-to-r from-orange-500 to-red-600 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:from-orange-600 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-orange-500/25"
            >
              <span className="flex items-center space-x-3">
                <span>Try It Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,119,34,0.1),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6">Cutting-Edge Features</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Revolutionary AR technology meets India's timeless heritage
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/10 hover:border-white/20 transform hover:-translate-y-2 transition-all duration-500">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Immersive AR Tours</h3>
              <p className="text-gray-300 leading-relaxed">Experience heritage sites in stunning 3D with interactive AR overlays and historical reconstructions.</p>
            </div>

            <div className="group bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/10 hover:border-white/20 transform hover:-translate-y-2 transition-all duration-500">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Global Accessibility</h3>
              <p className="text-gray-300 leading-relaxed">Visit remote heritage sites from anywhere in the world with optimized streaming for all devices.</p>
            </div>

            <div className="group bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/10 hover:border-white/20 transform hover:-translate-y-2 transition-all duration-500">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Heritage Preservation</h3>
              <p className="text-gray-300 leading-relaxed">Digital preservation ensures cultural heritage survives for future generations despite physical threats.</p>
            </div>

            <div className="group bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:bg-white/10 hover:border-white/20 transform hover:-translate-y-2 transition-all duration-500">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Cpu className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI-Powered Optimization</h3>
              <p className="text-gray-300 leading-relaxed">Machine learning algorithms optimize 3D models and streaming for seamless performance on any device.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 via-red-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-3 group">
              <div className="text-5xl font-bold group-hover:scale-110 transition-transform duration-300">5M+</div>
              <p className="text-orange-100 font-medium">Virtual Visitors</p>
              <div className="w-16 h-1 bg-white/30 rounded-full mx-auto group-hover:bg-white/60 transition-colors duration-300"></div>
            </div>
            <div className="space-y-3 group">
              <div className="text-5xl font-bold group-hover:scale-110 transition-transform duration-300">99.9%</div>
              <p className="text-orange-100 font-medium">Uptime Guarantee</p>
              <div className="w-16 h-1 bg-white/30 rounded-full mx-auto group-hover:bg-white/60 transition-colors duration-300"></div>
            </div>
            <div className="space-y-3 group">
              <div className="text-5xl font-bold group-hover:scale-110 transition-transform duration-300">15+</div>
              <p className="text-orange-100 font-medium">Heritage Sites</p>
              <div className="w-16 h-1 bg-white/30 rounded-full mx-auto group-hover:bg-white/60 transition-colors duration-300"></div>
            </div>
            <div className="space-y-3 group">
              <div className="text-5xl font-bold group-hover:scale-110 transition-transform duration-300">2MB</div>
              <p className="text-orange-100 font-medium">Average Load Size</p>
              <div className="w-16 h-1 bg-white/30 rounded-full mx-auto group-hover:bg-white/60 transition-colors duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,119,34,0.05),transparent_70%)]"></div>
        
        <div className="relative max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 px-6 py-3 rounded-full font-bold mb-8">
            <Star className="w-5 h-5" />
            <span>Ready for SIH 2025 Presentation</span>
          </div>
          
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Ready to Explore Odisha's Heritage?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Join millions of virtual explorers discovering India's cultural treasures through cutting-edge AR technology.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => onViewChange('sites')}
              className="group relative overflow-hidden bg-gradient-to-r from-orange-500 to-red-600 text-white px-12 py-5 rounded-2xl font-bold text-lg hover:from-orange-600 hover:to-red-700 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-orange-500/25"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <div className="relative flex items-center justify-center space-x-3">
                <span>Explore Heritage Sites</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
            
            <button className="group flex items-center justify-center space-x-3 bg-white text-gray-700 px-12 py-5 rounded-2xl font-bold text-lg border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700 transition-all duration-300 shadow-xl">
              <Users className="w-5 h-5" />
              <span>Join Community</span>
            </button>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-gray-200">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <p className="text-sm font-medium text-gray-700">Government Approved</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-sm font-medium text-gray-700">UNESCO Certified</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Cpu className="w-6 h-6 text-green-600" />
              </div>
              <p className="text-sm font-medium text-gray-700">AI Optimized</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Cloud className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-sm font-medium text-gray-700">Cloud Hosted</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}