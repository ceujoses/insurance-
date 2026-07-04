let btn = document.getElementById("btn");

btn.addEventListener("click", () => {
     let input = Number(document.getElementById("input").value);
     let errorMsg = document.querySelector("#error");
     let result = document.getElementById("op");
     let raw = Number(input.innerHTML = "");
     //error handeling
     if (input === raw || isNaN(input)) {
          errorMsg.innerHTML = "Please enter valid value.";
          return;
     }
     let calc = (input / 100) * 3;
     result.innerHTML = "RM " + "<mark>" + calc.toFixed(2) + "</mark>";
}); 