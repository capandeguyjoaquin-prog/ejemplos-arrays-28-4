let clasificaciones = [
    {
    nom: "pablo",
    materia: "historia",
    primeranota: 7,
    segundanota: 6,
    terceranota: 8,
    promedio: 7
    },
    {
        nom: "jorge",
        materia: "matematica",
        primeranota: 5,
        segundanota: 4,
        terceranota: 6,
        promedio: 5  
    },

    {
        nom: "joaquin",
        materia: "lenguaje",
        primeranota: 4,
        segundanota: 3,
        terceranota: 2,
        promedio: 3
    
    
    }

];
document.getElementById('adumostrar').addEventListener('click',() =>{
let div = document.getElementById('divtabla');
let tabla = document.createElement('table');
let thead = document.createElement('thead');
let tbody = document.createElement('tbody');
let filatitulo = document.createElement('tr');

let thnom = document.createElement('th');
thnom.textContent='alumno';

let thmat=document.createElement('th')
thmat.textContent='materia';

let thprim=document.createElement('th')
thprim.textContent='primera';

let thseg=document.createElement('th')
thseg.textContent='segunda';

let thter=document.createElement('th')
thter.textContent='tercera';

let thprom=document.createElement('th')
thprom.textContent='promedio';

filatitulo.appendChild(thnom);
filatitulo.appendChild(thmat);
filatitulo.appendChild(thprim);
filatitulo.appendChild(thseg);
filatitulo.appendChild(thter);
filatitulo.appendChild(thprom);

thead.appendChild(filatitulo);
tabla.appendChild(thead);

clasificaciones.forEach(cali =>{
let filadetalle = document.createElement('p');
let tdnom = document.createElement('th');
let tdmat = document.createElement('th');
let tdprim = document.createElement('th');
let tdseg = document.createElement('th');
let tdter = document.createElement('th');
let tdprom = document.createElement('th');
tdnom.textContent = cali.nom;
tdmat.textContent = cali.materia;
tdprim.textContent = cali.primeranota;
tdseg.textContent = cali.segundanota;
tdter.textContent = cali.terceranota;
tdprom.textContent = cali.promedio;
filadetalle.appendChild(tdnom)
filadetalle.appendChild(tdmat)
filadetalle.appendChild(tdprim)
filadetalle.appendChild(tdseg)
filadetalle.appendChild(tdter)
filadetalle.appendChild(tdprom)
tbody.appendChild(filadetalle);
tabla.appendChild(tbody);
})
div.appendChild(tabla);
});