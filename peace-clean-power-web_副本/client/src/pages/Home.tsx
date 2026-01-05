import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Home as HomeIcon, Plug, Building2, Phone } from "lucide-react";
import { useState, useEffect } from "react";

/**
 * Peace Clean Power（平和新能）- 企业官网首页
 * 
 * 设计理念：现代科技极简主义
 * - 深绿色 (#1a5f3f) 代表自然与可持续
 * - 亮蓝色 (#0066ff) 代表技术创新
 * - 金色 (#ff9500) 代表能量与活力
 * - 非对称布局，充分留白，流畅动画
 */

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed w-full top-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md" : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#1a5f3f] to-[#0066ff] flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-[#1a5f3f] leading-none">Peace Clean Power</span>
              <span className="text-xs text-[#0066ff] font-semibold">平和新能</span>
            </div>
          </div>
          <div className="hidden md:flex gap-8">
            <a href="#solutions" className="text-gray-700 hover:text-[#1a5f3f] transition">
              解决方案
            </a>
            <a href="#about" className="text-gray-700 hover:text-[#1a5f3f] transition">
              关于我们
            </a>
            <a href="#contact" className="text-gray-700 hover:text-[#1a5f3f] transition">
              联系我们
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+8613564178518" className="hidden sm:flex items-center gap-2 text-[#1a5f3f] hover:text-[#0066ff] transition">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-semibold">(86) 13564178518</span>
            </a>
            <Button className="bg-[#1a5f3f] hover:bg-[#2d7a54] text-white">
              获取方案
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-0 relative overflow-hidden">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="space-y-6 animate-fade-in">
              <div className="inline-block px-4 py-2 bg-[#f0f9f7] rounded-full">
                <span className="text-[#1a5f3f] font-semibold text-sm">
                  🌱 可持续能源解决方案
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-[#1a5f3f] leading-tight">
                清洁能源
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1a5f3f] via-[#0066ff] to-[#ff9500]">
                  智能生活
                </span>
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                平和新能为您提供户用光伏储能、工商业光伏储能、充电桩等一站式新能源解决方案。让每个家庭和企业都能享受清洁、高效、可靠的能源。
              </p>
              <div className="flex gap-4 pt-4">
                <Button className="bg-[#1a5f3f] hover:bg-[#2d7a54] text-white px-8 py-6 text-base">
                  立即咨询 <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="border-[#1a5f3f] text-[#1a5f3f] hover:bg-[#f0f9f7] px-8 py-6 text-base"
                >
                  了解更多
                </Button>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative h-96 md:h-full">
              <img
                src="/images/hero-solar-storage.png"
                alt="户用光伏储能系统"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-20 bg-gradient-to-b from-[#f8f9fa] to-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#1a5f3f] mb-4">
              核心业务方案
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              我们提供三大核心新能源解决方案，满足不同场景的能源需求
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Solution 1: Residential Solar + Storage */}
            <div className="group bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 p-8 space-y-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#1a5f3f] to-[#2d7a54] flex items-center justify-center">
                <HomeIcon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#1a5f3f] mb-2">
                  户用光伏储能系统
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  高效太阳能电池板与智能储能电池的完美结合，为您的家庭提供24小时清洁能源，降低用电成本，实现能源独立。
                </p>
              </div>
              <div className="flex items-center text-[#0066ff] font-semibold hover:gap-2 transition-all">
                了解详情 <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>

            {/* Solution 2: Commercial Solar + Storage */}
            <div className="group bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 p-8 space-y-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#ff9500] to-[#ff7c00] flex items-center justify-center">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#1a5f3f] mb-2">
                  工商业光伏储能系统
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  为商业设施和工业园区提供大规模光伏储能解决方案。降低企业运营成本，提升能源独立性，助力企业绿色转型。
                </p>
              </div>
              <div className="flex items-center text-[#0066ff] font-semibold hover:gap-2 transition-all">
                了解详情 <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>

            {/* Solution 3: EV Charging Station */}
            <div className="group bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 p-8 space-y-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#0066ff] to-[#004db3] flex items-center justify-center">
                <Plug className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#1a5f3f] mb-2">
                  电动车充电桩
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  快速充电、智能管理、安全可靠的充电解决方案。支持家庭、商业和公共场所应用，助力电动出行时代。
                </p>
              </div>
              <div className="flex items-center text-[#0066ff] font-semibold hover:gap-2 transition-all">
                了解详情 <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Image */}
            <div className="relative h-96 md:h-full">
              <img
                src="/images/energy-flow-abstract.png"
                alt="能源流动"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>

            {/* Right: Features */}
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold text-[#1a5f3f]">
                为什么选择我们
              </h2>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#1a5f3f]">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1a5f3f] mb-2">
                      高效能源转换
                    </h3>
                    <p className="text-gray-600">
                      业界领先的能源转换效率，最大化您的能源利用率
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#0066ff]">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1a5f3f] mb-2">
                      智能管理系统
                    </h3>
                    <p className="text-gray-600">
                      实时监测、数据分析、远程控制，让能源管理更简单
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#ff9500]">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1a5f3f] mb-2">
                      可靠与安全
                    </h3>
                    <p className="text-gray-600">
                      多重安全保护机制，确保您的能源系统稳定运行
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-[#2d7a54]">
                      <Zap className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#1a5f3f] mb-2">
                      环保可持续
                    </h3>
                    <p className="text-gray-600">
                      零排放清洁能源，为地球的未来做出贡献
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#1a5f3f] to-[#0066ff] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff9500] rounded-full blur-3xl"></div>
        </div>
        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              准备好拥抱清洁能源了吗？
            </h2>
            <p className="text-lg text-white/90">
              联系我们的专家团队，获取定制化的新能源解决方案，开启您的绿色能源之旅
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-[#1a5f3f] hover:bg-gray-100 px-8 py-6 text-base font-semibold">
                立即咨询
              </Button>
              <a href="tel:+8613564178518" className="flex items-center justify-center">
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 py-6 text-base w-full"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  拨打电话
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a1a1a] text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#1a5f3f] to-[#0066ff] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-sm">Peace Clean Power</span>
                  <span className="text-xs text-[#0066ff]">平和新能</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                领先的新能源解决方案提供商
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">产品</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">户用光伏储能</a></li>
                <li><a href="#" className="hover:text-white transition">工商业光伏储能</a></li>
                <li><a href="#" className="hover:text-white transition">充电桩</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">公司</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">关于我们</a></li>
                <li><a href="#" className="hover:text-white transition">新闻资讯</a></li>
                <li><a href="#" className="hover:text-white transition">联系我们</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">联系方式</h4>
              <p className="text-sm text-gray-400">
                电话: (86) 13564178518
                <br />
                邮箱: info@peacecleanpower.com
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-sm text-gray-400">
              © 2024 Peace Clean Power（平和新能）. 保留所有权利。
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
