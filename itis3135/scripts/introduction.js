//introduction.js is a formhandler script for intro_form.html




function submitData(){
    alert("Form Submitted!");
    const formOuptput = document.getElementById('formOutput');
    const form = document.getElementById('form');
    const elementError  = document.getElementById('element-error');
    form.addEventListener('submit', (event) => {
    let messages = [];
    if (firstNameInput.value =="" || firstNameInput.value == null){
        // alert("First Name is required.");
        messages.push("First Name is required.");
    }
    if (middleNameInput.value =="" || middleNameInput.value == null){
        // alert("Middle Name is required.");
        messages.push("Middle Name is required.");
    }
    if (lastNameInput.value =="" || lastNameInput.value == null){
        // alert("Last Name is required.");
        messages.push("Last Name is required.");
    }
    if (acknowledgementInput.value =="" || acknowledgementInput.value == null){
        // alert("Acknowledgement Statement is required.");
        messages.push("Acknowledgement Statement is required.");
    }
    if (acknowDateInput.value =="" || acknowDateInput.value == null){
        // alert("Acknowledgement Date is required.");
        messages.push("Acknowledgement Date is required.");
    }
    if (messages.length > 0){
        event.preventDefault()
        elementError.innerText = messages.join(', ');
        //alert(messages.join(', '));
    }
    submitData();
    
}); //prevents page refresh on submit
    //Input Variables
    const firstNameInput = document.getElementById('firstName').value;
    const middleNameInput = document.getElementById('middleName').value;
    const lastNameInput = document.getElementById('lastName').value;
    const acknowledgementInput = document.getElementById('acknowledgement').value;
    const acknowDateInput = document.getElementById('acknowledgementDate').value;
    const mascotAdjInput = document.getElementById('mascotAdjective').value;
    const mascotAnimalInput = document.getElementById('mascotAnimal').value;
    const mascotdivInput = document.getElementById('mascotDivider').value;
    const imageInput = document.getElementById('image-example').value;
    const personalStatementInput = document.getElementById('personalStatement').value;
    const personalBackgroundInput = document.getElementById('personalBackground').value;
    const professionalBackgroundInput = document.getElementById('professionalBackground').value;
    const academicBackgroundInput = document.getElementById('academicBackground').value;
    const primaryComputerInput = document.getElementById('primaryComputer').value;
    const hobbiesInterestsInput = document.getElementById('hobbiesInterests').value;
    const thingsToRememberInput = document.getElementById('thingsToRemember').value;
    const coursesTakingInput = document.getElementById('coursesTaking').value;
    const quoteInput = document.getElementById('quote').value;
    const quoteAuthorInput = document.getElementById('quote-author').value;

    
    //Full Name Variable
    const fullName = `${firstNameInput.value} ${middleNameInput.value} ${lastNameInput.value}`;
    //Acknowledgement Variable
    const acknowledgementFull = `I, ${fullName}, acknowledge that I have read and understood the course policies as of ${acknowDateInput.value}.`;
    //Mascot Variable
    const mascotInput = `${mascotAdjInput.value} ${mascotAnimalInput.value} of ${mascotdivInput.value}`;
    //Image Variable
    const imageURL = `<img src="${imageInput.value}" alt="Image of ${fullName}">`;
    //Personal Statement Variable
    const personalStatement = `${personalStatementInput.value}`;
    //Background Variable
    const backgroundInput = `${personalBackgroundInput.value} <br> ${professionalBackgroundInput.value} <br> ${academicBackgroundInput.value}`;
    //Computer Variable
    const primaryComputer = `${primaryComputerInput.value}`;
    //Hobbies Variable
    const hobbiesInterests = `${hobbiesInterestsInput.value}`;
    //Things to Remember Variable
    const thingsToRemember = `${thingsToRememberInput.value}`;
    //Courses Taking Variable
    const coursesTaking = `${coursesTakingInput.value}`;
    //Quote Variable
    const quote = `"${quoteInput.value}" - ${quoteAuthorInput.value}`;

    //Set Input Values to Output
    firstNameInput.value = firstNameInput.value;
    middleNameInput.value = middleNameInput.value;

    formOuptput.innerHTML = fullName+"<br>"
    +acknowledgementFull+"<br>"
    +mascotInput+"<br>"
    +imageURL+"<br>"
    +personalStatement+"<br>"
    +backgroundInput+"<br>"
    +primaryComputer+"<br>"
    +hobbiesInterests+"<br>"
    +thingsToRemember+"<br>"
    +coursesTaking+"<br>"
    +quote+"<br>";
}



form.addEventListener("submit", (e) => e.preventDefault());//prevents page refresh on submit