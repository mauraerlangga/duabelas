function tambahScorep1(){
    
	const p1display= document.getElementById("p1display");
		
    let angkaP1Terakhir= p1display.textContent;
    
    let totalScore= Number(angkaP1Terakhir) + 1;
    
    p1display.textContent = totalScore;
    if(totalScore == maximalScore){
        // maka kita score display menjad warna hijau
        p1display.style.color = "green";
        // score display teamb menjadi warna merah
        p2display.style.color = "red";
    }
}
let maximalScore = 3;

function tambahScorep2(){
    const p2display = document.getElementById("p2display");

    let angkaP2Terakhir = p2display.textContent 

    let totalScore =  Number(angkaP2Terakhir) + 1;

    p2display.textContent = totalScore;

    //ketika score sama dengan maximal scoree 
    if(totalScore == maximalScore){
        // maka kita score display menjad warna hijau
        p1display.style.color = "green";
        // score display teamb menjadi warna merah
        p2display.style.color = "red";
    }
}
function reset() {
    p1display.textContent = "0";
    p2display.textContent = "0";
    p1display.style.color = "black";
    p2display.style.color = "black";
}