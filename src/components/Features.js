import React from 'react'
import servce1 from '../assets/images/services1.svg'
import servce2 from '../assets/images/services2.svg'
import servce3 from '../assets/images/services3.svg'
import servce4 from '../assets/images/services4.svg'


const Features = () => {
  return (
    <div className=' mt-5' style={{background: '#F2E1D9', padding: '70px'}}>
      <div className=" container  d-flex justify-content-between">
        <div className="services">
            <img src={servce1} alt="" />
            <h3>Fast Delivery</h3>
            <p>Fast, free delivery on all orders!</p>
        </div>

        <div className="services">
            <img src={servce2} alt="" />
            <h3>Secure Payment</h3>
            <p>Shop safely with secure payment options.</p>
        </div>

        <div className="services">
            <img src={servce3} alt="" />
            <h3>Money Back Guarantee</h3>
            <p>Guaranteed satisfaction or your money back.</p>
        </div>

        <div className="services">
            <img src={servce4} alt="" />
            <h3>Online Support</h3>
            <p>24/7 support—here whenever you need us.</p>
        </div>
      </div>
    </div>
  )
}

export default Features
