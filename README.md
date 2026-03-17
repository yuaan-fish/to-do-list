To Do List (React Native + Expo)

Aplicativo simples de lista de tarefas desenvolvido com React Native e Expo, permitindo adicionar, concluir e remover tarefas de forma prática.

---

Funcionalidades

* ➕ Adicionar novas tarefas
* ✅ Marcar tarefas como concluídas
* ❌ Remover tarefas da lista
* 📱 Interface simples e intuitiva
* ⚡ Atualização em tempo real

---

Como funciona

Cada tarefa adicionada possui:

* `id`: identificador único
* `texto`: conteúdo da tarefa
* `concluida`: status (true/false)

Ações disponíveis:

* Adicionar: insere uma nova tarefa na lista
* Concluir: toca na tarefa para marcar/desmarcar
* Excluir: remove a tarefa da lista

---

Tecnologias utilizadas

* React Native
* Expo
* JavaScript (Hooks com `useState`)
* `FlatList` para renderização eficiente da lista

---

Como rodar o projeto

1. Instale o Expo CLI:

```
npm install -g expo-cli
```

2. Clone o repositório:

```
git clone https://github.com/seu-usuario/seu-repositorio.git
```

3. Acesse a pasta:

```
cd seu-repositorio
```

4. Instale as dependências:

```
npm install
```

5. Execute o projeto:

```
npx expo start
```

6. Abra no:

* Emulador Android/iOS
* Ou app Expo Go no celular

---

## 📸 Interface

O aplicativo conta com:

* Campo para digitar nova tarefa
* Botão Adicionar
* Lista de tarefas
* Clique na tarefa → marca como concluída
* Botão Excluir em cada item

---

Observações

* Tarefas não são salvas permanentemente (sem banco de dados)
* Ao fechar o app, os dados são perdidos

---

Melhorias futuras

* 💾 Persistência de dados (AsyncStorage ou banco)
* ✏️ Edição de tarefas
* 🔍 Filtro (concluídas / pendentes)
* 🎨 Melhorias no design (UI/UX)

---

Licença

Projeto livre para estudos e prática de desenvolvimento mobile.

---
