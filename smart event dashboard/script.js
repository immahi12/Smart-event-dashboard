let details_container={}
const ClearAll_Events=document.querySelector(".clear_all_events");
const AddSample_Events=document.querySelector(".add_sample_events");


function AddEvent(event)
{
    event.preventDefault()

    details_container.input_value=event.target.title.value;
    details_container.Date=event.target.date.value;
    details_container.Category=event.target.category.value;
    details_container.Description=event.target.textarea.value;


    let appended_div=document.querySelector(".appended_div")
    let Card=document.createElement("div");
    Card.className="events_card";
    Card.innerHTML=`                <div class="delete_event">
                                    <button>x</button>
                                    </div>
                                    <h1>${details_container.input_value}</h1>
                                    <p>${details_container.Date}</p>
                                    <p>${details_container.Category}</p>
                                    <p>${details_container.Description}</p>`
    appended_div.append(Card)


    function ClearAllEvents()
    {
        ClearAll_Events.addEventListener("click",() =>{
        Card.style.display="none" 
        })
    }
    ClearAllEvents()

     Card.querySelector(".delete_event").addEventListener("click",()=>
            {
                Card.style.display="none"
            })
}  

 function AddSampleEvents()
    {
        AddSample_Events.addEventListener("click",()=>
        {

            let appended_div=document.querySelector(".appended_div")
            let Card=document.createElement("div");
            Card.className="events_card";
            Card.innerHTML=`
                                    <h1>this is a sample title</h1>
                                    <p>2025-10-9</p>
                                    <p>conference</p>
                                    <p>this is a sample description</p>`
            appended_div.append(Card)

            ClearAll_Events.addEventListener("click",() =>{
            Card.style.display="none" 
            })
        })
    }
AddSampleEvents()