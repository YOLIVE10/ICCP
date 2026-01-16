"use client";

import { useState } from "react";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../firebase/config";

/* =======================
   CONSTANTES
======================= */

const PAISES = [
  { nombre: "Colombia", prefijo: "+57" },
  { nombre: "México", prefijo: "+52" },
  { nombre: "Argentina", prefijo: "+54" },
  { nombre: "España", prefijo: "+34" },
  { nombre: "Estados Unidos", prefijo: "+1" },
  { nombre: "Perú", prefijo: "+51" },
  { nombre: "Chile", prefijo: "+56" },
  { nombre: "Israel", prefijo: "+972" },
  { nombre: "Italia", prefijo: "+39" },
  { nombre: "Francia", prefijo: "+33" }
];

const TEXTOS: any = {
  es:{registro:"REGISTRO ICCP-GUAYABAL",discipulado:"DISCIPULADO ICCP-GUAYABAL",guardar:"Guardar Registro",cancelar:"Cancelar"},
  en:{registro:"ICCP-GUAYABAL REGISTER",discipulado:"ICCP-GUAYABAL DISCIPLESHIP",guardar:"Save",cancelar:"Cancel"},
  fr:{registro:"INSCRIPTION ICCP-GUAYABAL",discipulado:"DISCIPULAT ICCP-GUAYABAL",guardar:"Enregistrer",cancelar:"Annuler"},
  it:{registro:"REGISTRAZIONE ICCP-GUAYABAL",discipulado:"DISCEPOLATO ICCP-GUAYABAL",guardar:"Salva",cancelar:"Annulla"},
  he:{registro:"הרשמה ICCP-GUAYABAL",discipulado:"תלמידות ICCP-GUAYABAL",guardar:"שמור",cancelar:"בטל"}
};

/* =======================
   COMPONENTE
======================= */

