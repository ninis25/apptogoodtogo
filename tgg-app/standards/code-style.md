# Code Style (Makly Mobile)
- Langage : TypeScript strict
- Stack : Expo (React Native), React Query, Zustand, React Navigation
- UI : NativeWind (ou Tamagui), icon Lucide
- Forms : react-hook-form + zod
- HTTP : axios avec interceptors (auth, retry)
- Lint/Format : eslint + @react-native/eslint-config + prettier
- Commits : Conventional Commits (feat|fix|chore|refactor|test|docs)
- Dirs : voir `architecture.md`
- Pas de any implicite ; préférer les types zod → infer
