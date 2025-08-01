import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Plus, Minus, ShoppingCart } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
  isSpicy?: boolean;
}

const Menu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState<{[key: number]: number}>({});

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'appetizers', name: 'Appetizers' },
    { id: 'mains', name: 'Main Courses' },
    { id: 'desserts', name: 'Desserts' },
    { id: 'beverages', name: 'Beverages' }
  ];

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: 'Truffle Arancini',
      description: 'Crispy risotto balls filled with truffle and parmesan, served with aioli',
      price: 18,
      category: 'appetizers',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.8,
      isVegetarian: true
    },
    {
      id: 2,
      name: 'Seared Scallops',
      description: 'Pan-seared scallops with cauliflower puree and pancetta crisps',
      price: 24,
      category: 'appetizers',
      image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.9
    },
    {
      id: 3,
      name: 'Wagyu Beef Tenderloin',
      description: 'Premium wagyu beef with roasted vegetables and red wine reduction',
      price: 85,
      category: 'mains',
      image: 'https://images.pexels.com/photos/361184/asparagus-steak-veal-steak-veal-361184.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 5.0
    },
    {
      id: 4,
      name: 'Lobster Thermidor',
      description: 'Fresh lobster in a rich cognac cream sauce, gratinated with cheese',
      price: 68,
      category: 'mains',
      image: 'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.7
    },
    {
      id: 5,
      name: 'Chocolate Soufflé',
      description: 'Warm chocolate soufflé with vanilla ice cream and berry coulis',
      price: 16,
      category: 'desserts',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.9,
      isVegetarian: true
    },
    {
      id: 6,
      name: 'Tiramisu',
      description: 'Classic Italian tiramisu with espresso-soaked ladyfingers',
      price: 14,
      category: 'desserts',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.6,
      isVegetarian: true
    },
    {
      id: 7,
      name: 'Vintage Wine Selection',
      description: 'Curated selection of premium wines from our sommelier',
      price: 25,
      category: 'beverages',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.8
    },
    {
      id: 8,
      name: 'Craft Cocktails',
      description: 'Handcrafted cocktails made with premium spirits and fresh ingredients',
      price: 16,
      category: 'beverages',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.7
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const addToCart = (itemId: number) => {
    setCart(prev => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1
    }));
  };

  const removeFromCart = (itemId: number) => {
    setCart(prev => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 0) - 1, 0)
    }));
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((sum, count) => sum + count, 0);
  };

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((sum, [itemId, count]) => {
      const item = menuItems.find(item => item.id === parseInt(itemId));
      return sum + (item ? item.price * count : 0);
    }, 0);
  };

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            Our Menu
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our carefully crafted dishes, made with the finest ingredients and prepared by our award-winning chefs.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-amber-50 border border-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Cart Summary */}
        {getTotalItems() > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-32 right-4 bg-amber-600 text-white p-4 rounded-lg shadow-lg z-40"
          >
            <div className="flex items-center space-x-2">
              <ShoppingCart className="h-5 w-5" />
              <span className="font-semibold">
                {getTotalItems()} items - ${getTotalPrice()}
              </span>
            </div>
          </motion.div>
        )}

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative">
                <img 
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 flex space-x-2">
                  {item.isVegetarian && (
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      Vegetarian
                    </span>
                  )}
                  {item.isGlutenFree && (
                    <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                      Gluten Free
                    </span>
                  )}
                  {item.isSpicy && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      Spicy
                    </span>
                  )}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-xl text-gray-900">{item.name}</h3>
                  <span className="text-amber-600 font-bold text-xl">${item.price}</span>
                </div>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-4 w-4 ${
                          i < Math.floor(item.rating) 
                            ? 'text-amber-400 fill-current' 
                            : 'text-gray-300'
                        }`} 
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 text-sm ml-2">({item.rating})</span>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">{item.description}</p>
                
                <div className="flex items-center justify-between">
                  {cart[item.id] > 0 ? (
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="font-semibold text-lg">{cart[item.id]}</span>
                      <button
                        onClick={() => addToCart(item.id)}
                        className="w-8 h-8 bg-amber-600 text-white rounded-full flex items-center justify-center hover:bg-amber-700 transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(item.id)}
                      className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full font-medium transition-colors duration-200 flex items-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add to Order</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Summary */}
        {getTotalItems() > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-16 bg-amber-50 rounded-xl p-8"
          >
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6">
              {Object.entries(cart).filter(([_, count]) => count > 0).map(([itemId, count]) => {
                const item = menuItems.find(item => item.id === parseInt(itemId));
                if (!item) return null;
                return (
                  <div key={itemId} className="flex justify-between items-center">
                    <div>
                      <span className="font-medium">{item.name}</span>
                      <span className="text-gray-600 ml-2">x{count}</span>
                    </div>
                    <span className="font-semibold">${item.price * count}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-amber-200 pt-4 flex justify-between items-center">
              <span className="text-xl font-bold">Total: ${getTotalPrice()}</span>
              <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-200">
                Proceed to Checkout
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Menu;