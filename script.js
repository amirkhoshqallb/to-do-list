function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");
    let task = taskInput.value.trim();

    if (task === "") {
        alert("لطفاً یه کار وارد کن!");
        return;
    }

    // ساخت یه li جدید برای تسک
    let li = document.createElement("li");
    li.innerText = task;

    // اضافه کردن دکمه حذف
    let deleteButton = document.createElement("button");
    deleteButton.innerText = "حذف";
    deleteButton.style.backgroundColor = "#ff4444";
    deleteButton.style.color = "white";
    deleteButton.style.border = "none";
    deleteButton.style.padding = "5px 10px";
    deleteButton.style.borderRadius = "3px";
    deleteButton.onclick = function () {
        li.remove();
        // بعداً می‌تونی اینجا تسک رو از فایل هم حذف کنی
    };

    li.appendChild(deleteButton);
    taskList.appendChild(li);
    taskInput.value = ""; // خالی کردن input

    // اینجا می‌تونی تسک رو به سرور پایتون بفرستی (بعداً توضیح می‌دم)
}