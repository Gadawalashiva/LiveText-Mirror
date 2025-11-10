let livetext=document.getElementById("Livetexts");
let previewvalues=document.getElementById("previewvalue");
livetext.addEventListener("input",()=>{
    previewvalues.innerText=livetext.value;
});