import { BsChevronDown } from 'react-icons/bs'
import i1 from '../../../images/productsPage/sec1_1.png'
import i2 from '../../../images/productsPage/sec1_2.png'
import i3 from '../../../images/productsPage/sec1_3.png'
import i4 from '../../../images/productsPage/sec1_4.png'
import i5 from '../../../images/productsPage/sec1_5.png'
import i6 from '../../../images/productsPage/sec1_6.png'
import i7 from '../../../images/productsPage/sec1_7.png'
import i8 from '../../../images/productsPage/sec1_8.png'
import i9 from '../../../images/productsPage/sec1_9.png'
import i10 from '../../../images/productsPage/sec1_10.png'
import i11 from '../../../images/productsPage/sec1_11.png'
import i12 from '../../../images/productsPage/sec1_12.png'
import './BestSelling.scss'
import { FaChevronLeft, FaChevronRight, FaRegStar, FaStar } from 'react-icons/fa6'
import { FaStarHalfAlt } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'


export default function BestSelling() {

  const list = [
    { img: i1, title: 'Luxurious Elixir Rough', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaRegStar />], num: '(60)', price: '$220.00', ml: '100ml' },
    { img: i2, title: 'The Golden Legacy', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaRegStar />], num: '(103)', price: '$160.00', ml: '100ml' },
    { img: i3, title: 'Luxurious Elixir', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaStar />], num: '(90)', price: '$250.00', ml: '100ml', click: true },
    { img: i4, title: 'Luxurious Essence', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaRegStar />], num: '(212)', price: '$260.00', ml: '100ml' },
    { img: i5, title: 'Aurum Aura', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaRegStar />], num: '(103)', price: '$200.00', ml: '100ml' },
    { img: i6, title: 'Gleaming Gilt', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaRegStar />], num: '(103)', price: '$160.00', ml: '100ml' },
    { img: i7, title: 'Gilded Elixir Rough', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaRegStar />], num: '(103)', price: '$170.00', ml: '100ml' },
    { img: i8, title: 'Golden Luminary', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaRegStar />], num: '(103)', price: '$120.00', ml: '100ml' },
    { img: i9, title: 'Decadent Opal', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaStar />], num: '(40)', price: '$160.00', ml: '100ml' },
    { img: i10, title: 'Gilded Elixir', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaStar />], num: '(10)', price: '$200.00', ml: '100ml' },
    { img: i11, title: 'Glamourous Gilt', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaStarHalfAlt />], num: '(121)', price: '$160.00', ml: '100ml' },
    { img: i12, title: 'Luxury Enigma', raiting: [<FaStar />, <FaStar />, <FaStar />, <FaStar />, <FaStar />], num: '(103)', price: '$190.00', ml: '100ml' }
  ]

  return (
    <div className='bestSelling'>
      <div className="container">
        <span className='breadcrumb-active'>
          Home / Products
        </span>

        <h2>Best Selling Products</h2>
        <div className="filter">
          <ul>
            <li>Filter by</li>
            <li>Collections<BsChevronDown /></li>
            <li>Fragrance Families<BsChevronDown /></li>
            <li>Gender<BsChevronDown /></li>
            <li>Occasions<BsChevronDown /></li>
          </ul>

          <span>Sort by<BsChevronDown /></span>
        </div>

        <div className="content">
          {
            list.map((elem, index) => {
              const itemContent = (
                <>
                  <img src={elem.img} alt={elem.title} />
                  <h3>{elem.title}</h3>
                  <div className="raiting">
                    {
                      elem.raiting.map((star, starIndex) => (
                        <span key={starIndex}>{star}</span>
                      ))
                    }
                    <span className='span'>{elem.num}</span>
                  </div>
                  <div className="box">
                    <p>{elem.price}</p>
                    <span>{elem.ml}</span>
                  </div>
                </>
              )

              if(elem.click){
                return (
                  <NavLink to='/luxuriouselixir'>
                    <div className="item">
                      {itemContent}
                    </div>
                  </NavLink>
                )
              }

              return(
                <div className="item">{itemContent}</div>
              )
            })
          }
        </div>

        <div className="detal">
          <FaChevronLeft />
          <p>Page 1 of 4</p>
          <FaChevronRight />

        </div>
      </div>
    </div>
  )
}
