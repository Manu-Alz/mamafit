# Activar el pago

1. **Mercado Pago:** en https://www.mercadopago.com.uy/developers creá una aplicación y copiá la *Public Key* y el *Access Token*. Empezá con las de prueba.
2. **Servidor de mail:** con la cuenta de MamaFit entrá a https://script.google.com, creá un proyecto y pegá `servidor.gs`.
3. En Configuración del proyecto > Propiedades del script, agregá `MP_ACCESS_TOKEN` con el Access Token. No lo pongas en ningún otro lado.
4. Implementar > Nueva implementación > Aplicación web. Ejecutar como: **yo**. Quién tiene acceso: **cualquier persona**. Autorizá el envío de mails y copiá la URL.
5. En `plantilla.html`, completá `mpPublicKey` (Public Key) y `servidor` (la URL), y corré `node crear.js`.
6. Probá con una tarjeta de prueba de Mercado Pago. Si sale bien, cambiá a las credenciales de producción.

El precio en pesos está en `servidor.gs` (`MONTO`) y en `plantilla.html` (`monto`). Tienen que coincidir.
