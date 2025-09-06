import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  RotateCcw, 
  Maximize, 
  Info, 
  MapPin, 
  Clock,
  Smartphone,
  Wifi,
  Battery,
  ArrowLeft,
  Share,
  Settings,
  Download,
  Zap,
  Eye,
  Layers,
  SkipForward,
  SkipBack,
  Lightbulb,
  Award,
  Users
} from 'lucide-react';

interface ARTourInterfaceProps {
  selectedSite: string | null;
}

interface Narrative {
  title: string;
  content: string;
  duration: string;
  transcript: string;
  facts: string[];
}

const siteData: Record<string, any> = {
  konark: {
    name: 'Konark Sun Temple',
    location: 'Konark, Odisha',
    period: '13th Century',
    significance: 'UNESCO World Heritage Site',
    image: 'https://images.pexels.com/photos/3680219/pexels-photo-3680219.jpeg',
    narratives: [
      {
        title: "Welcome to Konark Sun Temple",
        content: "Built in the 13th century by King Narasimhadeva I, this architectural marvel represents the chariot of the Sun God Surya with 24 wheels and seven horses.",
        duration: "2:30",
        transcript: "Welcome to the magnificent Konark Sun Temple, a testament to India's architectural brilliance...",
        facts: ["Built using 1,200 artisans over 12 years", "Each wheel is 9 feet in diameter", "Originally 200 feet tall"]
      },
      {
        title: "The Magnificent Wheels",
        content: "These 24 intricately carved wheels represent the hours of the day, each telling a unique story through detailed sculptures and astronomical calculations.",
        duration: "3:15",
        transcript: "Each of these 24 wheels serves as a sundial, precisely calculating time through shadow positions...",
        facts: ["Wheels function as accurate sundials", "8 spokes represent 8 prahars of day", "Intricate carvings show daily life"]
      },
      {
        title: "Stone Horse Sculptures",
        content: "Seven magnificent horses pulling the sun chariot, crafted with unprecedented artistic skill and representing the seven days of the week.",
        duration: "2:45",
        transcript: "These seven horses, each unique in posture and expression, represent the seven colors of sunlight...",
        facts: ["Each horse represents a day of the week", "Carved from single stone blocks", "Show different emotions and poses"]
      },
      {
        title: "Architectural Significance",
        content: "UNESCO World Heritage Site showcasing the pinnacle of Kalinga architectural style with advanced engineering techniques.",
        duration: "4:00",
        transcript: "The temple's design incorporates advanced knowledge of astronomy, mathematics, and engineering...",
        facts: ["Magnetic lodestone at top", "Earthquake-resistant design", "Precise astronomical alignments"]
      }
    ]
  }
};

