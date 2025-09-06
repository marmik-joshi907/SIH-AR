import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Camera, Star, Play, Info, ArrowRight, Search, Filter, Award, Users, Zap, Globe } from 'lucide-react';

interface HeritageSitesProps {
  onSiteSelect: (siteId: string) => void;
}

interface HeritageSite {
  id: string;
  name: string;
  location: string;
  state: string;
  description: string;
  image: string;
  period: string;
  duration: string;
  rating: number;
  visitors: string;
  highlights: string[];
  difficulty: 'Easy' | 'Moderate' | 'Advanced';
  category: 'Temple' | 'Monument' | 'Archaeological' | 'Palace';
  significance: string;
}

const heritageSites: HeritageSite[] = [
  {
    id: 'konark',
    name: 'Konark Sun Temple',
    location: 'Konark',
    state: 'Odisha',
    description: 'A magnificent 13th-century temple dedicated to the Sun God, famous for its architectural grandeur and intricate stone carvings representing the chariot of Surya.',
    image: 'https://images.pexels.com/photos/3680219/pexels-photo-3680219.jpeg',
    period: '13th Century',
    duration: '15-20 mins',
    rating: 4.9,
    visitors: '2.1M',
    highlights: ['Wheel Carvings', 'Stone Horses', 'Architectural Marvel'],
    difficulty: 'Easy',
    category: 'Temple',
    significance: 'UNESCO World Heritage Site'
  },
  {
    id: 'jagannath',
    name: 'Jagannath Temple',
    location: 'Puri',
    state: 'Odisha',
    description: 'One of the most revered Hindu temples, home to Lord Jagannath and famous for the annual Rath Yatra festival that attracts millions of devotees.',
    image: 'https://images.pexels.com/photos/18131/pexels-photo.jpg',
    period: '12th Century',
    duration: '20-25 mins',
    rating: 4.8,
    visitors: '3.5M',
    highlights: ['Rath Yatra', 'Sacred Rituals', 'Divine Architecture'],
    difficulty: 'Moderate',
    category: 'Temple',
    significance: 'Char Dham Pilgrimage'
  },
  {
    id: 'lingaraj',
    name: 'Lingaraj Temple',
    location: 'Bhubaneswar',
    state: 'Odisha',
    description: 'Ancient temple dedicated to Lord Shiva, representing the zenith of Kalinga architecture with stunning sculptures and intricate carvings.',
    image: 'https://images.pexels.com/photos/2901215/pexels-photo-2901215.jpeg',
    period: '11th Century',
    duration: '18-22 mins',
    rating: 4.7,
    visitors: '1.8M',
    highlights: ['Kalinga Architecture', 'Sacred Pond', 'Ancient Sculptures'],
    difficulty: 'Easy',
    category: 'Temple',
    significance: 'Architectural Masterpiece'
  },
  {
    id: 'udayagiri',
    name: 'Udayagiri & Khandagiri',
    location: 'Bhubaneswar',
    state: 'Odisha',
    description: 'Ancient Jain rock-cut caves with intricate carvings, showcasing the rich history of Jainism in Odisha and ancient monastic life.',
    image: 'https://images.pexels.com/photos/1562/italian-landscape-mountains-nature.jpg',
    period: '2nd Century BCE',
    duration: '25-30 mins',
    rating: 4.6,
    visitors: '950K',
    highlights: ['Rock Carvings', 'Jain Heritage', 'Ancient Caves'],
    difficulty: 'Moderate',
    category: 'Archaeological',
    significance: 'Ancient Jain Monastery'
  },
  {
    id: 'rajarani',
    name: 'Rajarani Temple',
    location: 'Bhubaneswar',
    state: 'Odisha',
    description: 'Temple of Love, famous for its exquisite sculptures and romantic carvings that celebrate life, beauty, and divine love.',
    image: 'https://images.pexels.com/photos/2894473/pexels-photo-2894473.jpeg',
    period: '11th Century',
    duration: '12-15 mins',
    rating: 4.5,
    visitors: '780K',
    highlights: ['Love Sculptures', 'Artistic Carvings', 'Romantic Poetry'],
    difficulty: 'Easy',
    category: 'Temple',
    significance: 'Temple of Love'
  },
  {
    id: 'dhauli',
    name: 'Dhauli Peace Pagoda',
    location: 'Dhauli',
    state: 'Odisha',
    description: 'Historic site where Emperor Ashoka embraced Buddhism after the Kalinga War, featuring the famous rock edicts and peace pagoda.',
    image: 'https://images.pexels.com/photos/1734749/pexels-photo-1734749.jpeg',
    period: '3rd Century BCE',
    duration: '20-25 mins',
    rating: 4.8,
    visitors: '1.2M',
    highlights: ['Ashoka Edicts', 'Peace Pagoda', 'Buddhist Heritage'],
    difficulty: 'Advanced',
    category: 'Monument',
    significance: 'Historical Transformation Site'
  }
];

