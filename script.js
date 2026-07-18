let booksContainer =
document.getElementById("books");


let search =
document.getElementById("search");


let books=[];



fetch("books.json")

.then(res=>res.json())

.then(data=>{

books=data;

displayBooks(books);

});





function displayBooks(list){


booksContainer.innerHTML="";


list.forEach((book,index)=>{


booksContainer.innerHTML+=`

<div class="book">


<img src="${book.image}">


<h2>
${book.title}
</h2>


<p>
✍ ${book.author}
</p>


<p>
${book.category}
</p>


<button onclick="readBook('${book.link}')">

📖 قراءة

</button>


<button onclick="favorite(${index})">

⭐

</button>


</div>

`;

});


}





function readBook(link){

window.open(link,"_blank");

}




search.oninput=function(){


let value=this.value.toLowerCase();


let result=books.filter(book=>

book.title.toLowerCase()
.includes(value)

);


displayBooks(result);

}





function filterBooks(category){


if(category=="الكل"){

displayBooks(books);

return;

}


let result=
books.filter(book=>

book.category==category

);


displayBooks(result);

}




function favorite(index){


let fav=
JSON.parse(
localStorage.getItem("fav")
)||[];


fav.push(books[index]);


localStorage.setItem(
"fav",
JSON.stringify(fav)
);


alert("تمت الإضافة ⭐");

}




function showFavorites(){


let fav=
JSON.parse(
localStorage.getItem("fav")
)||[];


displayBooks(fav);


}




function toggleDark(){

document.body.classList.toggle("dark");

}