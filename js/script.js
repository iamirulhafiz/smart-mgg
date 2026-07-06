// ==========================
// SMART MGG
// ==========================

// Dropdown Tingkat
const tingkat = document.getElementById("tingkat");

for(let i = 1; i <= 6; i++){

    const option = document.createElement("option");

    option.value = i;
    option.text = "Tingkat " + i;

    tingkat.appendChild(option);

}

// Dropdown Pintu
const pintu = document.getElementById("pintu");

for(let i = 1; i <= 20; i++){

    const option = document.createElement("option");

    option.value = i;
    option.text = "Pintu " + i;

    pintu.appendChild(option);

}

const senaraiBlok = [

"CB","CBR1","CBR2","CF1","CF2","CF3","CF4",
"DE1","DE2","DE3",
"F1","F2","F3","F4",
"G1","G2","G3","G4","G5","G6","G7","G8","G9","G10",
"G11","G12","G13","G14","G15","G16","G17","G18","G19","G20"

];

const blokInput = document.getElementById("blok");

const blokList = document.getElementById("blok-list");

blokInput.addEventListener("input", function(){

    let keyword = this.value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g,"")
    .replace(/^([A-Z]+)0+([1-9])$/, "$1$2");

    blokList.innerHTML = "";

    if(keyword===""){

        blokList.style.display="none";
        return;

    }

    const jumpa = senaraiBlok.filter(blok=>blok.includes(keyword));

    jumpa.forEach(blok=>{

        const div = document.createElement("div");

        div.className="search-item";

        div.innerText=blok;

        div.onclick=function(){

    blokInput.value = blok;

    document.getElementById("selectedBlok").innerHTML =
    "✓ Blok dipilih : " + blok;

    blokList.style.display = "none";

}

        blokList.appendChild(div);

    });

    blokList.style.display = jumpa.length ? "block":"none";

});

document.addEventListener("click", function(e){

    if(!e.target.closest(".search-container")){

        blokList.style.display = "none";

    }

});

blokInput.addEventListener("focus", function(){

    if(blokList.innerHTML !== ""){

        blokList.style.display = "block";

    }

});

function dapatkanKodRumah(){

    const tingkat = document.getElementById("tingkat").value;

    const pintu = document.getElementById("pintu").value;

    if(tingkat && pintu){

        return "T" + tingkat + "P" + pintu;

    }

    return "";

}

document.getElementById("submitBtn").addEventListener("click", function(e){

    e.preventDefault();

    semakBorang();

});

function semakBorang(){

    const wajib = [

        "email",
        "noTentera",
        "nama",
        "pangkat",
        "telefon",
        "blok",
        "tingkat",
        "pintu",
        "kategori",
        "keterangan"

    ];

    let lulus = true;

    wajib.forEach(id=>{

        const field = document.getElementById(id);

        field.classList.remove("error");

        if(field.value.trim()===""){

            field.classList.add("error");

            lulus = false;

        }

    });

    if(!lulus){

        alert("Sila lengkapkan semua maklumat yang bertanda *");

        return;

    }

    alert("Semakan berjaya!");

}

const gambar = document.getElementById("gambar");
const preview = document.getElementById("preview");
const removeBtn = document.getElementById("removeImage");

gambar.addEventListener("change", function(){

    preview.innerHTML = "";

    const files = this.files;

    if(files.length === 0){

        removeBtn.style.display = "none";
        return;

    }

    Array.from(files).forEach(file=>{

        const reader = new FileReader();

        reader.onload = function(e){

            const img = document.createElement("img");

            img.src = e.target.result;

            preview.appendChild(img);

        }

        reader.readAsDataURL(file);

    });

    removeBtn.style.display = "inline-block";

});

removeBtn.addEventListener("click", function(){

    gambar.value = "";

    preview.innerHTML = "";

    removeBtn.style.display = "none";

});