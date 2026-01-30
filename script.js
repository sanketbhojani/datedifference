
let firstDate = document.getElementById("firstDate");
let secondDate = document.getElementById("secondDate");
let result = document.getElementById("result");
let calculateBtn = document.getElementById("calculateBtn");

// Button click event
calculateBtn.addEventListener("click", () => {

    let d1 = new Date(firstDate.value);
    let d2 = new Date(secondDate.value);

    if (isNaN(d1) || isNaN(d2)) {
        return result.innerText = "Please select both dates!";
    }

    if (d1 > d2) {
        let temp = d1;
        d1 = d2;
        d2 = temp;
    }
    // if(d1>d2){
    //      return result.innerHTML = "please enter first date is less than of second date."
    // }
    // If user enters first > second, swap them


    let diffYears = d2.getFullYear() - d1.getFullYear();
    let diffMonths = d2.getMonth() - d1.getMonth();
    let diffDays = d2.getDate() - d1.getDate();

    // Adjust when days become negative
    if (diffDays < 0) {
        diffMonths -= 1;
        // find previous month total days
        let prevMonth = new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
        console.log(prevMonth)
        diffDays += prevMonth;
    }

    // Adjust when months become negative
    if (diffMonths < 0) {
        diffYears -= 1;
        diffMonths += 12;
    }

    if (countEndDay.checked) {
        diffDays = diffDays + 1;
    }

    result.innerText = `${diffYears} Year ${diffMonths} Months ${diffDays} Days`;
});
