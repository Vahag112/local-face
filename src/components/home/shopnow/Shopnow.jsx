import i1 from '../../../images/homePage/bottleParfume.png'

import './Shopnow.scss'

export default function Shopnow() {
    return (
        <div className='shopNow'>
            <div className="container">
                <div className="item">
                <h2>
                    Elevate Your Spirit with <br /> Victory Scented Fragrances!
                </h2>
                <p>Shop now and embrace the sweet smell of victory <br /> with Local Face. </p>
                <button>Shop Now</button>
                </div>
                <img src={i1} alt="" />
            </div>
        </div>
    )
}
