const input=Array.from(document.querySelectorAll(".form-control"));
const addbtn=document.querySelector(".btn");
const addbtn1=document.querySelector(".btn1");
const addbtn2=document.querySelector(".btn2");
const dangerinput=Array.from(document.querySelectorAll(".text-danger"));

let sites =JSON.parse(localStorage.getItem("sites")||  "[]");


const serchinput=document.querySelector(".serch-input");



const validatsitename=()=>{
    const regex = /^[A-Z][a-zA-Z]{2,}$/;

    if (!regex.test(input[0].value)){
         input[0].classList.remove("is-valid");
        input[0].classList.add("is-invalid");
      dangerinput[0].textContent ="invalid name......";
        return false;
    }else{
        input[0].classList.remove("is-invalid");
          input[0].classList.add("is-valid"); 
           dangerinput[0].textContent ="";
          return true ;
    }
}

input[0].addEventListener("input" , validatsitename);

const validatsiteurl=()=>{
    const regex = /^[A-Z][a-zA-Z]{2,}$/;

    if (!regex.test(input[1].value)){
         input[1].classList.remove("is-valid");
        input[1].classList.add("is-invalid");
         dangerinput[1].textContent ="invalid URL......";

        return false;
    }else{
        input[1].classList.remove("is-invalid");
          input[1].classList.add("is-valid"); 
           dangerinput[1].textContent ="";
          return true ;
    }
}

input[1].addEventListener("input" , validatsiteurl);



const validatsiteemail=()=>{
    const regex = /^[A-Z][a-zA-Z]{2,}$/;

    if (!regex.test(input[2].value)){
         input[2].classList.remove("is-valid");
        input[2].classList.add("is-invalid");
        dangerinput[2].textContent ="invalid Email......";

        return false;
    }else{
        input[2].classList.remove("is-invalid");
          input[2].classList.add("is-valid"); 
          dangerinput[2].textContent ="";
          return true ;
    }
}

input[2].addEventListener("input" , validatsiteemail);
const validatsitepass=()=>{
    const regex = /^[A-Z][a-zA-Z]{2,}$/;

    if (!regex.test(input[3].value)){
         input[3].classList.remove("is-valid");
        input[3].classList.add("is-invalid");
        dangerinput[3].textContent ="invalid password......";

        return false;
    }else{
        input[3].classList.remove("is-invalid");
          input[3].classList.add("is-valid"); 
          dangerinput[3].textContent ="";
          return true ;
    }
}

input[3].addEventListener("input" , validatsitepass);



addbtn.addEventListener("click", (e)=>{
 e.preventDefault();

 let isvalid=true ;

 if(!validatsitename()){
    isvalid=false ;
 }

  if(!validatsiteemail()){
    isvalid=false ;
 }

  if(!validatsiteurl()){
    isvalid=false ;
 }

 if(!validatsitepass()){
    isvalid=false ;
 }
 const site ={
    sitename:input[0].value,
    siteurl:input[1].value,
    siteemail:input[2].value,
    sitepass:input[3].value,
 }
 console.log(site);
 sites.push(site);
 localStorage.setItem("sites",JSON.stringify(sites));
  addbtn1.reset();
displaysites();
});



const displaysits=()=>{
    const result =sites.map((site,index)=>{
        return `<tr>
         <td>${index}</td>
          <td>${site.sitename}</td>
           <td>${site.siteurl}</td>
          <td>${site.siteemail}</td>
           <td>${site.sitepass}</td>
           <td><button class='btn btn-outline-danger' onclick='removebookmark(${index})'>remove</button></td> 
        </tr>`
    }).join(' ');

    document.querySelector(".sites-data").innerHTML = result ;

}

displaysits();



const removebookmark=(index)=>{
 sites.splice(index,1);
 localStorage.setItem("sites",JSON.stringify(sites)) ;
 displaysits();
}


addbtn2.addEventListener("click",function(){
    localStorage.removeItem("sites");
    sites=[];
    displaysits();
});


serchinput.addEventListener("input",()=>{
const filterinput = serchinput.value.tolowercase() ;
console.log(filterinput);

const filteredsites=sites.filter((site)=>{
return site.sitename.tolowercase().includes(filterinput);
})

  const result =filteredsites.map((site,index)=>{
        return `<tr>
         <td>${index}</td>
          <td>${site.sitename}</td>
           <td>${site.siteurl}</td>
          <td>${site.siteemail}</td>
           <td>${site.sitepass}</td>
           <td><button class='btn btn-outline-danger' onclick='removebookmark(${index})'>remove</button></td> 
        </tr>`
    }).join(' ');

    document.querySelector(".sites-data").innerHTML = result ;
})