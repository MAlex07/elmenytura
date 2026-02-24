import './style.css'
import type { Ticket } from './Ticket'


const getFetchTickets = async function (): Promise<Ticket[]> {
  try{
    const resp = await fetch("./tickets.json");
    const data = await resp.json() as Ticket[];
    return data;
  }catch (err: any){
    throw new Error(err);
  };

};

const init = async function () {

  const arr: Ticket[]=await getFetchTickets();
  console.log(arr);
  fillFormOptions(arr);

  const getFormValues = function (e: any, arr: Ticket[]){
    e.preventDefault();
    const nev = document.getElementById("name") as HTMLFormElement;
    const tourName: string= nev.value;
    const type = document.getElementById("tipus") as HTMLFormElement;
    const tourType: string= type.value;
    const darabSzam = document.getElementById("db") as HTMLFormElement;
    const tourDB: string= darabSzam.value;
    console.log(arr);

    const tour: Ticket = arr[Number(tourType)];
    if(tour.max < Number(tourDB) || Number(tourDB) < 1){
      throw new Error(`Nem megfelelő számú jegyet szeretnél vásárolni! Ennyit szeretnél venni: ${tourDB} és ennyi a az elérhető jegyek száma: ${tour.max}`);
    }else if (tourName?.trim() == `` || tourName == null || tourName == undefined){
      throw new Error(`Nem megfelően adtad meg a nevet: ${tourName}`)
    }else{
      appendTourToTable(tourName, tour.name, Number(tourDB), tour.price);
    }
  };
  document.getElementById("tourForm")?.addEventListener(`submit`, (e) => getFormValues(e, arr));

};

const fillFormOptions = function (arr: Ticket[]){

  const options: string[] = [];
  arr.forEach((element: Ticket)=>{
    options.push(element.name);
  });
  console.log(options);

  for(let i = 0; i<options.length; i++){
    const option = options[i];
    const optionElement = document.createElement("option")
    optionElement.textContent = option;
    optionElement.value = `${i}`;
    console.log(optionElement)
    const select = document.getElementById("tipus");
    select?.appendChild(optionElement);
  }

};

const appendTourToTable = function (name: string, type: string, piece: number, price: number) {
  const tableBody = document.getElementById(`tableBody`);
  const tr = document.createElement(`tr`);
  tableBody?.appendChild(tr);
  const tdName = document.createElement(`td`);
  const tdType = document.createElement(`td`);
  const tdPrice = document.createElement(`td`);
  tdName.textContent = name;
  tdType.textContent = `${type} (${piece})`;
  tdPrice.textContent = `${price * piece}`;
  tr.appendChild(tdName);
  tr.appendChild(tdType);
  tr.appendChild(tdPrice);

  const totalPriceElement = document.getElementById(`totalPrice`) as HTMLElement;
  const totalPrice: string | undefined = totalPriceElement?.textContent;
  let tprice: number = 0;
  if (totalPrice?.trim() != `` || totalPrice != null || totalPrice != undefined) {
    tprice == Number(totalPrice);
  };
  tprice += (piece * price) + Number(totalPrice);
  totalPriceElement.textContent = `${tprice}`;
};



document.addEventListener("DOMContentLoaded", init);