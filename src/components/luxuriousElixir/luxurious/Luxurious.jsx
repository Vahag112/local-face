import { FaStar } from 'react-icons/fa6'
import i1 from '../../../images/luxuriousPage/luxuriousImg.png'
import './Luxurious.scss'


export default function Luxurious() {
    const list = {
        title:'Luxurious Elixir',
        desc: 'Step into a world of unparalleled opulence with Luxurious Elixir, an exquisite fragrance that weaves an enchanting symphony of gold and luxury. This gilded elixir is a celebration of sophistication, crafted with the finest essences and imbued with the allure of precious golden hues.',
        raiting: [<FaStar />,<FaStar />,<FaStar />,<FaStar />,<FaStar />] + ' (90) ',
        images
    }

    return (
        <div className='luxurious'>
            <div className="container">
                <span className='breadcrumb-active'>
                    Home / Products
                </span>
                <div className="content">
                    <img src={i1} alt="" />

                    <div className="box">
                       
                        
                    </div>
                </div>

            </div>
        </div>
    )
}
