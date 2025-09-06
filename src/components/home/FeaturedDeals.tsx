// src/components/home/FeaturedDeals.tsx
import React from 'react';

interface DealCardProps {
  title: string;
  description: string;
  buttonText: string;
  gradient: string;
  onClick?: () => void;
}

const DealCard: React.FC<DealCardProps> = ({ title, description, buttonText, gradient, onClick }) => (
  <div 
    className={`${gradient} rounded-3xl p-10 text-white relative overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300 cursor-pointer`}
    onClick={onClick}
  >
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="opacity-90 mb-6">{description}</p>
    <button className="bg-white bg-opacity-20 border-2 border-white border-opacity-30 text-white px-6 py-3 rounded-full hover:bg-opacity-30 transition-all font-semibold">
      {buttonText}
    </button>
  </div>
);

const FeaturedDeals: React.FC = () => {
  const deals = [
    {
      title: "Hot Summer Deals",
      description: "Up to 40% off on premium pet foods. Limited time offer!",
      buttonText: "Shop Now",
      gradient: "bg-gradient-to-br from-orange-400 to-orange-600"
    },
    {
      title: "Spoil Your True Love",
      description: "Special treats and gourmet meals for your beloved pets.",
      buttonText: "Explore",
      gradient: "bg-gradient-to-br from-teal-400 to-teal-600"
    },
    {
      title: "New in This Year",
      description: "Discover our latest collection of nutritious pet foods.",
      buttonText: "Discover",
      gradient: "bg-gradient-to-br from-pink-400 to-pink-600"
    }
  ];

  return (
    <section className="bg-white py-16 px-5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-4xl font-bold text-gray-800 mb-4">
          Featured <span className="text-orange-500">Deals</span>
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Don't miss out on these amazing deals!
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {deals.map((deal, index) => (
            <div 
              key={index} 
              className={index === 2 ? "md:col-span-2 lg:col-span-1" : ""}
            >
              <DealCard
                title={deal.title}
                description={deal.description}
                buttonText={deal.buttonText}
                gradient={deal.gradient}
                onClick={() => console.log(`Clicked ${deal.title}`)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDeals;