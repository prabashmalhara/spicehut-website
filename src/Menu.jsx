import React from 'react';
import './Menu.css';

const menuItems = [
  { name: 'Shawarma', price: '350/=' },
  { name: 'Club sandwich', price: '250/=' },
  { name: 'Club sandwich with cheese', price: '350/=' },
  { name: 'Pol rotti with sambal', price: '100/=' },
  { name: 'Pol rotti with mushrooms', price: '150/=' },
  { name: 'Masala Chai', price: '120/=' },
  { name: 'Plain tea', price: '50/=' }
];

function Menu() {
  return (
    <section className="menu-section">
      <h2 className="menu-title">Menu</h2>
      
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div key={index} className="menu-item">
            <span className="item-name">{item.name}</span>
            <span className="item-line"></span>
            <span className="item-price">{item.price} LKR</span>
          </div>
        ))}
      </div>
      
      <div className="delivery-info">
        <h3>🚚 SPECIAL DELIVERY OFFER! 🚚</h3>
        <p>Orders over Rs. 1000 = FREE Delivery!</p>
        <p>Orders under Rs. 1000 = Rs. 50 Delivery.</p>
      </div>

      <div className="contact-info">
        <p><strong>Contact us:</strong> 075 080 1231</p>
        <p className="address">Spice Hut Food Arcade, Angunawala, Kurunduwaththa Junction</p>
      </div>
    </section>
  );
}

export default Menu;
