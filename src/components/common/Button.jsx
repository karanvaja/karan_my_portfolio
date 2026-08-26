import React from 'react';

const Button = ({ text, icon, primary, onClick, href, download, type = 'button' }) => {
  const className = primary ? 'btn-primary' : 'btn-outline-light';
  
  // If download prop is provided, render as anchor tag
  if (download) {
    return (
      <a href={href} download={download} className={className}>
        {icon && <i className={`fas ${icon}`}></i>}
        {text}
      </a>
    );
  }
  
  // If href is provided, render as anchor tag
  if (href && !download) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {icon && <i className={`fas ${icon}`}></i>}
        {text}
      </a>
    );
  }

  // Otherwise render as button
  return (
    <button className={className} onClick={onClick} type={type}>
      {icon && <i className={`fas ${icon}`}></i>}
      {text}
    </button>
  );
};

export default Button;