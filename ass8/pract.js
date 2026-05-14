$(document).on("pagecreate",function(){
$("#contactForm").submit(function(e){
        e.preventDefault();

        let name=$("#name").val();
        let email=$("#email").val();
        let message=$("#message").val();

     if(name==="" || email==="" || message===""){
        alert("Please fill all fields!");
        return;
     }

     alert("Form submit Succesfully!");

     $("#contactForm")[0].reset();

    });

});

