import React from 'react';

function Success({ onLogout }) {
  return (
    <div className="success-container">
      <h1>Giriş Başarılı! ✅</h1>
      <p>Sisteme başarıyla yönlendirildiniz.</p>
      <button onClick={onLogout}>Güvenli Çıkış Yap</button>
    </div>
  );
}


export default Success;