$('.slider').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: true,
    prevArrow:".prev",
    nextArrow:".next",

  });



    document.querySelectorAll(".accordionButton").
     forEach(button=>{
    button.addEventListener("click", ()=>{
        let content=button.nextElementSibling
        content.style.display=content.style.display=="block"?"none":"block"
    })
  })
  document.addEventListener("DOMContentLoaded", function(){


    let accordions=document.querySelectorAll("accordion")
    accordions.forEach(accordion=>{
        accordion.addEventListener('click', function(){
            this.classList.toggle('active')
            let panel=this.nextElementSibling
            if(panel.style.display=="block"){
                panel.style.display="none"
            }
            else{panel.style.display="block"} 
        })
    })




  })





//   let accordionButton=document.querySelector(".accordionButton")
//         accordionButton.addEventListener("click",function(){
            
//             let accordionBody=document.querySelector(".accordionBody")
//             let plus=document.querySelector(".plus")
//             let minus=document.querySelector(".minus")
//             let heading=document.querySelector(".heading")

//             if(heading==""){
//                 accordionBody.style.display="block"
//                 minus.style.display="block"
//             }

            


//         })