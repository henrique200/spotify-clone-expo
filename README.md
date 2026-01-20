# Spotify Clone (Expo)

Clone do Spotify feito com **Expo + React Native + TypeScript**.  
O app foca em **busca de músicas**, **preview de ~30s (iTunes)**, **fila de reprodução** e uma **UI inspirada no Spotify**.

## 📸 Screenshots

| Buscar | Home |
|---|---|
| ![Buscar](assets/screenshots/search.png) | ![Home](assets/screenshots/home.png) |

| Músicas Curtidas | Now Playing |
|---|---|
| ![Músicas Curtidas](assets/screenshots/liked-songs.png) | ![Now Playing](assets/screenshots/now-playing.png) |

## ✨ Funcionalidades

- 🔎 Busca de músicas via **iTunes Search API**
- ⭐ Top result + lista de faixas
- 🔊 Preview de áudio com controles (**play/pause**, **next/prev**)
- 🎶 Fila de reprodução (**queue**)
- 📌 Mini player + tela completa de **Now Playing**
- ⏯️ **Continue listening** com progresso salvo
- ❤️ Músicas curtidas + biblioteca local
- 🕘 Histórico de buscas recentes (chips + remover/limpar)

## 🧱 Stack

- **Expo SDK 54**, **React Native**, **TypeScript**
- **expo-router** (navegação)
- **expo-audio** (áudio / previews)
- **AsyncStorage** (persistência local)
- **Axios** (requisições HTTP)
- **NativeWind (Tailwind)** (estilos)
- **lucide-react-native** (ícones)

## 📁 Estrutura do projeto

- `app/`: telas e navegação (tabs, search, home, library, now-playing)
- `components/`: componentes reutilizáveis e UI
- `player/`: contexto e lógica de reprodução
- `services/`: integrações (iTunes)
- `storage/`: persistência local (liked, recent, continue)
- `types/`: tipos compartilhados (barrel em `types/index.ts`)
- `assets/`: imagens e recursos estáticos

## ▶️ Como rodar

1) Instale dependências:
```bash
npm install

2) Inicie o projeto:
npm run start

Atalhos:
npm run android
npm run ios
npm run web

⚙️ Observações

- O app usa o iTunes Search API para previews de ~30s (não requer chave).

- Preferências (curtidas, recentes, continue listening) ficam salvas localmente via AsyncStorage.

- Para Linking em produção, defina um scheme no app.json.

🗺️ Roadmap (ideias)

- Migrar para expo-video para capas animadas

- Melhorar cache de áudio e prefetch

- Testes unitários para o player e storage