


import React, { useEffect, useState } from "react";

export default function CardSection() {
  const [cardData, setCardData] = useState([]);

  useEffect(() => {
    fetch("Specialization.json")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((data) => setCardData(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="lg:grid lg:grid-cols-2 md:grid md:grid-cols-2 sm:grid sm:grid-cols-1 grid grid-cols-1 lg:gap-[32px] md:gap-8 sm:gap-4 gap-4 mt-[56px]">
      {cardData.map((card) => (
        <div key={card.id} className="bg-[#0A2342] p-[24px]  rounded-[8px]">
          <img src={card.image} className="w-full rounded-[12px]" alt={card.title} />
          <p className="text-[#D4AF37] text-[32px] mt-[32px]">{card.title}</p>
          <p className="text-white italic py-[8px_16px]">{card.subtitle}</p>
          <p className="text-white text-[18px]">{card.description}</p>
          <div className="text-white mt-4">
            <p className="text-lg font-semibold mb-2">Key Features:</p>
            <ul className="list-disc list-inside px-[18px] marker:text-[#fff]">
              {card.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
