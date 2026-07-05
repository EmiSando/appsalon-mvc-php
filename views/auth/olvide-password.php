
<h1 class="nombre-pagina">Recuperación de Password</h1>
<p class="descripcion-pagina">Reestablece tu contraseña desde tu correo</p>

<?php 
    include_once __DIR__ . "/../templates/alertas.php"
?>

<form class="formulario" method="POST" action="/olvide">
    <div class="campo">
        <label for="email">Email</label>
        <input 
            type="email"
            id="email"
            name="email"
            placeholder="Tu E-mail"
        />
    </div>

    <input type="submit" class="boton" value="Enviar instrucciones">

</form>

<div class="acciones">
    <a href="/">. ¿Ya tienes cuenta? Inicia sesión</a>
    <a href="/crear-cuenta">. ¿Aún no tienes cuenta? Crea una</a>
</div>