export default function HeritageSites({ onSiteSelect }: HeritageSitesProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'easy' | 'moderate' | 'advanced'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'Temple' | 'Monument' | 'Archaeological' | 'Palace'>('all');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const filteredSites = heritageSites.filter(site => {
    const matchesFilter = selectedFilter === 'all' || site.difficulty.toLowerCase() === selectedFilter;
    const matchesSearch = site.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         site.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         site.state.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || site.category === selectedCategory;
    
    return matchesFilter && matchesSearch && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700 border-green-200';
      case 'Moderate': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Temple': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Monument': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Archaeological': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Palace': return 'bg-pink-100 text-pink-700 border-pink-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      {/* Enhanced Header */}
      <section className="relative py-24 bg-gradient-to-br from-orange-500 via-red-600 to-purple-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(255,255,255,0.1),transparent_50%)]"></div>
        
        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full font-bold mb-8">
            <Award className="w-5 h-5" />
            <span>15+ Heritage Sites Available</span>
          </div>
          
          <h1 className="text-6xl font-bold mb-6">Heritage Sites Gallery</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto mb-12 leading-relaxed">
            Discover Odisha's magnificent cultural heritage through immersive AR experiences. 
            Each site offers unique stories, architectural marvels, and historical insights preserved for eternity.
          </p>
          
          {/* Enhanced Search and Filter Bar */}
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name, location, or state..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/90 backdrop-blur-sm text-gray-900 rounded-2xl border-2 border-white/20 focus:border-white focus:outline-none focus:ring-4 focus:ring-white/20 placeholder-gray-500 font-medium"
              />
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-xl p-2">
                <Filter className="w-4 h-4 text-white/80" />
                <span className="text-sm font-medium text-white/80">Difficulty:</span>
                {['all', 'easy', 'moderate', 'advanced'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter as any)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 capitalize ${
                      selectedFilter === filter
                        ? 'bg-white text-orange-600 shadow-lg'
                        : 'text-white hover:bg-white/20'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              
              <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-xl p-2">
                <Globe className="w-4 h-4 text-white/80" />
                <span className="text-sm font-medium text-white/80">Category:</span>
                {['all', 'Temple', 'Monument', 'Archaeological', 'Palace'].map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category as any)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? 'bg-white text-orange-600 shadow-lg'
                        : 'text-white hover:bg-white/20'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Sites Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                {filteredSites.length} Sites Found
              </h2>
              <p className="text-gray-600 mt-2">
                {searchTerm && `Results for "${searchTerm}"`}
                {selectedFilter !== 'all' && ` • ${selectedFilter} difficulty`}
                {selectedCategory !== 'all' && ` • ${selectedCategory} sites`}
              </p>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg border border-green-200">
                <Zap className="w-4 h-4" />
                <span className="font-medium">AR Ready</span>
              </div>
              <div className="flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg border border-blue-200">
                <Users className="w-4 h-4" />
                <span className="font-medium">Multi-user Support</span>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSites.map((site, index) => (
              <div
                key={site.id}
                className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-3 hover:scale-[1.02]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={site.image}
                    alt={site.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getDifficultyColor(site.difficulty)}`}>
                      {site.difficulty}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getCategoryColor(site.category)}`}>
                      {site.category}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg">
                    <div className="flex items-center space-x-2 text-sm">
                      <Star className="w-4 h-4 fill-current text-yellow-500" />
                      <span className="font-bold text-gray-900">{site.rating}</span>
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-orange-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold">
                        {site.period}
                      </span>
                      <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                        {site.significance}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{site.name}</h3>
                    <div className="flex items-center space-x-2 text-sm opacity-90">
                      <MapPin className="w-4 h-4" />
                      <span>{site.location}, {site.state}</span>
                    </div>
                  </div>
                </div>

                <div className="p-8 space-y-6">
                  <p className="text-gray-600 leading-relaxed">{site.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {site.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="bg-gradient-to-r from-orange-50 to-red-50 text-orange-700 px-4 py-2 rounded-full text-sm font-medium border border-orange-200 hover:from-orange-100 hover:to-red-100 transition-colors duration-200"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                        <Clock className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Duration</p>
                        <p className="text-gray-500">{site.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                        <Users className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Visitors</p>
                        <p className="text-gray-500">{site.visitors}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-3 pt-6">
                    <button
                      onClick={() => onSiteSelect(site.id)}
                      className="flex-1 group relative overflow-hidden bg-gradient-to-r from-orange-500 to-red-600 text-white px-6 py-4 rounded-2xl font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                      <div className="relative flex items-center justify-center space-x-2">
                        <Play className="w-5 h-5" />
                        <span>Start AR Tour</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </button>
                    
                    <button className="bg-gray-100 text-gray-700 px-4 py-4 rounded-2xl hover:bg-gray-200 transition-colors duration-200 shadow-lg hover:shadow-xl">
                      <Info className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredSites.length === 0 && (
            <div className="text-center py-20">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Sites Found</h3>
              <p className="text-gray-600 mb-8">Try adjusting your search criteria or filters</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedFilter('all');
                  setSelectedCategory('all');
                }}
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-orange-600 hover:to-red-700 transition-all duration-200"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}