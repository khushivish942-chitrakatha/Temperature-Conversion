const temp = document.getElementById("temp");
const cf = document.getElementById("cf");
const fc = document.getElementById("fc");
const ck = document.getElementById("ck");
const kc = document.getElementById("kc");
const fk = document.getElementById("fk");
const kf = document.getElementById("kf");
const convert = document.getElementById("convert");
const showResult = document.getElementById("showResult");

convert.onclick = function(){
    showResult.style.color="green";
    let ogtemp = Number(temp.value);
    if(isNaN(ogtemp) || ogtemp==""){
        showResult.style.color="red";
        showResult.textContent = `Please enter a valid number`;
        return;
    }
    let result;
    if(cf.checked){
        result = (9*ogtemp + 160)/5;
        showResult.textContent = `${ogtemp}°C = ${result.toFixed(2)}°F`;
    }
    else if(fc.checked){
        result = (5*ogtemp - 160)/9;
        showResult.textContent = `${ogtemp}°F = ${result.toFixed(2)}°C`;
    }
    else if(ck.checked){
        result = ogtemp+273.15;
        showResult.textContent = `${ogtemp}°C = ${result.toFixed(2)}°K`;
    }
    else if(kc.checked){
        result = ogtemp-273.15;
        showResult.textContent = `${ogtemp}°K = ${result.toFixed(2)}°C`;
    }
    else if(fk.checked){
        result = (5*ogtemp + 2297)/9;
        showResult.textContent = `${ogtemp}°F = ${result.toFixed(2)}°K`;
    }
    else if(kf.checked){
        result = (9*ogtemp -2297)/5;
        showResult.textContent = `${ogtemp}°K = ${result.toFixed(2)}°F`;
    }
    else{
        showResult.style.color="red";
        showResult.textContent = `Plese select a conversion type!`;
    }

}