# 🎮 Proyecto Canvas - Simulación de Colisiones

## 📌 Descripción
Este proyecto consiste en el desarrollo de una simulación interactiva utilizando **HTML5 Canvas y JavaScript**, en la cual se implementan animaciones, detección de colisiones e interacción con el usuario.

Los objetos (bolitas) se generan dinámicamente en pantalla y responden a eventos del mouse y teclado, permitiendo una experiencia interactiva.

---

## 🚀 Características principales

- 🔵 Generación de **50 objetos** en total
- 🧩 Aparición en **grupos de 10 (niveles)**
- 📈 Incremento de velocidad por nivel
- 🎯 Detección de colisiones entre objetos
- 🖱️ Interacción con el mouse:
  - Cambio de color al pasar el cursor
  - Desaparición al hacer clic
- ⌨️ Interacción con teclado:
  - Eliminación múltiple tipo “explosión”
- 📊 Contador de:
  - Elementos eliminados
  - Porcentaje de avance
- 🎨 Interfaz moderna con **Bootstrap**
- 📱 Canvas centrado (no ocupa toda la pantalla)

---

## 🧠 Lógica del sistema

- Los objetos se generan **desde la parte inferior del canvas**
- Se mueven de forma **aleatoria hacia arriba**
- Cada nivel inicia cuando:
  - Todos los objetos del nivel anterior han desaparecido
- Se incrementa la dificultad mediante:
  - Mayor velocidad en cada nivel

---

## 📁 Estructura del proyecto
