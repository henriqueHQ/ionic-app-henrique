# Avaliação Formadora – Competência 2
**Aluno:** Henrique Barros Bastos  
**Turma:** ADS0301M | **Unidade:** CG | **Docente:** Charles Bastos

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── home/
│   │   ├── home.page.html       ← Tela 1: Cartão de Identificação
│   │   ├── home.page.ts
│   │   └── home.page.scss
│   ├── color-change/
│   │   ├── color-change.page.html  ← Tela 2: Color Change
│   │   ├── color-change.page.ts
│   │   └── color-change.page.scss
│   ├── app.component.ts
│   └── app.routes.ts
├── assets/
│   └── foto.png                 ← ⚠️ COLOQUE SUA FOTO AQUI
├── theme/
│   └── variables.css
├── global.scss
├── index.html
└── main.ts
```

---

## 🚀 Como rodar o projeto

### 1. Pré-requisitos
- Node.js 18+
- npm
- Ionic CLI: `npm install -g @ionic/cli`
- Angular CLI: `npm install -g @angular/cli`

### 2. Instalar dependências
```bash
npm install
```

### 3. Rodar no navegador
```bash
ionic serve
```

---

## 📱 Gerar APK para Android

### 1. Fazer build do projeto
```bash
ionic build
```

### 2. Adicionar plataforma Android (apenas na primeira vez)
```bash
ionic capacitor add android
```

### 3. Sincronizar com Capacitor
```bash
ionic capacitor sync android
```

### 4. Abrir no Android Studio
```bash
ionic capacitor open android
```

### 5. No Android Studio
- Aguarde o Gradle sincronizar
- Vá em **Build > Build Bundle(s) / APK(s) > Build APK(s)**
- O APK será gerado em: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## ⚠️ Itens para substituir antes de entregar

1. **Sua foto:** coloque o arquivo na pasta `src/assets/` com o nome `foto.png`
2. **Palavra-chave:** abra `src/app/home/home.page.html` e substitua `PALAVRA-CHAVE` pela palavra fornecida pelo professor

---

## 📋 Funcionalidades implementadas

### Tela 1 – Cartão de Identificação
- ✅ Nome completo
- ✅ Código da turma, unidade e turno
- ✅ Palavra-chave (substituir)
- ✅ Foto do aluno (assets/foto.png)
- ✅ Botão de navegação para Tela 2

### Tela 2 – Color Change
- ✅ 3 componentes `ion-range` (R, G, B) com `ion-content` e CSS Custom Properties
- ✅ Botão 1: aplica a cor RGB nos ranges como cor do próprio botão
- ✅ Botão 2: altera a cor de fundo da tela
- ✅ Botão 3: usa `ion-back-button` para retornar à Tela 1

### Navegação
- ✅ RouterLink entre telas
- ✅ ion-back-button na Tela 2
