import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Clock, Heart, ChefHat, Star } from 'lucide-react';

const About: React.FC = () => {
  const achievements = [
    { icon: Award, title: 'Michelin Recommended', description: '2019 - Present' },
    { icon: Star, title: 'AAA Four Diamond', description: '2018 - Present' },
    { icon: Users, title: '50,000+ Happy Guests', description: 'Since 1995' },
    { icon: Heart, title: 'Community Choice Award', description: '2020, 2021, 2022' }
  ];

  const chefs = [
    {
      name: 'Chef Marco Antonelli',
      position: 'Executive Chef',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
      bio: 'With over 20 years of experience in Michelin-starred restaurants across Europe, Chef Marco brings authentic Italian techniques with modern innovation.'
    },
    {
      name: 'Chef Sarah Chen',
      position: 'Pastry Chef',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
      bio: 'Award-winning pastry chef specializing in contemporary desserts that blend traditional French techniques with Asian influences.'
    },
    {
      name: 'Chef David Rodriguez',
      position: 'Sous Chef',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&dpr=2',
      bio: 'Passionate about farm-to-table cuisine, Chef David ensures every ingredient meets our highest standards of quality and sustainability.'
    }
  ];

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-amber-600 to-amber-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-playfair text-4xl md:text-6xl font-bold mb-6"
          >
            Our Story
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            A legacy of culinary excellence spanning nearly three decades
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-6">
                The Beginning
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Bella Vista was born from a simple dream: to create a dining experience that celebrates the artistry of fine cuisine while fostering genuine human connections. Founded in 1995 by the Antonelli family, our restaurant began as a small trattoria with big ambitions.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                What started as a family passion project has evolved into one of the city's most celebrated fine dining destinations. Our commitment to excellence, from sourcing the finest ingredients to providing impeccable service, has remained unwavering throughout our journey.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, Bella Vista stands as a testament to the power of dedication, creativity, and the belief that every meal should be a memorable experience.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img 
                src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
                alt="Restaurant History"
                className="rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-600">29</div>
                  <div className="text-gray-600">Years of Excellence</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-4">
              Our Achievements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Recognition and awards that reflect our commitment to culinary excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-6 bg-white rounded-xl shadow-lg"
                >
                  <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-amber-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 text-gray-900">{achievement.title}</h3>
                  <p className="text-gray-600">{achievement.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-6">
              Our Philosophy
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              At Bella Vista, we believe that dining is more than just eating—it's about creating moments, celebrating life, and bringing people together. Our philosophy centers on three core principles that guide everything we do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center p-8 bg-white rounded-xl shadow-lg"
            >
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ChefHat className="h-10 w-10 text-amber-600" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Culinary Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                We source only the finest ingredients and employ time-honored techniques alongside innovative approaches to create dishes that surprise and delight.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center p-8 bg-white rounded-xl shadow-lg"
            >
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-amber-600" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Genuine Hospitality</h3>
              <p className="text-gray-600 leading-relaxed">
                Every guest is treated like family. Our team is dedicated to providing warm, attentive service that makes every visit feel special and memorable.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center p-8 bg-white rounded-xl shadow-lg"
            >
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="h-10 w-10 text-amber-600" />
              </div>
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-4">Timeless Elegance</h3>
              <p className="text-gray-600 leading-relaxed">
                Our atmosphere blends classic sophistication with contemporary comfort, creating an environment where special moments naturally unfold.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chef Team Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-4xl font-bold mb-4">
              Meet Our Culinary Team
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The talented chefs who bring passion, creativity, and expertise to every dish
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chefs.map((chef, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <img 
                  src={chef.image}
                  alt={chef.name}
                  className="w-48 h-48 rounded-full object-cover mx-auto mb-6 border-4 border-amber-600"
                />
                <h3 className="font-playfair text-2xl font-bold mb-2">{chef.name}</h3>
                <p className="text-amber-400 font-semibold mb-4">{chef.position}</p>
                <p className="text-gray-300 leading-relaxed">{chef.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-4xl font-bold text-gray-900 mb-12">
            Our Commitment
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-3 text-gray-900">Sustainability</h3>
              <p className="text-gray-600">Supporting local farmers and sustainable practices in everything we do.</p>
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-3 text-gray-900">Quality</h3>
              <p className="text-gray-600">Never compromising on the quality of ingredients or preparation.</p>
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-3 text-gray-900">Innovation</h3>
              <p className="text-gray-600">Continuously evolving our menu while respecting culinary traditions.</p>
            </div>
            <div className="p-6">
              <h3 className="font-semibold text-lg mb-3 text-gray-900">Community</h3>
              <p className="text-gray-600">Being an active and positive presence in our local community.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;