// let user = {
//     id:1,
//     name:"Lale",
//     age:22,
//     isStudent:true
// } 



// console.log(user);

// delete user.age

// console.log(user);

// user.city = "Baku"

// console.log(user);

// let car = new Object()
// car.brand = "BMW"
// car.year = 2020
// car.color = "BLACK"
// console.log(car);


//LOGIN REGISTER

let routerNum = Number(window.prompt("1.Login 2.Register"))


let user1 = {
    id:1,
    fullname : "Ayxan Valiyev",
    age:22,
    isStudent : true,
    email : "ayxan@mail.ru",
    password: "Ayxan123"
    
}

let users = [user1];

// let routerNum = 1


switch(routerNum)
{
    case 1:
        login()
        break;
    case 2: 
        register()
        break;
    default :
        console.log("Duzgun secim edin");
        break;    
}


function register() {
    let inpFullname = window.prompt("Register Fullname dagil edin: ")
    let inpEmail = window.prompt("Register Email dagil edin: ")
    let inpPassword = window.prompt("Register Password dagil edin: ")
    if(inpFullname !== "" && inpEmail !== "" && inpPassword !=="") {
        let checkUser = users.find(e=> inpEmail == e.email)
        if(checkUser) {
            console.log("Bu email artiq movcutdur");
        }else {
            let newUser =  {
                id:users.length + 1,
                fullname:inpFullname,
                email:inpEmail,
                password:inpPassword,
                isStudent:true,
                age:18
            }
            users.push(newUser)
            console.log("Istifadechi ugurla yaradildi");
            login()
        }
    }else {
        console.log("Melumatalri tam doldurun");
    }


}


function login() {
    let inpEmail = window.prompt("Login Email dagil edin: ")
    let inpPassword = window.prompt("Login Password dagil edin: ")
    if(inpEmail !== "" && inpPassword !== "") {
        let user = users.find(u => u.email == inpEmail) //1,0
        if(user) {
            if(user.password == inpPassword ) {
                console.log("Xos gelmisiniz " + user.fullname);
            }else {
                console.log("Email ve ya password yalnisdir!");
            }
        }else {
            console.log("Email ve ya password yalnisdir!");
        }
    } else {
        console.log("Melumatlari tam doldur");
    }
}

// let user = users.find(user => user.email == "ayxan@mail.ru")

// console.log(user);
