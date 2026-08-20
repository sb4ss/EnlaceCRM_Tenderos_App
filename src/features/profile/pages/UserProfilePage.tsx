import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../core/auth/AuthContext';
import { useCreditData } from '../../../core/context/CreditContext';
import './UserProfilePage.css';

export const UserProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { userPhone, setUserPhone } = useCreditData();
  
  const [isEditingUserPhone, setIsEditingUserPhone] = useState(false);
  const [userPhoneInput, setUserPhoneInput] = useState(userPhone);

  const handleSaveUserPhone = () => {
    setUserPhone(userPhoneInput);
    localStorage.setItem('telefonoUsuario', userPhoneInput);
    setIsEditingUserPhone(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="mobile-app-wrapper">
      <div className="mobile-app-container">
        <div className="flow-inner-layout animate-slide-up">
          <div className="flow-header">
            <button className="back-arrow-btn" onClick={() => navigate('/dashboard')}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" width="20" height="20">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
              </svg>
            </button>
            <div className="flow-header-titles">
              <span>Mi Perfil</span>
            </div>
          </div>

          <div className="flow-content-area">
            <div className="card shadow-card profile-details-card">
              
              <div className="profile-avatar-circle">
                <span>{user?.name ? user.name.charAt(0).toUpperCase() : 'L'}</span>
              </div>

              <h3 className="profile-heading-name">{user?.name || 'Laura Martinez'}</h3>
              <span className="profile-role-tag">TENDERA ACTIVA</span>

              <div className="profile-fields-list mt-4">
                <div className="profile-field-row">
                  <span>Cédula de Cliente:</span>
                  <strong>1.098.765.432</strong>
                </div>
                
                <div className="profile-field-row-interactive">
                  <div className="field-info-left">
                    <span>Teléfono de contacto:</span>
                    {isEditingUserPhone ? (
                      <input
                        type="text"
                        className="profile-inline-input"
                        value={userPhoneInput}
                        onChange={(e) => setUserPhoneInput(e.target.value)}
                      />
                    ) : (
                      <strong>+57 {userPhone}</strong>
                    )}
                  </div>
                  {isEditingUserPhone ? (
                    <button className="btn btn-save-small" onClick={handleSaveUserPhone}>Ok</button>
                  ) : (
                    <button className="btn-edit-link" onClick={() => { setUserPhoneInput(userPhone); setIsEditingUserPhone(true); }}>Editar</button>
                  )}
                </div>

                <div className="profile-field-row">
                  <span>Correo electrónico:</span>
                  <strong>laura.martinez@email.com</strong>
                </div>

                <div className="profile-field-row">
                  <span>Comercio:</span>
                  <strong>Tienda de Abarrotes "La Bonita"</strong>
                </div>

                <div className="profile-field-row">
                  <span>Dirección:</span>
                  <strong>Calle 5 # 34-12, Cali</strong>
                </div>

                <div className="profile-field-row">
                  <span>Estado financiero:</span>
                  <strong className="text-green">Al día</strong>
                </div>
              </div>

              <button className="btn btn-logout-danger mt-5" onClick={handleLogout}>
                Cerrar Sesión
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
