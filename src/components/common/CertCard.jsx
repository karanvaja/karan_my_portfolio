import React from 'react';

const CertCard = ({ title, issuer, date, verified, icon }) => {
  return (
    <div className="cert-item">
      <i className={`fas ${icon}`}></i>
      <div className="cert-info">
        <h5>{title}</h5>
        <small>
          {issuer} · {date}
          {verified && <span className="verified"> ✔ Verified</span>}
        </small>
      </div>
    </div>
  );
};

export default CertCard;