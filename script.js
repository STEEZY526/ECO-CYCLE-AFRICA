
document
    .getElementById("surveyForm")
    .addEventListener(
        "submit",
        function (event) {
        
            event.preventDefault();

            let nameField =
                document.getElementById(
                    "name"
                );
            let ageField =
                document.getElementById(
                    "age"
                );
            let errorText =
                document.getElementById(
                    "errorText"
                );

            let name = nameField.value;
            let age = ageField.value;

        
            let Regex = /^[A-Za-z ]+$/;

          
            if (!name.match(Regex)) {
                nameField.classList.add(
                    "error"
                );
                errorText.innerHTML =
                    `Name field should only contain 
                     English alphabets and spaces`;
                errorText.classList.add(
                    "errorText"
                );
                return;
            }

       
            else if (
                isNaN(age) ||
                age < 1 ||
                age > 150
            ) {
                ageField.classList.add(
                    "error"
                );
                errorText.innerHTML =
                    `Age should only contain valid
                     values ( 1 - 150 )`;
                errorText.classList.add(
                    "errorText"
                );
                return;
            }

            if (
                nameField.classList.contains(
                    "error"
                )
            )
                nameField.classList.remove(
                    "error"
                );

        
            if (
                ageField.classList.contains(
                    "error"
                )
            )
                ageField.classList.remove(
                    "error"
                );

         
            errorText.innerHTML =
                "Submitted Successfully";
            errorText.classList.add(
                "successText"
            );

            const formData =
                new FormData(
                    event.target
                );
            const formValues = {};

           
            formData.forEach(
                (value, key) => {
                    formValues[key] =
                        value;
                }
            );

       
            const csvContent =
                convertToCSV(
                    formValues
                );
            const blob = new Blob(
                [csvContent],
                { type: "text/csv" }
            );

            const link =
                document.createElement(
                    "a"
                );
            link.href =
                window.URL.createObjectURL(
                    blob
                );
            link.download =
                "survey_data.csv";
            link.click();

          
            setTimeout(
                document
                    .getElementById(
                        "surveyForm"
                    )
                    .reset(),
                2000
            );
            setTimeout(() => {
                errorText.innerHTML = "";
                errorText.classList.remove("errorText");
                errorText.classList.remove("successText");
            }, 5000);
        });


function convertToCSV(objArr) {
    const array =
        typeof objArr !== "object"
            ? JSON.parse(objArr)
            : objArr;
    let result = "";

    
    const header =
        Object.keys(array).join(",") +
        "\n";
    result += header;

    for (const item in array) {
        if (
            array.hasOwnProperty(item)
        ) {
            result += array[item] + ",";
        }
    }
    result = result.slice(0, -1);
    result += "\n";

    return result;
}
document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(el => el.style.display = 'none');
  
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();

   
    let isValid = true;
   if (name === '') {
        document.getElementById('nameError').textContent = 'Name is required';
        document.getElementById('nameError').style.display = 'block';
        isValid = false;
    }

  
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '' || !emailPattern.test(email)) {
        document.getElementById('emailError').textContent = 'Valid email is required';
        document.getElementById('emailError').style.display = 'block';
        isValid = false;
    }

   
    const phonePattern = /^[0-9]{10}$/;
    if (phone === '' || !phonePattern.test(phone)) {
        document.getElementById('phoneError').textContent = 'Valid phone number is required';
        document.getElementById('phoneError').style.display = 'block';
        isValid = false;
    }

  
    if (message === '') {
        document.getElementById('messageError').textContent = 'Message is required';
        document.getElementById('messageError').style.display = 'block';
        isValid = false;
    }

  
    if (isValid) {
        alert('Form submitted successfully!');
      
    }
});


document.getElementById("enquiryForm").addEventListener("submit", function(event) {

event.preventDefault();

const name = document.getElementById("name").value;

document.getElementById("confirmation").innerHTML =
    "Thank you, " + name +
    "! Your enquiry has been submitted successfully. We will contact you shortly.";

this.reset();

});
