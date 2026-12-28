# Grimório: RPG com IA

RPG de texto por turnos, em português, para Android. Projeto pessoal de fã, no universo de Black Clover, sem vínculo com os donos da obra.

- `web/`: o jogo. `dados.js` (raças, classes, inícios), `regras.js` (dados, combate, texto enviado à IA), `ia.js` (Gemini), `app.js` (telas), `arte.js`, `salvar.js`, `estilo.css`.
- `android/`: o app que embrulha o jogo. `bash android/montar.sh NUMERO` gera `grimorio.apk`; o número precisa ser maior que o da versão instalada.

A chave do Gemini é digitada no jogo e fica só no celular. Nunca a coloque aqui. `android/assinatura.jks` e `android/senha.txt` assinam o app e não ficam no repositório; sem eles, uma versão nova não instala por cima da antiga.
