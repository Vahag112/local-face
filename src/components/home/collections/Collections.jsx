import i1 from '../../../images/homePage/collect1.png'
import i2 from '../../../images/homePage/collect2.png'
import i3 from '../../../images/homePage/collect3.png'
import i4 from '../../../images/homePage/collect4.png'
import i5 from '../../../images/homePage/collect5.png'
import i6 from '../../../images/homePage/collect6.png'
import i7 from '../../../images/homePage/collect7.png'
import './Collections.scss'

export default function Collections() {
  const list = {
    box1: [
      { img: i1, title: 'Designer Delights Collection' },
      { img: i2, title: 'Travel Essentials Collection' }
    ],
    box2: [
      { img: i3, title: 'Special Occasions Collection' },
      { img: i4, title: 'Seasonal Sensations Collection' }
    ],
    box3: [
      { img: i5, title: 'Vintage Treasures Collection' },
      { img: i6, title: 'Limited Edition Treasures' },
      { img: i7, title: 'Modern Classics Collection' }
    ]
  }


  return (
    <div className='collections'>
      <div className="container">
        <h2>Our Collections</h2>
        <div className="content">
          <div className="box">
            {
              list.box1.map((elem, index) => (
                <div className="item" key={index}>
                  <img src={elem.img} alt="" />

                  <span>{elem.title}</span>
                </div>
              ))
            }
          </div>
          <div className="box">
            {
              list.box2.map((elem, index) => (
                <div className="item" key={index}>
                  <img src={elem.img} alt="" />
                  <span>{elem.title}</span>
                </div>
              ))
            }
          </div>
          <div className="box">
            {
              list.box3.map((elem, index) => (
                <div className="item" key={index}>
                  <img src={elem.img} alt="" />
                  <span>{elem.title}</span>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  )
}
