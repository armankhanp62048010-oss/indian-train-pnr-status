

let btn=document.querySelector("#btn");
let inp=document.querySelector("#pnr");

let PNRs=document.querySelector("#PNR");
let Tname=document.querySelector("#Tname");
let Tno=document.querySelector("#Tno");
let BDate=document.querySelector("#BDate");
let amnt=document.querySelector("#amnt");
let quota=document.querySelector("#quota");

let JDate=document.querySelector("#JDate");
let ADate=document.querySelector("#ADate");
let Jclass=document.querySelector("#Jclass");
let SStation=document.querySelector("#SStation");
let DStation=document.querySelector("#DStation");
let dist=document.querySelector("#dist");
let Pass=document.querySelector("#Pass");



btn.addEventListener('click', function () {
let PNR=inp.value;
if (PNR.length<10){
alert(`PNR no. ${PNR.length} is  less than 10`);
}

else{

const data =PNR;

const xhr = new XMLHttpRequest();
xhr.withCredentials = true;

xhr.addEventListener('readystatechange', function () {
	if (this.readyState === this.DONE) {

		const Data = JSON.parse(xhr.responseText);
		if (Data.success==false){
			alert(Data.message);
		}

		else{

		PNRs.textContent=Data.data.pnrNumber;
		Tname.textContent=Data.data.trainName;
		Tno.textContent=Data.data.trainNumber;
		BDate.textContent=Data.data.bookingDate;
		amnt.textContent= Data.data.bookingFare;
		quota.textContent=Data.data.quota;

		JDate.textContent=Data.data.dateOfJourney;
		ADate.textContent=Data.data.arrivalDate;
		Jclass.textContent=Data.data.journeyClass;
		SStation.textContent=Data.data.sourceStation;
		DStation.textContent= Data.data.destinationStation;
		dist.textContent=Data.data.distance;

		let size = Data.data.passengerList.length;

for (let i = 0; i < size; i++) {

    let booking = document.createElement("div");
    let current = document.createElement("div");
    booking.textContent =Data.data.passengerList[i].bookingStatusDetails;
    current.textContent = Data.data.passengerList[i].currentStatusDetails;
    Pass.append(booking, current);
}

	let current = document.createElement("div");
	let booking = document.createElement("div");
	booking.textContent ="Chart Status";
   	current.textContent =Data.data.chartStatus;
    Pass.append(booking, current);


		document.getElementById("pass").style.display = "flex";
		document.getElementById("Train").style.display = "flex";
        document.getElementById("user").style.display = "flex";
		document.getElementById("passanger1").style.display = "flex";
        document.getElementById("passanger").style.display = "flex";
		inp.value=" ";
}
	}
});

xhr.open('GET', `https://irctc-indian-railway-pnr-status.p.rapidapi.com/getPNRStatus/${PNR}`);
xhr.setRequestHeader('x-rapidapi-key', 'a55698d57fmsh4c12700e32817b0p138c48jsnf387b1843e12');
xhr.setRequestHeader('x-rapidapi-host', 'irctc-indian-railway-pnr-status.p.rapidapi.com');
xhr.setRequestHeader('Content-Type', 'application/json');

xhr.send(data);


}})




