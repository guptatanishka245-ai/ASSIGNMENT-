const eventform=document.getElementById
("eventform");
const eventtitle=document.getElementById
("eventtitle");
const eventdate=document.getElementById
("eventdate");
const eventcategory=document.getElementById
("eventcategory");
const eventdescription=document.getElementById
("eventdescription");
const clearAllbtn=document.getElementById
("clearallbtn");
const addsamplebtn=document.getElementById
("addsamplebtn");
const eventContainer=document.getElementById
("eventcontainer");
const democontent=document.getElementById
("democontent");


const sampleEvents =
[
  {
    title: "webdev",
    date: "4-5-2026",
    category:"workshop",
    description:"this is an event"
  },
  {
    title: "webdev2",
    date: "4-6-2026",
    category:"conference",
    description:"this is a conference"
  }
]


function createEventCard(eventData){
   const card=document.createElement("div");

   card.innerHTML=`
   <button class="delete-btn">X</button>
   <h3>${eventData.title}</h3>
   <div>${eventData.date}</div>
   <span>${eventData.category}</span>
   <p>${eventData.description}</p>
   `;

   return card;
}
function addEvent(eventdata){
    const emptystate = document.querySelector(".emptystate");
    emptystate.remove();

    eventContainer.appendChild(createEventCard(eventData));

}
eventform.addEventListener("submit",(Event) => {
    Event.preventDefault();
    const eventData={
        title: eventtitle.value,
        date: eventdate.value,
        category: eventcategory.value,
        description: eventdescription.value,

    }
     
    addEvent(eventData);

})
clearAllbtn.addEventListener("click",()=>{
     eventContainer.innerHTML= `
     <div class ="empty-state"> No events yet.Add
     your first event!<div>`
})

addsamplebtn.addEventListener("click",()=>{
  sampleEvents.forEach(addEvent);
})
eventContainer.addEventListener("click", (Event)=>{
const card= Event.target.closest();//eventcard
console.log(card,"inside line 73");
if(Event.target.classlist.contains("delete-btn")){
  card.remove
}
if(!eventContainer.querySelector(".event-card")){
  eventContainer.innerHTML=`<div
  class="empty-state">no events yet . Add your first!</div>`
}
})
