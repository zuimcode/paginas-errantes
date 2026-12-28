# Reino de Cinza: RPG 2D

RPG 2D por turnos, em português, para Android. Mundo, nomes, personagens e arte próprios. Funciona sem internet; a IA (Gemini, chave do jogador) é opcional.

- `web/`: o jogo. `dados.js` (povos, classes, itens, criaturas, pessoas, missões), `mapas.js`, `regras.js`, `arte.js` (pixel art por código), `jogo.js` (mundo e cena de luta), `telas.js`, `luta.js`, `editor.js` (editor de mapa), `admin.js` (painel e IA), `inicio.js`.
- `android/`: `bash android/montar.sh NUMERO` gera `reino-de-cinza.apk`; o número precisa ser maior que o da versão instalada. `android/assinatura.jks` e `android/senha.txt` assinam o app e não ficam no repositório; sem eles, uma versão nova não instala por cima da antiga.
- O save guarda só o que o admin mudou no mundo, então conteúdo novo chega aos jogos antigos.
