const editor=document.getElementById("chapterContent");

const title=document.getElementById("chapterTitle");

const words=document.getElementById("words");

const reading=document.getElementById("readingTime");

function updateStats(){

let text=editor.innerText.trim();

let count=text==""?0:text.split(/\s+/).length;

words.innerHTML=count+" Words";

reading.innerHTML=Math.max(1,Math.ceil(count/200))+" min read";

}

editor.addEventListener("input",updateStats);

updateStats();


// AUTO SAVE

setInterval(()=>{

localStorage.setItem("draftTitle",title.value);

localStorage.setItem("draftContent",editor.innerHTML);

},5000);


// LOAD

title.value=localStorage.getItem("draftTitle")||"";

editor.innerHTML=localStorage.getItem("draftContent")||"";

updateStats();


// SAVE BUTTON

document.getElementById("saveBtn").onclick=()=>{

localStorage.setItem("draftTitle",title.value);

localStorage.setItem("draftContent",editor.innerHTML);

alert("Draft Saved");

}


// PREVIEW

document.getElementById("previewBtn").onclick=()=>{

let win=window.open();

win.document.write(`

<h1>${title.value}</h1>

<hr>

${editor.innerHTML}

`);

}


// PUBLISH

document.getElementById("publishBtn").onclick=()=>{

alert("Chapter Published Successfully");

}