# Páginas Errantes: RPG de ação com grimórios

Ação em tempo real vista de cima, em português, um jogador, sem internet. Nome, mundo, personagens e arte próprios. A IA (Gemini, chave do jogador) é opcional, só para pedir mudanças no admin.

- `web/`: o jogo. `dados.js` (grimórios, criaturas, masmorras, itens, pets), `regras.js` (ficha, itens, limpeza de dados), `arte.js` (pixel art por código), `mapa.js` (mundo e masmorras gerados), `magias.js` (as 24 magias e os ataques), `motor.js` (tempo real e desenho), `telas.js`, `admin.js`, `inicio.js`.
- Celular: `bash android/montar.sh NUMERO` gera `paginas-errantes.apk`; o número precisa ser maior que o da versão instalada. Precisa de `android/assinatura.jks` e `android/senha.txt`, que não ficam no repositório. Para criar uma chave sua:
  `keytool -genkeypair -keystore android/assinatura.jks -alias jogo -keyalg RSA -keysize 2048 -validity 20000`, e escreva a senha escolhida em `android/senha.txt`.
- PC: `python3 montar-pc.py` junta tudo em `paginas-errantes-pc.html`, que abre com dois cliques.
- O save guarda só o que o admin mudou no mundo, então conteúdo novo chega aos jogos antigos.

## Jogar pelo código

Abra `web/index.html` no navegador, ou monte a versão de PC acima.

## Fontes

Grenze Gotisch e Atkinson Hyperlegible, sob a SIL Open Font License 1.1. As licenças estão em `web/fontes/`.

## Outros jogos neste repositório

- [`grimorio/`](grimorio/): RPG de texto por turnos narrado por IA, para Android.
- [`reino-de-cinza/`](reino-de-cinza/): RPG 2D por turnos em pixel art, para Android.