export default function Register() {

  const [idioma, setIdioma] = useState("es");
  const t = TEXTOS[idioma];

  const [vista, setVista] = useState<"menu"|"registro"|"discipulado">("menu");

  const [form, setForm] = useState({
    nombre:"",
    correo:"",
    pais:"Colombia",
    prefijo:"+57",
    whatsapp:"",
    fechaNacimiento:"",
    sexo:"",
    esNuevo:"",
    estadoEspiritual:"",
    proceso:"",
    seguimientoClave:"",
    identidadIglesia:"",

    nivelDiscipulado:1,
    discipulado_1:"aprobado",
    discipulado_2:"bloqueado",
    discipulado_3:"bloqueado",
    discipulado_4:"bloqueado",
    discipulado_5:"bloqueado",
    discipulado_6:"bloqueado"
  });

  /* =======================
     HANDLERS
  ======================= */

  const handleChange = (e:any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePais = (e:any) => {
    const p = PAISES.find(x => x.nombre === e.target.value);
    if (p) {
      setForm({ 
        ...form, 
        pais: p.nombre, 
        prefijo: p.prefijo 
      });
    }
  };

  const validarFormulario = () => {
    const obligatorios = [
      "nombre",
      "correo",
      "pais",
      "whatsapp",
      "fechaNacimiento",
      "sexo",
      "esNuevo",
      "identidadIglesia"
    ];

    for (const campo of obligatorios) {
      if (!form[campo as keyof typeof form]) {
        alert("Todos los campos son obligatorios. Falta completar información.");
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e:any) => {
    e.preventDefault();

    if (!validarFormulario()) return;

    await addDoc(collection(db,"users"),{
      ...form,
      whatsapp: form.prefijo + form.whatsapp,
      creado: Timestamp.now()
    });

    alert("Registro guardado correctamente");
    setVista("menu");
  };

  const abrirDiscipulado = (nivel:number) => {
    if (nivel > form.nivelDiscipulado) {
      alert("Debes completar el discipulado anterior para continuar");
      return;
    }
    alert(`Entrando al Discipulado ${nivel}`);
  };

  /* =======================
     RENDER
  ======================= */

  return (
    <div style={container}>
      <div style={card}>

        {/* ===== MENU ===== */}
        {vista==="menu" && <>
          <h2 style={{textAlign:"center"}}>ICCP-GUAYABAL</h2>
          <button style={btnStyle} onClick={()=>setVista("registro")}>📝 REGISTRO</button>
          <button style={btnStyle} onClick={()=>setVista("discipulado")}>📖 DISCIPULADO</button>
          <button style={btnStyle}>🫂 NECESITO AYUDA</button>
        </>}

        {/* ===== REGISTRO ===== */}
        {vista==="registro" &&
        <form onSubmit={handleSubmit}>

          <select value={idioma} onChange={e=>setIdioma(e.target.value)} style={inputStyle}>
            <option value="es">Español</option>
            <option value="en">English</option>
            <option value="fr">Français</option>
            <option value="it">Italiano</option>
            <option value="he">עברית</option>
          </select>

          <h3 style={{textAlign:"center"}}>{t.registro}</h3>

          <input name="nombre" placeholder="Nombre completo" onChange={handleChange} style={inputStyle}/>
          <input name="correo" placeholder="Correo electrónico" onChange={handleChange} style={inputStyle}/>

          <select value={form.pais} onChange={handlePais} style={inputStyle}>
            {PAISES.map(p=><option key={p.nombre} value={p.nombre}>{p.nombre} ({p.prefijo})</option>)}
          </select>

          <div style={{display:"flex"}}>
            <input value={form.prefijo} readOnly style={{...inputStyle,width:"25%"}}/>
            <input name="whatsapp" placeholder="WhatsApp" onChange={handleChange} style={{...inputStyle,width:"75%"}}/>
          </div>

          <input type="date" name="fechaNacimiento" onChange={handleChange} style={inputStyle}/>

          <select name="sexo" onChange={handleChange} style={inputStyle}>
            <option value="">Sexo</option>
            <option value="hombre">Hombre</option>
            <option value="mujer">Mujer</option>
          </select>

          <select name="esNuevo" onChange={handleChange} style={inputStyle}>
            <option value="">¿Es nuevo?</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>

          <select name="identidadIglesia" onChange={handleChange} style={inputStyle}>
            <option value="">¿Pertenece a ICCP?</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>

          <button type="submit" style={btnStyle}>{t.guardar}</button>
          <button type="button" style={btnStyle} onClick={()=>setVista("menu")}>{t.cancelar}</button>
        </form>}

        {/* ===== DISCIPULADO ===== */}
        {vista==="discipulado" &&
        <>
          <h3 style={{textAlign:"center"}}>{t.discipulado}</h3>
          {[1,2,3,4,5,6].map(n=>(
            <div
              key={n}
              onClick={()=>abrirDiscipulado(n)}
              style={{
                ...box,
                opacity: n>form.nivelDiscipulado ? 0.5 : 1
              }}>
              <span>Discipulado {n}</span>
              <span>{n>form.nivelDiscipulado ? "🔒" : "➡️"}</span>
            </div>
          ))}
          <button style={btnStyle} onClick={()=>setVista("menu")}>⬅ Volver</button>
        </>}
      </div>
    </div>
  );
}

/* =======================
   ESTILOS
======================= */

const container={minHeight:"100vh",background:"#0f172a",display:"flex",justifyContent:"center",alignItems:"center"};
const card={background:"white",padding:30,borderRadius:15,width:"100%",maxWidth:420,boxShadow:"0 10px 25px rgba(0,0,0,0.3)"};
const inputStyle={width:"100%",padding:10,borderRadius:8,border:"1px solid #ccc",marginBottom:10};
const btnStyle={width:"100%",background:"#0f172a",color:"white",padding:12,border:"none",borderRadius:8,fontSize:16,cursor:"pointer",marginBottom:8};
const box={display:"flex",justifyContent:"space-between",padding:15,border:"1px solid #ccc",borderRadius:10,marginBottom:10,cursor:"pointer"};
