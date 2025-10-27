document.addEventListener("DOMContentLoaded", function () {
  // Находим кнопку регистрации
  const registerButton = document.querySelector(".buttonSignIn button");
  registerButton.addEventListener("click", function (event) {
    event.preventDefault(); // Предотвращаем переход по ссылке

    // Получаем значения из полей ввода
    const login = document.querySelector(".enterLoginRegister").value;
    const password = document.querySelector(".enterPasswordRegister").value;
    const returnPassword = document.querySelector(".enterReturnPassword").value;

    if (!login || !password || !returnPassword) {
      alert("Введите логин и пароль для регистрации.");
      return;
    }

    // Проверяем, совпадают ли пароли
    if (password !== returnPassword) {
      alert("Пароли не совпадают!");
      return;
    }

    // Сохраняем данные в localStorage
    localStorage.setItem("userLogin", login);
    localStorage.setItem("userPassword", password);

    // Перенаправляем на страницу входа (если нужно)
    window.location.href = "login.html";
  });
});

document.addEventListener("DOMContentLoaded", function () {
  // Получаем элементы
  const myTasksButton = document.getElementById("myTasksButton");
  const completedTasksButton = document.getElementById("completedTasksButton");
  const myTasksModal = document.getElementById("myTasksModal");
  const completedTasksModal = document.getElementById("completedTasksModal");
  const closeButtons = document.querySelectorAll(".close");
  const addTaskButton = document.getElementById("addTaskButton");
  const newTaskInput = document.getElementById("newTaskInput");
  const newTaskDate = document.getElementById("newTaskDate");
  const taskList = document.getElementById("taskList");
  const completedTaskList = document.getElementById("completedTaskList");

  // Загружаем задачи из localStorage
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  // Открытие модальных окон
  myTasksButton.addEventListener("click", () => {
    renderTasks();
    myTasksModal.style.display = "block";
  });

  completedTasksButton.addEventListener("click", () => {
    renderCompletedTasks();
    completedTasksModal.style.display = "block";
  });

  // Закрытие модальных окон
  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      button.closest(".modal").style.display = "none";
    });
  });

  // Закрытие по клику вне окна
  window.addEventListener("click", (event) => {
    if (event.target.classList.contains("modal")) {
      event.target.style.display = "none";
    }
  });

  // Добавление новой задачи
  addTaskButton.addEventListener("click", () => {
    const taskText = newTaskInput.value.trim();
    const taskDate = newTaskDate.value;

    if (taskText && taskDate) {
      const task = {
        text: taskText,
        date: taskDate,
        completed: false,
      };

      tasks.push(task);
      saveTasks();
      renderTasks();
      newTaskInput.value = "";
      newTaskDate.value = "";
    } else {
      alert("Введите задачу и дату!");
    }
  });

  // Сохранение задач в localStorage
  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  // Отрисовка всех задач
  function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
      const li = document.createElement("li");
      if (task.completed) {
        li.classList.add("completed");
      }
      li.innerHTML = `
        <span>${task.text} (${task.date})</span>
        <button class="completeTask" data-index="${index}">✓</button>
        <button class="deleteTask" data-index="${index}">✗</button>
      `;
      taskList.appendChild(li);
    });

    // Отметить задачу как выполненную
    document.querySelectorAll(".completeTask").forEach((button) => {
      button.addEventListener("click", (e) => {
        const index = e.target.getAttribute("data-index");
        tasks[index].completed = !tasks[index].completed; // Переключаем статус
        saveTasks();
        renderTasks();
        renderCompletedTasks();
      });
    });

    // Удалить задачу
    document.querySelectorAll(".deleteTask").forEach((button) => {
      button.addEventListener("click", (e) => {
        const index = e.target.getAttribute("data-index");
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
        renderCompletedTasks();
      });
    });
  }

  // Отрисовка выполненных задач
  function renderCompletedTasks() {
    completedTaskList.innerHTML = "";
    tasks.forEach((task) => {
      if (task.completed) {
        const li = document.createElement("li");
        li.textContent = `${task.text} (${task.date})`;
        completedTaskList.appendChild(li);
      }
    });
  }

  // Инициализация: отрисовываем задачи при загрузке страницы
  renderTasks();
});

// Ждём полной загрузки DOM
document.addEventListener("DOMContentLoaded", function () {
  // Находим кнопку "Delete tasks"
  const deleteButton = document.getElementById("DeleteButton");

  // Добавляем обработчик события нажатия
  deleteButton.addEventListener("click", function () {
    // Очищаем localStorage по ключу "tasks"
    localStorage.removeItem("tasks");

    // Опционально: сообщение об успешном удалении
    alert("Все задачи успешно удалены!");

    window.location.reload();
  });
});
