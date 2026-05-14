let btn=document.querySelector("button");
let ul=document.querySelector("ul");
let inp=document.querySelector("input");

btn.addEventListener("click",function(){
    let item=document.createElement("li");//list item creation
    item.innerText=inp.value;//adding inner text to list item
    ul.appendChild(item);//adding item as child of ul

    let delBtn=document.createElement("button");//creating the delete button
    delBtn.innerText="delete";
    delBtn.classList.add("delete");//adding class to del btn

    item.appendChild(delBtn);//adding the del btn as child of list item
    console.log(inp.value);
    inp.value("");
});

//deleting the list item
let deBtns=document.querySelectorAll("delete");
for(delBtn of delBtns)
{
    delBtn.addEventListener("click", function(){
        let par=this.parentElement;
        par.remove();
        console.log(par);
    });
}