export default function ARTourInterface({ selectedSite }: ARTourInterfaceProps) {
  const [isARActive, setIsARActive] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentNarrative, setCurrentNarrative] = useState(0);
  const [showInfo, setShowInfo] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showFacts, setShowFacts] = useState(false);
  const [qualityMode, setQualityMode] = useState<'low' | 'high'>('low');
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const site = selectedSite ? siteData[selectedSite] : null;
  const narratives = site?.narratives || [];

  useEffect(() => {
    if (audioPlaying) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            setAudioPlaying(false);
            if (currentNarrative < narratives.length - 1) {
              setCurrentNarrative(prev => prev + 1);
              setAudioPlaying(true);
              return 0;
            }
            return 100;
          }
          return prev + 0.5;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [audioPlaying, currentNarrative, narratives.length]);

  const startARTour = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsARActive(true);
      setIsLoading(false);
      setAudioPlaying(true);
    }, 2000);
  };

  const toggleAudio = () => {
    setAudioPlaying(!audioPlaying);
  };

  const nextNarrative = () => {
    if (currentNarrative < narratives.length - 1) {
      setCurrentNarrative(prev => prev + 1);
      setProgress(0);
      setAudioPlaying(true);
    }
  };

  const prevNarrative = () => {
    if (currentNarrative > 0) {
      setCurrentNarrative(prev => prev - 1);
      setProgress(0);
      setAudioPlaying(true);
    }
  };

  const toggleQuality = () => {
    setQualityMode(prev => prev === 'low' ? 'high' : 'low');
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1500);
  };

  if (!selectedSite || !site) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-900">
        <div className="text-center space-y-6 text-white">
          <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto">
            <Camera className="w-12 h-12 text-white/60" />
          </div>
          <h2 className="text-3xl font-bold">No Site Selected</h2>
          <p className="text-white/80 max-w-md">Please select a heritage site from the gallery to begin your immersive AR tour experience.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-black relative overflow-hidden">
      {/* Loading Screen */}
      {isLoading && (
        <div className="absolute inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="text-center text-white space-y-6">
            <div className="w-24 h-24 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mx-auto"></div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Loading {qualityMode === 'high' ? 'High Quality' : 'Optimized'} 3D Model</h3>
              <p className="text-white/80">Preparing your AR experience...</p>
            </div>
            <div className="w-64 bg-white/20 rounded-full h-2 mx-auto">
              <div className="bg-orange-500 h-2 rounded-full w-3/4 animate-pulse"></div>
            </div>
          </div>
        </div>
      )}

      {/* AR Interface */}
      <div className="relative h-screen">
        {/* Enhanced AR Camera View */}
        <div className="absolute inset-0">
          <img
            src={site.image}
            alt="AR View"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40"></div>
          
          {/* AR Grid Overlay */}
          {isARActive && (
            <div className="absolute inset-0 opacity-20">
              <div className="w-full h-full" style={{
                backgroundImage: `
                  linear-gradient(rgba(255,119,34,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,119,34,0.3) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }}></div>
            </div>
          )}
        </div>

        {/* Enhanced AR Overlays */}
        {isARActive && (
          <>
            {/* 3D Model Placeholder with Quality Indicator */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className={`relative ${qualityMode === 'high' ? 'w-80 h-80' : 'w-64 h-64'} bg-gradient-to-br from-orange-400/40 to-red-600/40 rounded-full backdrop-blur-sm border-2 border-white/40 flex items-center justify-center transition-all duration-500`}>
                <div className="text-white text-center space-y-3">
                  <Camera className="w-16 h-16 mx-auto animate-pulse" />
                  <div className="space-y-1">
                    <p className="text-lg font-bold">3D Model Active</p>
                    <p className="text-sm opacity-80">{qualityMode === 'high' ? 'High Quality' : 'Optimized'} Mode</p>
                  </div>
                </div>
                
                {/* Quality Badge */}
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg">
                  {qualityMode === 'high' ? 'HD' : 'FAST'}
                </div>
              </div>
            </div>

            {/* Enhanced AR Information Points */}
            <div className="absolute top-32 left-8 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl animate-bounce max-w-xs">
              <div className="flex items-start space-x-3">
                <div className="w-4 h-4 bg-orange-500 rounded-full animate-ping mt-1"></div>
                <div>
                  <h4 className="font-bold text-gray-900">Wheel Carving</h4>
                  <p className="text-sm text-gray-600 mt-1">Intricate sundial mechanism</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Eye className="w-3 h-3 text-blue-500" />
                    <span className="text-xs text-blue-600 font-medium">Tap to explore</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-40 right-12 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl animate-bounce max-w-xs" style={{ animationDelay: '0.5s' }}>
              <div className="flex items-start space-x-3">
                <div className="w-4 h-4 bg-blue-500 rounded-full animate-ping mt-1"></div>
                <div>
                  <h4 className="font-bold text-gray-900">Stone Horse</h4>
                  <p className="text-sm text-gray-600 mt-1">Seven horses of Surya</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Layers className="w-3 h-3 text-purple-500" />
                    <span className="text-xs text-purple-600 font-medium">3D Interactive</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 right-8 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-2xl animate-bounce max-w-xs" style={{ animationDelay: '1s' }}>
              <div className="flex items-start space-x-3">
                <div className="w-4 h-4 bg-purple-500 rounded-full animate-ping mt-1"></div>
                <div>
                  <h4 className="font-bold text-gray-900">Temple Spire</h4>
                  <p className="text-sm text-gray-600 mt-1">Original height: 200 feet</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <Award className="w-3 h-3 text-orange-500" />
                    <span className="text-xs text-orange-600 font-medium">UNESCO Site</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Enhanced Top Controls */}
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-40">
          <button className="bg-black/60 backdrop-blur-md text-white p-4 rounded-2xl hover:bg-black/80 transition-all duration-200 shadow-xl">
            <ArrowLeft className="w-6 h-6" />
          </button>

          <div className="flex items-center space-x-4">
            <div className="bg-black/60 backdrop-blur-md text-white px-6 py-3 rounded-2xl flex items-center space-x-3 shadow-xl">
              <Wifi className="w-5 h-5 text-green-400" />
              <span className="font-bold">Cloud Connected</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            
            <div className="bg-black/60 backdrop-blur-md text-white px-6 py-3 rounded-2xl flex items-center space-x-3 shadow-xl">
              <Battery className="w-5 h-5 text-green-400" />
              <span className="font-bold">85%</span>
            </div>

            <div className="bg-black/60 backdrop-blur-md text-white px-6 py-3 rounded-2xl flex items-center space-x-3 shadow-xl">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="font-bold">1.2K</span>
              <span className="text-sm opacity-80">viewing</span>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="bg-black/60 backdrop-blur-md text-white p-4 rounded-2xl hover:bg-black/80 transition-all duration-200 shadow-xl"
            >
              <Settings className="w-6 h-6" />
            </button>
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="bg-black/60 backdrop-blur-md text-white p-4 rounded-2xl hover:bg-black/80 transition-all duration-200 shadow-xl"
            >
              <Info className="w-6 h-6" />
            </button>
            <button className="bg-black/60 backdrop-blur-md text-white p-4 rounded-2xl hover:bg-black/80 transition-all duration-200 shadow-xl">
              <Share className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Enhanced Settings Panel */}
        {showSettings && (
          <div className="absolute top-20 right-4 w-80 bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/20 z-30">
            <h3 className="text-xl font-bold text-gray-900 mb-6">AR Settings</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">Quality Mode</label>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setQualityMode('low')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all duration-200 ${
                      qualityMode === 'low'
                        ? 'border-orange-500 bg-orange-50 text-orange-700'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-orange-300'
                    }`}
                  >
                    <Zap className="w-5 h-5 mx-auto mb-2" />
                    <div className="text-sm font-bold">Fast</div>
                    <div className="text-xs opacity-80">2MB • Optimized</div>
                  </button>
                  <button
                    onClick={() => setQualityMode('high')}
                    className={`flex-1 p-4 rounded-xl border-2 transition-all duration-200 ${
                      qualityMode === 'high'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-300'
                    }`}
                  >
                    <Eye className="w-5 h-5 mx-auto mb-2" />
                    <div className="text-sm font-bold">HD</div>
                    <div className="text-xs opacity-80">8MB • Detailed</div>
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <button
                  onClick={toggleQuality}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white py-3 rounded-xl font-bold hover:from-orange-600 hover:to-red-700 transition-all duration-200"
                >
                  Apply Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Site Information Panel */}
        {showInfo && (
          <div className="absolute top-20 left-4 right-4 md:left-auto md:w-96 bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 z-30">
            <div className="space-y-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900">{site.name}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mt-2">
                    <MapPin className="w-4 h-4" />
                    <span>{site.location}</span>
                  </div>
                </div>
                <div className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold">
                  {site.significance}
                </div>
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                A magnificent 13th-century temple dedicated to the Sun God, famous for its architectural grandeur and intricate stone carvings.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-2xl border border-orange-200">
                  <p className="font-bold text-gray-800">Built</p>
                  <p className="text-orange-600 font-bold">{site.period}</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-2xl border border-blue-200">
                  <p className="font-bold text-gray-800">Status</p>
                  <p className="text-blue-600 font-bold">UNESCO Site</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-2xl border border-purple-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-5 h-5 text-purple-600" />
                  <span className="font-bold text-gray-800">Recognition</span>
                </div>
                <p className="text-sm text-gray-600">One of the finest examples of Kalinga architecture in India</p>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced AR Controls */}
        <div className="absolute bottom-8 left-4 right-4 z-30">
          <div className="bg-black/90 backdrop-blur-xl rounded-3xl p-8 text-white shadow-2xl border border-white/10">
            {/* Enhanced Audio Narrative Controls */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold">Historical Narrative</h4>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-300 bg-white/10 px-3 py-1 rounded-full">
                    {currentNarrative + 1} / {narratives.length}
                  </span>
                  <button
                    onClick={() => setShowFacts(!showFacts)}
                    className="bg-yellow-500/20 text-yellow-300 p-2 rounded-lg hover:bg-yellow-500/30 transition-colors duration-200"
                  >
                    <Lightbulb className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/20">
                <h5 className="font-bold text-lg mb-3">{narratives[currentNarrative]?.title}</h5>
                <p className="text-gray-300 mb-4 leading-relaxed">{narratives[currentNarrative]?.content}</p>
                
                {/* Enhanced Audio Controls */}
                <div className="flex items-center space-x-4 mb-4">
                  <button
                    onClick={prevNarrative}
                    disabled={currentNarrative === 0}
                    className="bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed p-3 rounded-xl transition-all duration-200"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>
                  
                  <button
                    onClick={toggleAudio}
                    className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 p-4 rounded-xl transition-all duration-200 shadow-lg"
                  >
                    {audioPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                  </button>
                  
                  <button
                    onClick={nextNarrative}
                    disabled={currentNarrative === narratives.length - 1}
                    className="bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed p-3 rounded-xl transition-all duration-200"
                  >
                    <SkipForward className="w-5 h-5" />
                  </button>
                  
                  <div className="flex-1">
                    <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-orange-500 to-red-600 h-full transition-all duration-100 rounded-full"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-gray-300 hover:text-white transition-colors duration-200 p-2"
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>
                  
                  <span className="text-sm text-gray-300 bg-white/10 px-3 py-2 rounded-lg">
                    {narratives[currentNarrative]?.duration}
                  </span>
                </div>

                {/* Transcript Toggle */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowTranscript(!showTranscript)}
                    className="text-sm bg-blue-500/20 text-blue-300 px-4 py-2 rounded-lg hover:bg-blue-500/30 transition-colors duration-200"
                  >
                    {showTranscript ? 'Hide' : 'Show'} Transcript
                  </button>
                  <button className="text-sm bg-green-500/20 text-green-300 px-4 py-2 rounded-lg hover:bg-green-500/30 transition-colors duration-200">
                    <Download className="w-4 h-4 inline mr-2" />
                    Download Audio
                  </button>
                </div>

                {/* Transcript */}
                {showTranscript && (
                  <div className="mt-4 p-4 bg-black/30 rounded-xl border border-white/10">
                    <h6 className="font-medium text-gray-300 mb-2">Transcript:</h6>
                    <p className="text-sm text-gray-400 leading-relaxed">
                      {narratives[currentNarrative]?.transcript}
                    </p>
                  </div>
                )}
              </div>

              {/* Did You Know Facts */}
              {showFacts && (
                <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 rounded-2xl p-6 mb-6 border border-yellow-500/20">
                  <div className="flex items-center space-x-2 mb-4">
                    <Lightbulb className="w-5 h-5 text-yellow-400" />
                    <h6 className="font-bold text-yellow-300">💡 Did You Know?</h6>
                  </div>
                  <div className="space-y-3">
                    {narratives[currentNarrative]?.facts.map((fact, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-sm text-gray-300">{fact}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Enhanced AR Controls */}
            <div className="flex items-center justify-between">
              <div className="flex space-x-4">
                {!isARActive ? (
                  <button
                    onClick={startARTour}
                    className="group relative overflow-hidden bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 px-10 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-orange-500/25"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                    <div className="relative flex items-center space-x-3">
                      <Camera className="w-6 h-6" />
                      <span>Start AR Experience</span>
                    </div>
                  </button>
                ) : (
                  <div className="flex space-x-3">
                    <button className="bg-white/20 hover:bg-white/30 p-4 rounded-2xl transition-all duration-200 shadow-lg">
                      <RotateCcw className="w-6 h-6" />
                    </button>
                    <button className="bg-white/20 hover:bg-white/30 p-4 rounded-2xl transition-all duration-200 shadow-lg">
                      <Maximize className="w-6 h-6" />
                    </button>
                    <button className="bg-white/20 hover:bg-white/30 p-4 rounded-2xl transition-all duration-200 shadow-lg">
                      <Layers className="w-6 h-6" />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-2 bg-green-500/20 px-4 py-3 rounded-xl border border-green-500/30">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="font-bold text-green-300">AR Active</span>
                </div>
                
                <div className="flex items-center space-x-2 bg-blue-500/20 px-4 py-3 rounded-xl border border-blue-500/30">
                  <Smartphone className="w-5 h-5 text-blue-400" />
                  <span className="font-bold text-blue-300">Mobile Optimized</span>
                </div>

                <div className="flex items-center space-x-2 bg-purple-500/20 px-4 py-3 rounded-xl border border-purple-500/30">
                  <Zap className="w-5 h-5 text-purple-400" />
                  <span className="font-bold text-purple-300">{qualityMode === 'high' ? 'HD' : 'Fast'} Mode</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Performance Indicator */}
        <div className="absolute bottom-8 left-8 bg-gradient-to-r from-green-500/90 to-emerald-600/90 backdrop-blur-sm text-white px-6 py-3 rounded-2xl shadow-xl z-20">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            <span className="font-bold">Low Bandwidth Mode: Active</span>
            <div className="bg-white/20 px-2 py-1 rounded text-xs font-bold">2MB</div>
          </div>
        </div>
      </div>
    </div>
  );
}