import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer style={{background: '#222', padding: '30px 0'}}>
        <div className="container">
            <div className="row p-2">
                <div className="col-4 footer_content">
                    <ul>
                        <li><h4 className="mb-4">Customer Service</h4></li>
                        <li><Link to="">FAQs</Link></li>
                        <li><Link to="">Shipping & Delivery</Link></li>
                        <li><Link to="">Returns & Refunds</Link></li>
                        <li><Link to="">Case Studies</Link></li>
                        <li><Link to="">Contact Us</Link></li>
                    </ul>
                </div>
    
                <div className="col-4 footer_content">
                    <ul>
                        <li><h4 className="mb-4">Shop</h4></li>
                        <li><Link to="">Home</Link></li>
                        <li><Link to="">Office</Link></li>
                        <li><Link to="">Outdoors</Link></li>
                        <li><Link to="">Accessories</Link></li>
                    </ul>
                </div>

                <div className="col-4 footer_content">
                    <ul>
                        <li><h4 className="mb-4">Contact Us</h4></li>
                        <li>
                            <a href="/"><i className="fa-brands fa-facebook-f pe-2"></i></a>
                            <a href="/"><i className="fa-brands fa-x-twitter pe-2"></i></a>
                            <a href="/"><i className="fa-brands fa-instagram pe-2"></i></a>
                            <a href="/"><i className="fa-brands fa-behance pe-2"></i></a>
                        </li>
                        <li>+234 816-842-3713 </li>
                        <li>FurnitureHub@gmal.com</li>
                    </ul>
                </div>
            </div>

            <div className="divider"></div>

            <div className="mt-4 copyright">
                <p>Copyright © 2024 Furniture Hub. All rights reserved.</p>
                <span>Designed with care for your home.</span>
            </div>
            
        </div>
        
    </footer>
  )
}

export default Footer
