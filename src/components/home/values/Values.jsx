import i1 from '../../../images/homePage/valuesimg.png'
import './Values.scss'


export default function Values() {
  return (
    <div className='values'>
        <div className="container">
            <img src={i1} alt="" />
            <div className="content">
                <h2>Our Values</h2>
                <div className="item">
                    <p>At Local Face, our perfume retail store is built on a foundation of passion and authenticity. We believe in celebrating the individuality of every customer, providing a diverse collection of scents that resonate with their unique personality and style. Our dedicated team of fragrance enthusiasts is committed to creating a welcoming and inclusive environment, where connections are forged, and inspiration thrives. </p>
                    <p> Embracing sustainability and continuous learning, Local Face strives to be more than just a shopping destination; we are a community that inspires and empowers individuals on their fragrance journey.</p>
                </div>
            </div>
        </div>
    </div>
  )
}
