import i1 from '../../../images/homePage/prod1.png'
import i2 from '../../../images/homePage/prod2.png'
import i3 from '../../../images/homePage/prod3.png'
import i4 from '../../../images/homePage/prod4.png'
import { GoChevronLeft, GoChevronRight } from "react-icons/go";

import './Product.scss'
import { useRef } from 'react';


export default function Product() {
  const list = [
    {name:'Luxurious Elixir Rough', price:'$ ' + 220 + '.00' , ml: 100 + 'ml', img: i1},
    {name:'The Golden Legacy',      price:'$ ' + 160 + '.00' , ml: 100 + 'ml', img: i2},
    {name:'Luxurious Elixir',       price:'$ ' + 250 + '.00' , ml: 100 + 'ml', img: i3},
    {name:'Luxurious Essence',      price:'$ ' + 260 + '.00' , ml: 100 + 'ml', img: i4}
  ]

  const box = useRef()

  let num = 20
  return (
    <div className='product'>
        <div className="container">
            <h2>Best selling products</h2>
            <div className="content">
                  <GoChevronLeft/>
                  <div className="box" ref={box}>
                    {
                      list.map((elem,index) => (
                        <div className="item" key={index}>
                          <img src={elem.img} alt="" />
                          <h3>{elem.name}</h3>
                          <div className="detal">
                            <span>{elem.price}</span>
                            <span>{elem.ml}</span>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                  <GoChevronRight/>
            </div>
        </div>
    </div>
  )
}
