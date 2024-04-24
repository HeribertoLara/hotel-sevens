import Image from "next/image";


const OfferFigure = ({ offer }) => {
    return (
      <figure>
        <Image src={hotelOffers.imageUrl} alt={hotelOffers.offerName} />
        <figcaption>
          <h3>{hotelOffers.offerName}</h3>
          <p>{hotelOffers.description}</p>
          <p>{hotelOffers.validity}</p>
          <p>{hotelOffers.discount}</p>
          <a href={hotelOffers.urlReserv}>Reservar Ahora</a>
        </figcaption>
      </figure>
    );
  };
  export default OfferFigure