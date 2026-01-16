# Spotify Clone (Expo)

Clone do Spotify feito com Expo + React Native. O app foca em busca de musicas,
preview de 30s (iTunes), fila de reproducao e UI inspirada no Spotify.

## Funcionalidades
- Busca de musicas via iTunes Search API
- Top result + lista de faixas
- Preview de audio com controles (play/pause, next/prev)
- Mini player + tela de "Now Playing"
- "Continue listening" com progresso salvo
- Musicas curtidas + biblioteca local
- Historico de buscas recentes

## Stack
- Expo SDK 54, React Native, TypeScript
- expo-router para navegacao
- expo-audio para audio (preview)
- AsyncStorage para persistencia local
- Axios para requisicoes HTTP
- NativeWind (Tailwind) para estilos
- lucide-react-native para icones

## Estrutura do projeto
- `app/`: telas e navegacao (tabs, search, home, library, now-playing)
- `components/`: componentes reutilizaveis e UI
- `player/`: contexto e logica de reproducao
- `services/`: integracoes (iTunes)
- `storage/`: persistencia local (liked, recent, continue)
- `types/`: tipos compartilhados (barrel em `types/index.ts`)

## Como rodar
1) Instale dependencias:
```
npm install
```

2) Inicie o projeto:
```
npm run start
```

Atalhos:
- `npm run android`
- `npm run ios`
- `npm run web`

## Observacoes
- O app usa o iTunes Search API para previews de 30s (nao requer chave).
- As preferencias (curtidas, recentes, continue listening) ficam salvas localmente.
- Defina `scheme` no `app.json` para Linking em producao.

## Roadmap (ideias)
- Migrar para `expo-video` para capas animadas
- Melhorar cache de audio e prefetch
- Testes unitarios para o player e storage
