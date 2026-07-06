import i1 from '../../../images/productsPage/specialPage.png'
import i2 from '../../../images/productsPage/goldenAngel.png'
import './Special.scss'

export default function Special() {
    const offers = [
    {
        id: 1,
        title: "Limited Time Offer: 20% OFF on Aqua Serenity Perfume!",
        name: "Aqua Serenity",
        subtitle: "Embrace the Tranquil Tides",
        description: "Immerse yourself in the calming embrace of Aqua Serenity, a captivating fragrance that evokes the essence of water.",
        image: i1,
        reversed: false    
    },
    {
        id: 2,
        title: "Limited Time Offer: 25% OFF on Golden Angel Perfume!",
        name: "Golden Angel",
        subtitle: "Unleash Your Divine Glow",
        description: "Indulge in the divine allure of Golden Angel, a fragrance that embodies celestial elegance and radiance.",
        image: i2,
        reversed: true      
    }
];
    return (
        <div className='special'>
            <h2>Special Offers</h2>
            {
                offers.map(elem => (
                    <div key={elem.id} className={`box ${elem.reversed ? 'reserved' : ''}`}>
                        <div className="img">
                            <img src={elem.image} alt="" />
                        </div>
                        <div className="content">
                            <h3>{elem.title}</h3>
                            <div className="item">
                                <p>{elem.name} <span>{elem.subtitle}</span></p>
                                <p className='text'>{elem.description}</p>
                            </div>
                            <button>Know More</button>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
