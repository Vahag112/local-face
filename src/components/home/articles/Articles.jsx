import i1 from '../../../images/homePage/articlesImg1.png'
import i2 from '../../../images/homePage/articlesImg2.png'
import i3 from '../../../images/homePage/articlesImg3.png'
import './Articles.scss'
import { GoChevronLeft, GoChevronRight } from 'react-icons/go'

export default function Articles() {

    const list = [
        { img: i1, title: 'The Soothing Symphony of Lavender Perfumes: Unlocking the Secrets of a Fragrant Elixir', text: 'Lavender, with its enchanting aroma and rich history, has been cherished for centuries as a symbol of relaxation, healing, and timeless beauty. In the world of perfumery, lavender plays a key role in creating captivating fragrances loved by many.' },
        { img: i2, title: 'The Art of Curating a Luxury Perfume Collection: A Symphony of Scents and Stories', text: "A luxury perfume collection is not just an assortment of fragrances; it is a reflection of one's taste, personality, and experiences. Each bottle holds a unique olfactory journey, crafted with the finest ingredients and artistic mastery." },
        { img: i3, title: 'The Timeless Elegance of Rose Perfumes: Unveiling the Queen of Flowers in Fragrance', text: 'Rose, often referred to as the "Queen of Flowers," has held a special place in human culture and history for centuries. Beyond its captivating beauty, this iconic bloom has also inspired perfumers to create some of the most timeless and exquisite fragrances in the world.' },
    ]

    return (
        <div className='articles'>
            <div className="container">
                <h2>Latest Articles</h2>
                <div className="content">
                    <GoChevronLeft />
                    <div className="box">
                        {
                            list.map((elem, index) => (
                                <div className="item" key={index}>
                                    <img src={elem.img} alt="" />
                                    <div className="detal">
                                        <h3>{elem.title}</h3>
                                        <p>{elem.text}</p>
                                    </div>
                                    <button>Read More</button>

                                </div>
                            ))
                        }
                    </div>
                    <GoChevronRight />
                </div>
            </div>
        </div>
    )
}
