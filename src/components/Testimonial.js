import React from 'react';
import '../styles/testimonials.css';

function Testimonio(props) {
    const { image, country, name, role, company, description } = props;
    return (
        <div className='testimonial-container'>
            <img className="testimonial-image" src={require('../images/'+image)} alt="Emma's Photo" />
            <div className='testimonial-text'>
                <p className='testimonial-name'><strong>{name}</strong> in {country}</p>
                <p className='testimonial-role'>{role} at <strong>{company}</strong></p>
                <p className='testimonial-description'>"{description}"</p>
            </div>
        </div>
    );
}

export default Testimonio;
