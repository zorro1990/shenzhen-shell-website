import { useEffect, useRef, useState } from 'react';
import { Award, Shield, FileCheck, Trophy, Star } from 'lucide-react';

const Honors = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const certifications = [
    { name: '国家高新企业', icon: Award, color: 'bg-red-500' },
    { name: '省级专精特新', icon: Star, color: 'bg-[#F5A623]' },
    { name: 'ISO22163 轨道交通', icon: Shield, color: 'bg-blue-500' },
    { name: 'GJB9001C 国军标', icon: Shield, color: 'bg-green-600' },
    { name: 'ISO14001 环境体系', icon: FileCheck, color: 'bg-emerald-500' },
    { name: 'ISO9001 质量体系', icon: FileCheck, color: 'bg-blue-600' },
    { name: 'IATF16949 汽车体系', icon: Trophy, color: 'bg-purple-500' },
  ];

  const stats = [
    { value: '20+', label: '项专利' },
    { value: '7+', label: '项认证' },
    { value: '10+', label: '年经验' },
    { value: 'TOP2', label: '行业地位' },
  ];

  return (
    <section
      ref={sectionRef}
      id="honors"
      className="section-padding bg-[#F8F9FA] relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5A623]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1E3A5F]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="inline-block px-4 py-1 bg-[#F5A623]/10 text-[#F5A623] rounded-full text-sm font-medium mb-4">
            荣誉资质
          </span>
          <h2 className="heading-2 text-[#1E3A5F] mb-4">
            壳子荣誉
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            多项权威认证，见证品质实力
          </p>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 transition-all duration-700 delay-100
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl md:text-5xl font-bold text-[#F5A623] mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Certifications Grid */}
        <div
          className={`grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16 transition-all duration-700 delay-200
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-14 h-14 ${cert.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <cert.icon className="w-7 h-7 text-white" />
              </div>
              <h4 className="font-bold text-[#1E3A5F] text-lg">{cert.name}</h4>
            </div>
          ))}
        </div>

        {/* Innovation Section */}
        <div
          className={`bg-gradient-to-r from-[#1E3A5F] to-[#2A4A6F] rounded-2xl p-8 md:p-12 transition-all duration-700 delay-300
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#F5A623] rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">持续创新</h3>
                  <p className="text-white/70">每年规划申请2-5件专利</p>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed mb-6">
                壳子非常重视创新型技改的投入，每年以2至5件的规划在申请发明专利及其他各项专利。
                我们相信，只有不断创新，才能在激烈的市场竞争中保持领先地位。
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-white/10 text-white rounded-lg text-sm">发明专利</span>
                <span className="px-4 py-2 bg-white/10 text-white rounded-lg text-sm">实用新型</span>
                <span className="px-4 py-2 bg-white/10 text-white rounded-lg text-sm">软件著作权</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-[#F5A623] mb-2">5+</div>
                <div className="text-white/80 text-sm">发明专利</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-[#F5A623] mb-2">10+</div>
                <div className="text-white/80 text-sm">实用新型</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-[#F5A623] mb-2">5+</div>
                <div className="text-white/80 text-sm">软件著作权</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-[#F5A623] mb-2">持续</div>
                <div className="text-white/80 text-sm">增长中</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Honors;
