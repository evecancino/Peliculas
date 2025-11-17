$(document).ready(function(){
 $('#formReserva').submit(function(e){
   e.preventDefault();
   $('#pagoSim').show();
 });

 $('#btnPagar').click(function(){
   let pelicula = $('#pelicula').val();
   let hora = $('#hora').val();
   let asiento = $('#asiento').val();

   $('#confirmacion').html(`Reserva confirmada:<br>
     Película: <b>${pelicula}</b><br>
     Hora: <b>${hora}</b><br>
     Asiento: <b>${asiento}</b>`).show();
 });
});
