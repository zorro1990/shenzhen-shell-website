import { useEffect, useRef, useState } from 'react';
import { Cog, Droplets, Zap, ArrowRight } from 'lucide-react';

const Business = () => {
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

  const businesses = [
    {
      icon: Cog,
      title: '精密模具',
      subtitle: 'Precision Mold',
      description: '专注于精密模具的研发设计与制造，从钢材选型到精密加工，确保每一个制件的精度完全一致。',
      features: ['模具设计', '模具制造', '模具维修', '模具保养'],
      image: '/mold-3d.jpg',
      color: 'from-[#1E3A5F] to-[#2A4A6F]',
    },
    {
      icon: Droplets,
      title: '精密注塑',
      subtitle: 'Precision Injection',
      description: '采用日本东芝、东洋高精度注塑设备，PBT、PPS等多种材料，满足电容外壳、继电器外壳等产品需求。',
      features: ['PBT材料', 'PPS材料', '94V0阻燃', '本色环保'],
      image: '/products-showcase.jpg',
      color: 'from-[#F5A623] to-[#E09513]',
    },
    {
      icon: Zap,
      title: '新能源事业部',
      subtitle: 'New Energy',
      description: '专门生产新能源车载及储能零部件，配备独立生产车间，从投产到检测确保产品品质。',
      features: ['风能', '光伏', '汽车', '储能'],
      image: '/product-newenergy.jpg',
      color: 'from-[#1E3A5F] to-[#F5A623]',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="business"
      className="section-padding bg-[#F8F9FA] relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="inline-block px-4 py-1 bg-[#F5A623]/10 text-[#F5A623] rounded-full text-sm font-medium mb-4">
            核心业务
          </span>
          <h2 className="heading-2 text-[#1E3A5F] mb-4">
            三大业务板块
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            从模具设计到注塑生产，提供一站式精密模塑解决方案
          </p>
        </div>

        {/* Business Cards */}
        <div className="space-y-12">
          {businesses.map((business, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500
                         ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <div className={`grid lg:grid-cols-2 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Image Side */}
                <div className={`relative h-64 lg:h-auto ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img
                    src={business.image}
                    alt={business.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${business.color} opacity-20`} />
                  {/* Icon Badge */}
                  <div className="absolute top-6 left-6 w-16 h-16 bg-white rounded-xl shadow-lg flex items-center justify-center">
                    <business.icon className="w-8 h-8 text-[#F5A623]" />
                  </div>
                </div>

                {/* Content Side */}
                <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="text-sm text-[#F5A623] font-medium mb-2">
                    {business.subtitle}
                  </div>
                  <h3 className="text-3xl font-bold text-[#1E3A5F] mb-4">
                    {business.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {business.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-3 mb-8">
                    {business.features.map((feature, fIndex) => (
                      <span
                        key={fIndex}
                        className="px-4 py-2 bg-[#F8F9FA] text-[#1E3A5F] rounded-lg text-sm font-medium
                                 hover:bg-[#F5A623]/10 hover:text-[#F5A623] transition-colors"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button className="inline-flex items-center gap-2 text-[#F5A623] font-semibold group w-fit">
                    了解更多
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 text-center transition-all duration-700 delay-500
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="bg-gradient-to-r from-[#1E3A5F] to-[#2A4A6F] rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              需要定制模塑解决方案？
            </h3>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              我们的专业团队将为您提供从设计到生产的一站式服务
            </p>
            <button className="btn-primary bg-[#F5A623] hover:bg-[#E09513]">
              立即咨询
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Business;
