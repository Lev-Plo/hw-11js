// Завдання 1
const bankAccount = {
    ownerName: "Lev",
    balance: 500,

    deposit(amount) {
        this.balance += amount;
        alert("Ви поповнили рахунок на " + amount + ". Поточний баланс: " + this.balance);
    },

    withdraw(amount) {
        if (amount > this.balance) {
            alert("Недостатньо коштів на рахунку!");
        } else {
            this.balance -= amount;
            alert("Ви зняли " + amount + ". Поточний баланс: " + this.balance);
        }
    }
};

const wantsDeposit = confirm("Бажаєте поповнити рахунок?");

if (wantsDeposit) {
    const amount = Number(prompt("Введіть суму для поповнення:"));
    bankAccount.deposit(amount);
} else {
    const wantsWithdraw = confirm("Бажаєте зняти гроші?");
    if (wantsWithdraw) {
        const amount = Number(prompt("Введіть суму для зняття:"));
        bankAccount.withdraw(amount);
    } else {
        alert("Операція скасована.");
    }
}

// Завдання 2
const weather = {
    temperature: 25,
    humidity: 73,
    windSpeed: 6,

    isBelowZero() {
        return this.temperature < 0;
    }
};

weather.temperature = Number(prompt("Введіть температуру в градусах цельсія:"));

if (weather.isBelowZero()) {
    alert("Температура нижче 0 градусів цельсія");
} else {
    alert("Температура вище або рівна 0 градусів цельсія");
}

// Завдання 3
const user = {
    name: "LeviLevi",
    email: "levilevi.cool@gmail.com",
    password: 987654312,

    login() {
        const inputEmail = prompt("Введіть ваш email:");
        const inputPassword = Number(prompt("Введіть ваш пароль:"));

        if (inputEmail === this.email && inputPassword === this.password) {
            alert("Вхід успішний!");
        } else {
            alert("Невірний email або пароль!");
        }
    }
};

user.login();

// Завдання 4
const movie = {
    title: "Lion King",
    director: "Roger Allers and Rob Minkoff",
    year: 1994,
    rating: 8.5,

    isHighRated() {
        return this.rating > 8;
    }
};

console.log("Назва:", movie.title);
console.log("Режисер:", movie.director);
console.log("Рік:", movie.year);
console.log("Рейтинг:", movie.rating);

if (movie.isHighRated()) {
    console.log("Рейтинг фільму вище 8");
} else {
    console.log("Рейтинг фільму 8 або нижче");
}

