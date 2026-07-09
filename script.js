(function(){

    emailjs.init({
        publicKey: "hJTvuILnt0i6UGR1Q"
    });

})();



document
.getElementById("contact-form")
.addEventListener("submit", function(event){


    event.preventDefault();



    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;




    let params = {


        from_name:name,

        from_email:email,

        message:message


    };





    emailjs.send(

        "service_e69y21m",

        "template_ntpvgq9",

        params

    )

    .then(function(){


        alert("Message sent successfully!");


        document
        .getElementById("contact-form")
        .reset();



    })



    .catch(function(error){


        alert(
        "Failed to send message. Try again."
        );


        console.log(error);


    });



});