import { useEffect, useRef, useState } from 'react';
import { ChevronRight, Play, ArrowDown, Award, Building2, TrendingUp } from 'lucide-react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { icon: Building2, value: '20000+', label: '平方米厂房', suffix: '㎡' },
    { icon: Award, value: '10+', label: '年行业经验', suffix: '年' },
    { icon: TrendingUp, value: 'TOP2', label: '行业地位', suffix: '' },
  ];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#1E3A5F]"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Factory Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A5F] via-[#1E3A5F]/90 to-[#1E3A5F]/70" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Yellow accent line */}
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#F5A623] via-[#F5A623]/50 to-transparent" />
        {/* Floating shapes */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 border border-[#F5A623]/20 rounded-full" />
        <div className="absolute bottom-1/4 right-1/3 w-32 h-32 border border-[#F5A623]/10 rounded-full" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" 
             style={{ 
               backgroundImage: 'linear-gradient(rgba(245,166,35,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.3) 1px, transparent 1px)',
               backgroundSize: '60px 60px'
             }} 
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container-custom pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-10rem)]">
          
          {/* Left: Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-3 px-5 py-2.5 bg-white/10 backdrop-blur-sm 
                         rounded-full border border-white/20 transition-all duration-700
                         ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <span className="w-2.5 h-2.5 bg-[#F5A623] rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium tracking-wide">
                成立于2014年 · 行业TOP2 · 国家高新技术企业
              </span>
            </div>

            {/* Main Heading */}
            <div
              className={`space-y-2 transition-all duration-700 delay-100
                         ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <div className="flex items-center gap-4">
                <span className="text-6xl md:text-7xl lg:text-8xl font-black text-white tracking-tight">
                  小壳子
                </span>
                <div className="hidden md:block w-16 h-1 bg-[#F5A623]" />
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden md:block w-16 h-1 bg-[#F5A623]" />
                <span className="text-6xl md:text-7xl lg:text-8xl font-black text-[#F5A623] tracking-tight">
                  大梦想
                </span>
              </div>
            </div>

            {/* Subtitle */}
            <div
              className={`transition-all duration-700 delay-200
                         ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <p className="text-2xl md:text-3xl text-white/90 font-light">
                精密模塑行业<span className="text-[#F5A623] font-semibold">全球引领者</span>
              </p>
            </div>

            {/* Description */}
            <p
              className={`text-lg text-white/70 max-w-xl leading-relaxed transition-all duration-700 delay-300
                         ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              专注于精密模具研发制造与精密注塑生产，服务新能源、3C电器、军工等领域，
              为百强企业提供高品质模塑解决方案
            </p>

            {/* CTA Buttons */}
            <div
              className={`flex flex-wrap gap-4 transition-all duration-700 delay-400
                         ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <button 
                onClick={scrollToAbout}
                className="group flex items-center gap-3 bg-[#F5A623] hover:bg-[#E09513] text-white 
                         px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300
                         hover:shadow-lg hover:shadow-[#F5A623]/30 hover:-translate-y-0.5"
              >
                了解我们
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm
                         border border-white/30 text-white px-8 py-4 rounded-xl font-semibold text-lg
                         transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Play className="w-4 h-4 ml-0.5" />
                </div>
                观看视频
              </button>
            </div>

            {/* Stats */}
            <div
              className={`flex flex-wrap gap-8 pt-4 transition-all duration-700 delay-500
                         ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#F5A623]/20 rounded-xl flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-[#F5A623]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-white/60 text-sm">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual Element */}
          <div
            className={`hidden lg:flex justify-center items-center transition-all duration-700 delay-300
                       ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div className="relative">
              {/* Main circle with image */}
              <div className="w-[450px] h-[450px] rounded-full overflow-hidden border-4 border-[#F5A623]/30 relative">
                <img
                  src="/products-showcase.jpg"
                  alt="Products"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A5F]/60 to-transparent" />
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl animate-float">
                <div className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-[#F5A623]" />
                  <span className="text-[#1E3A5F] font-bold">国家高新</span>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-[#F5A623] rounded-2xl p-4 shadow-xl animate-float delay-300">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-white" />
                  <span className="text-white font-bold">行业TOP2</span>
                </div>
              </div>

              {/* Decorative ring */}
              <div className="absolute inset-0 -m-8 border-2 border-dashed border-[#F5A623]/20 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors z-20"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm font-medium">向下滚动</span>
          <div className="w-10 h-10 border-2 border-white/30 rounded-full flex items-center justify-center">
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </button>
    </section>
  );
};

export default Hero;
