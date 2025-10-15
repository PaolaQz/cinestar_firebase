import { db } from './firebase.js';
import { collection, getDocs, query, where } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

const getCine = async () => {
  const idRaw = (new URLSearchParams(window.location.search)).get('id');
  const id = idRaw ? String(idRaw) : null;

  if (!id) {
    document.getElementById('contenido-interno').innerHTML = `<p>"Cine no encontrado"</p>`;
    return;
  }

  const cinesRef = collection(db, 'cines');
  const q = query(cinesRef, where('id', '==', id));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    document.getElementById('contenido-interno').innerHTML = `<p>"Cine no encontrado"</p>`;
    return;
  }

  const cine = querySnapshot.docs[0].data();

  const tarifasHtml = Array.isArray(cine.tarifas)
    ? cine.tarifas.map((t, i) => {
        const par = i % 2 === 1 ? ' impar' : '';
        const titulo = t.Titulo ?? t.Dias ?? t.Descripcion ?? '';
        const precio = t.Precio ?? t.PrecioTexto ?? t.PrecioSoles ?? '';
        return `
          <div class="fila${par}">
            <div class="celda-titulo">${titulo}</div>
            <div class="celda">${precio}</div>
          </div>`;
      }).join('')
    : '';

  const peliculasHtml = Array.isArray(cine.peliculas)
    ? cine.peliculas.map((p, i) => {
        const par = i % 2 === 1 ? ' impar' : '';
        const titulo = p.Titulo ?? p.titulo ?? '';
        const horarios = p.Horarios ?? p.horarios ?? '';
        return `
          <div class="fila${par}">
            <div class="celda-titulo">${titulo}</div>
            <div class="celda">${horarios}</div>
          </div>`;
      }).join('')
    : '';

  document.getElementById('contenido-interno').innerHTML = `
    <h2>${cine.RazonSocial ?? ''}</h2>
    <div class="cine-info">
      <div class="cine-info datos">
        <p>${cine.Direccion ?? ''}${cine.Detalle ? ' - ' + cine.Detalle : ''}</p>
        <p>Teléfono: ${cine.Telefonos ?? ''}</p>
        <br/>
        <div class="tabla">
          <div class="fila">
            <div class="celda-titulo">Tarifas</div>
            <div class="celda"></div>
          </div>
          ${tarifasHtml}
        </div>
        <div class="aviso">
          <p>A partir del 1ro de julio de 2016, Cinestar Multicines realizará el cobro de la comisión de S/. 1.00 adicional al tarifario vigente, a los usuarios que compren sus entradas por el aplicativo de Cine Papaya.</p>
        </div>
      </div>
      <img src="img/cine/${id}.2.jpg"/>
      <br/><br/>
      <h4>Los horarios de cada función están sujetos a cambios sin previo aviso.</h4><br/>
      <div class="cine-info peliculas">
        <div class="tabla">
          <div class="fila">
            <div class="celda-cabecera">Películas</div>
            <div class="celda-cabecera">Horarios</div>
          </div>
          ${peliculasHtml}
        </div>
      </div>
    </div>
    <div>
      <img style="float:left;" src="img/cine/${id}.3.jpg" alt="Imagen del cine"/>
      <span class="tx_gris">Precios de los juegos: desde S/1.00 en todos los Cine Star.<br/>
        Horario de atención de juegos es de 12:00 m hasta las 10:30 pm. 
        <br/><br/>
        Visítanos y diviértete con nosotros. 
        <br/><br/>
        <b>CINESTAR</b>, siempre pensando en ti. 
      </span>    
    </div>
  `;
}

getCine();
