import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { productsAPI, staticData } from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await productsAPI.getAll({ limit: 6 });
      setProducts(response.data.products || []);
    } catch (error) {
      console.log('Using static data');
      setProducts(staticData.products);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
                Технологии{' '}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  будущего
                </span>{' '}
                уже здесь
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Откройте мир инноваций с DigitalCORP - лучшая электроника по доступным ценам
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/catalog"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105 text-center"
                >
                  Каталог товаров
                </Link>
                <button className="border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white px-8 py-4 rounded-xl font-semibold transition-all">
                  Узнать больше
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative h-[500px] flex items-center justify-center"
            >
              {/* Floating Cards with 3D Effect */}
              <div className="relative w-full h-full">
                {[
                  { 
                    name: 'iPhone 15 Pro', 
                    img: '/images/iPhone 15 Pro.jpg', 
                    price: '99 999 ₽',
                    position: 'top-10 left-10 rotate-[-12deg]',
                    delay: 0.5,
                    gradient: 'from-blue-500 to-purple-600'
                  },
                  { 
                    name: 'MacBook Air M2', 
                    img: '/images/MacBook Air M2.jpg', 
                    price: '129 999 ₽',
                    position: 'top-20 right-8 rotate-[8deg]',
                    delay: 0.7,
                    gradient: 'from-purple-500 to-pink-600'
                  },
                  { 
                    name: 'AirPods Pro 2', 
                    img: '/images/AirPods Pro 2.jpg', 
                    price: '24 999 ₽',
                    position: 'bottom-16 left-16 rotate-[15deg]',
                    delay: 0.9,
                    gradient: 'from-green-500 to-blue-600'
                  },
                  { 
                    name: 'Sony WH-1000XM5', 
                    img: '/images/Sony WH-1000XM5.jpg', 
                    price: '34 999 ₽',
                    position: 'bottom-8 right-12 rotate-[-8deg]',
                    delay: 1.1,
                    gradient: 'from-orange-500 to-red-600'
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 100, rotateY: -90 }}
                    animate={{ 
                      opacity: 1, 
                      y: 0, 
                      rotateY: 0,
                      rotateX: [0, 5, 0],
                      rotateZ: [0, 2, 0]
                    }}
                    transition={{ 
                      delay: item.delay,
                      duration: 0.8,
                      type: "spring",
                      stiffness: 100
                    }}
                    whileHover={{ 
                      scale: 1.1, 
                      rotateY: 15,
                      rotateX: 10,
                      z: 50,
                      transition: { duration: 0.3 }
                    }}
                    className={`absolute ${item.position} cursor-pointer group`}
                    style={{ transformStyle: 'preserve-3d' }}
                    onClick={() => window.location.href = '/catalog'}
                  >
                    <div className="relative">
                      {/* Glow Effect */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300`}></div>
                      
                      {/* Card */}
                      <div className="relative bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/20 w-64 h-80">
                        {/* Product Image */}
                        <div className="relative mb-4 h-40 flex items-center justify-center">
                          <img 
                            src={item.img} 
                            alt={item.name} 
                            className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-110 transition-transform duration-300" 
                          />
                          
                          {/* Floating Badge */}
                          <div className="absolute -top-2 -right-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                            ХИТ
                          </div>
                        </div>
                        
                        {/* Product Info */}
                        <div className="text-center">
                          <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-sm leading-tight">
                            {item.name}
                          </h3>
                          <div className={`text-xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}>
                            {item.price}
                          </div>
                        </div>
                        
                        {/* Hover Button */}
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
                        >
                          <button className={`w-full bg-gradient-to-r ${item.gradient} text-white py-2 rounded-xl font-semibold text-sm shadow-lg hover:shadow-xl transition-shadow`}>
                            Подробнее
                          </button>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {/* Central Floating Element */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    rotateY: [0, 360]
                  }}
                  transition={{ 
                    delay: 1.3,
                    duration: 2,
                    rotateY: { duration: 20, repeat: Infinity, ease: "linear" }
                  }}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl"
                >
                  <div className="text-white text-4xl font-bold">DC</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Популярные товары
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Лучшие предложения для вас
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-6 animate-pulse">
                  <div className="w-full h-48 bg-gray-200 dark:bg-gray-700 rounded-xl mb-4"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/catalog"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold transition-all transform hover:scale-105"
            >
              Смотреть все товары
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🚚', title: 'Бесплатная доставка', desc: 'Быстрая доставка по всему городу' },
              { icon: '🔒', title: 'Гарантия 2 года', desc: 'Расширенная гарантия на всю технику' },
              { icon: '💳', title: 'Рассрочка 0%', desc: 'Удобная рассрочка без переплат' },
              { icon: '📞', title: 'Поддержка 24/7', desc: 'Круглосуточная техническая поддержка' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;