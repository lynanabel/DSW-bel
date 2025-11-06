//1 objetos de javascript
const articulo={
    producto:"monitor",
    pulgadas:27,
    existencias:true
}
//2. conversion a cadena de texto de json
const jsonParaEnviar=JSON.stringify(articulo);
console.log(jsonParaEnviar);
//3. convertimos a objeto js para poder usarlo 
const objetoRecuperado=JSON.parse(jsonParaEnviar);
//4.para acceder a algun atributo
console.log(objetoRecuperado.producto);
console.log(objetoRecuperado.pulgadas);
console.log(objetoRecuperado.existencias);
