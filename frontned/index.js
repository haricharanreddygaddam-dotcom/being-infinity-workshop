// const b = document.querySelector(".b");

// b.addEventListener("click", function () {
//   document.querySelector(".h1").textContent = "Hello, there!";

//   document.querySelector(".h1").style.color = "blue";
// });

const users = [
  { name: "John Doe", image: "john.png", gender: "male" },
  { name: "Jane Smith", image: "jane.png", gender: "female" },
];
let currid = 0;
function toggleUser() {
  if (currid == 0) {
    currid = 1;
  } else {
    currid = 0;
  }
  const username = document.querySelector("#user-name");
  const usergender = document.getElementById("user-gender");
  const userimage = document.querySelector(".john-image");

  username.innerHTML = users[currid].name;
  usergender.innerHTML = users[currid].gender;
  userimage.src = users[currid].image;
}

function randomUser() {
  fetch("https://randomuser.me/api/")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log(data);
      const username = document.querySelector("#user-name");
      const usergender = document.getElementById("user-gender");
      const userimage = document.querySelector(".john-image");

      const current = data.results[0];

      username.innerHTML = current.name.first + " " + current.name.last;
      usergender.innerHTML = current.gender;
      userimage.src = current.picture.medium;
    });
}