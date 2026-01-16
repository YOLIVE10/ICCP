"use client";

import { useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

/* =======================
   COMPONENTE DISCIPULADO
======================= */

export default function Discipulado() {
  const [correo, setCorreo] = useState("");
  const [usuario, setUsuario] = useState<any>(null);
  const [cargando, setCargando] = useState(false);
  const [mostrarPago, setMostrarPago] = useState(false);

  const STRIPE_LINK =
    "https://buy.stripe.com/test_28E6oI5CzgNB3QmfES6c000";

  /* =======================
     BUSCAR USUARIO
  ======================= */

  const buscarUsuario = async () => {
    if (!correo) {
      alert("Debes ingresar el correo con el que te registraste");
      return;
    }

    setCargando(true);

    try {
      const q = query(
        collection(db, "users"),
        where("correo", "==", correo)
      );

      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        alert("No se encontró ningún usuario con ese correo");
        setCargando(false);
        return;
      }

      const data = snapshot.docs[0].data();
      setUsuario(data);
      setCargando(false);

    } catch (error) {
      console.error(error);
      alert("Error al buscar el usuario");
      setCargando(false);
    }
  };

  /* =======================
     ABRIR DISCIPULADO
  ======================= */

  const abrirDiscipulado = (nivel: number) => {
    if (!usuario) return;

    if (nivel > usuario.nivelDiscipulado) {
      setMostrarPago(true);
      return;
    }

    alert(`Entrando al Discipulado ${nivel}`);
  };

  /* =======================
     PAGAR
  ======================= */

  const pagarDiscipulado = () => {
    window.open(STRIPE_LINK, "_blank", "noopener,noreferrer");
    setMostrarPago(false);
  };

  /* =======================
     RENDER
  ======================= */

  return (
    <div style={container}>
      <div style={card}>

        {!usuario && (
          <>
            <h2 style={{ textAlign: "center" }}>
              DISCIPULADO ICCP-GUAYABAL
            </h2>

            <input
              type="email"
              placeholder="Correo con el que te registraste"
              value={correo}
              onChange={e => setCorreo(e.target.value)}
              style={inputStyle}
            />

            <button onClick={buscarUsuario} style={btnStyle}>
              {cargando ? "Buscando..." : "Ingresar"}
            </button>
          </>
        )}

        {usuario && (
          <>
            <h3 style={{ textAlign: "center" }}>
              Bienvenido, {usuario.nombre}
            </h3>

            {[1, 2, 3, 4, 5, 6].map(nivel => (
              <div
                key={nivel}
                onClick={() => abrirDiscipulado(nivel)}
                style={{
                  ...box,
                  opacity: nivel > usuario.nivelDiscipulado ? 0.5 : 1
                }}
              >
                <span>Discipulado {nivel}</span>
                <span>
                  {nivel > usuario.nivelDiscipulado ? "🔒" : "➡️"}
                </span>
              </div>
            ))}
          </>
        )}

        {/* MODAL DE PAGO */}
        {mostrarPago && (
          <div style={modal}>
            <div style={modalCard}>
              <h3>Acceso al Discipulado</h3>
              <p>
                Este discipulado tiene un costo de <b>10 USD</b>.
              </p>

              <button style={btnStyle} onClick={pagarDiscipulado}>
                💳 Pagar ahora
              </button>

              <button
                style={{ ...btnStyle, background: "#999" }}
                onClick={() => setMostrarPago(false)}
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/* =======================
   ESTILOS
======================= */

const container = {
  minHeight: "100vh",
  background: "#0f172a",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const card = {
  background: "white",
  padding: 30,
  borderRadius: 15,
  width: "100%",
  maxWidth: 420,
  boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
};

const inputStyle = {
  width: "100%",
  padding: 12,
  borderRadius: 8,
  border: "1px solid #ccc",
  marginBottom: 10
};

const btnStyle = {
  width: "100%",
  background: "#0f172a",
  color: "white",
  padding: 12,
  border: "none",
  borderRadius: 8,
  fontSize: 16,
  cursor: "pointer",
  marginBottom: 10
};

const box = {
  display: "flex",
  justifyContent: "space-between",
  padding: 15,
  border: "1px solid #ccc",
  borderRadius: 10,
  marginBottom: 10,
  cursor: "pointer"
};

const modal = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const modalCard = {
  background: "white",
  padding: 25,
  borderRadius: 12,
  width: "90%",
  maxWidth: 360,
  textAlign: "center" as const
};

