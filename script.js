let books=JSON.parse(localStorage.getItem("books"))||[];

showBooks();

function addBook(){

let title=document.getElementById("title").value;
let author=document.getElementById("author").value;

if(title==""||author==""){
alert("Fill all fields");
return;
}

books.push({
title,
author,
borrowed:false
});

save();

document.getElementById("title").value="";
document.getElementById("author").value="";

showBooks();

}

function showBooks(){

let box=document.getElementById("books");

box.innerHTML="";

books.forEach((book,index)=>{

box.innerHTML+=`

<div class="book">

<h3>${book.title}</h3>

<p>Author: ${book.author}</p>

<p>Status: ${book.borrowed?"📕 Borrowed":"📗 Available"}</p>

<button class="borrow" onclick="toggleBook(${index})">

${book.borrowed?"Return":"Borrow"}

</button>

<button class="delete" onclick="deleteBook(${index})">

Delete

</button>

</div>

`;

});

}

function toggleBook(i){

books[i].borrowed=!books[i].borrowed;

save();

showBooks();

}

function deleteBook(i){

books.splice(i,1);

save();

showBooks();

}

function save(){

localStorage.setItem("books",JSON.stringify(books));

}