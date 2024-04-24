import hotelOffers from "./HotelOffers";
import OfferFigure from "./OfferFigure";

import { useState } from 'react';


const TabsComponent = () => {
  const [activeTab, setActiveTab] = useState(hotelOffers[0].hotelName);

  return (
    <div>
      {/* Renderiza las pestañas */}
      <nav>
        {hotelOffers.map((hotel) => (
          <button
            key={hotel.hotelName}
            onClick={() => setActiveTab(hotel.hotelName)}
            className={activeTab === hotel.hotelName ? 'active' : ''}
          >
            {hotel.hotelName}
          </button>
        ))}
      </nav>

      {/* Renderiza el contenido de la pestaña activa */}
      <div>
        {hotelOffers
          .filter((hotel) => hotel.hotelName === activeTab)
          .flatMap((hotel) => hotel.offers)
          .map((offer, index) => (
            <OfferFigure key={index} offer={offer} />
          ))}
      </div>
    </div>
  );
};

export default TabsComponent;
