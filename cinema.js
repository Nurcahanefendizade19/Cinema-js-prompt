
let yerler = ["A1", "B2", "C3", "A2", "B1"];


let secim = prompt("Rezerv etmək istədiyiniz yeri yazin (Məsələn: A1):");


if (yerler.includes(secim)) {
    let sira = yerler.indexOf(secim);
    yerler.splice(sira, 1);
    console.log(secim + " rezerv olundu.");
} else {
    console.log("Belə bir yer yoxdur.");
}


console.log("Hazirda boş olan yerlər:");
for (let i = 0; i < yerler.length; i++) {
    console.log(yerler[i]);
}


let elaveYer = prompt("Siyahiya əlavə etmək üçün yeni yer adi yazin:");










if (!yerler.includes(elaveYer)) {
    yerler.push(elaveYer);
} else {
    console.log(elaveYer + " artiq siyahida mövcuddur!");
}


yerler.sort();


console.log("Yerlərin son vəziyyəti:");
for (let i = 0; i < yerler.length; i++) {
    console.log(yerler[i]);
}





