import '../styles/Footer.css';
import { footerLinks } from '../contants';

const Footer = () => {
  return (
    <footer id='footer'>
      <div className='layout-wrapper f-container'>
        <div className="f-info">
          <p>More ways to shop: Find our official store or retailer near you. Or call +11 123456789</p>
        </div>
        <hr/>
        <div className="f-links">
          <p>Copyright © 2026 Alpha Inc. All rights reserved.</p>
          <ul className='f-list'>
            {footerLinks.map((link, index) =>
              <li className="f-link" key={index}>
                <a href={`#${link}`}>{link}</a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer