import { useState } from "react";
import { login } from "../services/auth-service.js";
import "../style/modal-login.scss";

const LoginModal = ({ onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await login(email, password);
      onLoginSuccess(data.token);
    } catch (err) {
      setError("Email ou mot de passe incorrect");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Connexion</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error">{error}</p>}

          <div className="modal-actions">
            <button type="submit">Se connecter</button>
            <button type="button" onClick={onClose}>
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
