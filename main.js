"use strict";

const billInput = document.querySelector("#bill");
const numberInput = document.querySelector("#number");
const tipOptions = document.querySelectorAll(".tip_percentage");
const customTip = document.querySelector("#custom");
const outputAmount = document.querySelector("#output-amount");
const outputTotal = document.querySelector("#output-total");
const resetBtn = document.querySelector(".reset-btn");
const errorMsg = document.querySelectorAll("small");

function clickedStyle(item) {
  item.classList.toggle("selected");
}

// function formatNumber() {
//   const billNumber = parseFloat(billInput.value);
//   billInput.value = new Intl.NumberFormat("en-US", {
//     style: "decimal",
//   }).format(billNumber);
// }

// === calculate tip from the tip options ===

function calculateAmount(bill, percentage, people) {
        let tipAmount =
          Math.trunc(((bill * percentage) / people) * 100) / 100;
        outputAmount.innerHTML = `$ ${tipAmount.toFixed(2)}`;
        outputTotal.innerHTML = `$ ${(bill / people + tipAmount).toFixed(
          2
        )}`;
}

function calculateTip() {
  tipOptions.forEach((option) => {
    option.addEventListener("click", (e) => {
      clearSelection();
      clickedStyle(option);

      const targetPercentage = e.target.dataset.value;
      const billValue = billInput.value.trim();
      const nPeople = numberInput.value.trim();

      calculateAmount(billValue, targetPercentage, nPeople);

      // let tipAmount =
      //   Math.trunc(((billValue * targetPercentage) / nPeople) * 100) / 100;
      // outputAmount.innerHTML = `$ ${tipAmount.toFixed(2)}`;
      // outputTotal.innerHTML = `$ ${(billValue / nPeople + tipAmount).toFixed(
      //   2
      // )}`;

      customTip.value = "";

      if (numberInput.value == 0 || numberInput.value == "") {
        invalidNumber();
      }

      emptyCheck();
    });
  });
}



numberInput.addEventListener("change", () => {
  emptyCheck();
  if (customTip.value !== "") {
    clearSelection();
    const customValue = customTip.value.trim() / 100;
    const billValue = billInput.value.trim();
    const nPeople = numberInput.value.trim();

    calculateAmount(billValue, customValue, nPeople);
    //   let tipAmount =
    //     Math.trunc(((billValue * customValue) / nPeople) * 100) / 100;
    //   outputAmount.innerHTML = `$ ${tipAmount.toFixed(2)}`;
    //   outputTotal.innerHTML = `$ ${(billValue / nPeople + tipAmount).toFixed(2)}`;
    // }
    if (numberInput.value == 0 || numberInput.value == "") {
      invalidNumber();
    }
    if (numberInput.value !== 0 && numberInput.value !== "") {
      hideInvalidError();
    }
  }
})

// === calculate tip based on the custom number ===

customTip.addEventListener("change", () => {
  emptyCheck();
  if (customTip.value !== "") {
    clearSelection();
    const customValue = customTip.value.trim() / 100;
    const billValue = billInput.value.trim();
    const nPeople = numberInput.value.trim();

    calculateAmount(billValue, customValue, nPeople);

    //   let tipAmount =
    //     Math.trunc(((billValue * customValue) / nPeople) * 100) / 100;
    //   outputAmount.innerHTML = `$ ${tipAmount.toFixed(2)}`;
    //   outputTotal.innerHTML = `$ ${(billValue / nPeople + tipAmount).toFixed(2)}`;
    // }
    if (numberInput.value == 0 || numberInput.value == "") {
      invalidNumber();
    }
    if (numberInput.value !== 0 && numberInput.value !== "") {
      hideInvalidError();
    }
  }
});

calculateTip();

// === error handling ===

function invalidNumber() {
  errorMsg[1].classList.remove("hide");
  errorMsg[1].innerHTML = "Invalid number";
  outputAmount.innerHTML = "---";
  outputTotal.innerHTML = "---";
  numberInput.classList.add("error-border");
}

function hideInvalidError() {
  errorMsg[1].classList.add("hide");
  numberInput.classList.remove("error-border");
}

function emptyCheck() {
  if (billInput.value == "") {
    errorMsg[0].classList.remove("hide");
    billInput.classList.add("error-border");
  } else if (billInput.value !== "") {
    errorMsg[0].classList.add("hide");
    billInput.classList.remove("error-border");
  }
  if (numberInput.value == "") {
    errorMsg[1].classList.remove("hide");
    numberInput.classList.add("error-border");
  } else if (numberInput.value !== "") {
    errorMsg[1].classList.add("hide");
    numberInput.classList.remove("error-border");
  }
}

function clearSelection() {
  tipOptions.forEach((item) => {
    item.classList.remove("selected");
  });
}

// === reset button ===

resetBtn.addEventListener("click", (e) => {
  billInput.value = "";
  numberInput.value = "";
  outputAmount.innerHTML = "$0.00";
  outputTotal.innerHTML = "$0.00";
  customTip.value = "";
  clearSelection();
});
