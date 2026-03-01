import { useEffect, useRef, useState } from 'react';
import { Microscope, Cpu, Settings, CheckCircle } from 'lucide-react';

const Equipment = () => {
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

  const detectionEquipments = [
    {
      name: '德国蔡司三次元',
      spec: '0.0018mm级精度',
      description: '模具每道工序确保完全在图纸公差范围内',
      image: '/equipment-cmm.jpg',
    },
    {
      name: '日本尼康投影仪',
      spec: '高精度检测',
      description: '检测每一个每套模具的单颗制件精度',
      image: '/equipment-makino.jpg',
    },
  ];

  const productionEquipments = [
    {
      name: '牧野高精度加工中心',
      spec: '±0.005mm公差',
      description: '确保模具零件公差控制在0.005mm以内',
      image: '/equipment-makino.jpg',
    },
    {
      name: '日本东芝注塑机',
      spec: '130T-600T',
      description: '各类机台满足不同大小尺寸产品注塑生产',
      image: '/equipment-injection.jpg',
    },
  ];

  const features = [
    '二次元、三次元等高精度检测设备',
    'CCD光学检测，百分百全检',
    'ERP全流程信息化管理',
    '从投产到出货全流程可视化、可溯源',
  ];

  return (
    <section
      ref={sectionRef}
      id="equipment"
      className="section-padding bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-[#F5A623]/5 to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <span className="inline-block px-4 py-1 bg-[#F5A623]/10 text-[#F5A623] rounded-full text-sm font-medium mb-4">
            设备实力
          </span>
          <h2 className="heading-2 text-[#1E3A5F] mb-4">
            工欲善其事，必先利其器
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            没有领先的、高精度的生产设备，想要制造出优良的产品，几乎是不可能的
          </p>
        </div>

        {/* Detection Equipment */}
        <div
          className={`mb-16 transition-all duration-700 delay-100
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[#F5A623]/10 rounded-xl flex items-center justify-center">
              <Microscope className="w-6 h-6 text-[#F5A623]" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#1E3A5F]">精密检测设备</h3>
              <p className="text-gray-500">确保每一件产品的精度</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {detectionEquipments.map((item, index) => (
              <div
                key={index}
                className="group bg-[#F8F9FA] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-[#F5A623] font-bold text-lg">{item.spec}</div>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-[#1E3A5F] mb-2">{item.name}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Production Equipment */}
        <div
          className={`mb-16 transition-all duration-700 delay-200
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-[#1E3A5F]/10 rounded-xl flex items-center justify-center">
              <Cpu className="w-6 h-6 text-[#1E3A5F]" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#1E3A5F]">高端生产设备</h3>
              <p className="text-gray-500">进口设备保障产品品质</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {productionEquipments.map((item, index) => (
              <div
                key={index}
                className="group bg-[#F8F9FA] rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-[#F5A623] font-bold text-lg">{item.spec}</div>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-[#1E3A5F] mb-2">{item.name}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div
          className={`bg-gradient-to-r from-[#1E3A5F] to-[#2A4A6F] rounded-2xl p-8 md:p-12 transition-all duration-700 delay-300
                     ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Settings className="w-6 h-6 text-[#F5A623]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">工业信息化</h3>
                  <p className="text-white/70">全流程可视化、可溯源</p>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed">
                壳子公司均已全面启动工业信息化，注塑及工模版块从投产、制程、到品控出货
                全流程均采用ERP输出，做到全流程的可视化、可溯源。
              </p>
            </div>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#F5A623] flex-shrink-0" />
                  <span className="text-white/90">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Equipment;
