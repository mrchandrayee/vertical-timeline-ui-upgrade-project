const basicItems=[...document.querySelectorAll(".basic-item")];
const premiumItems=[...document.querySelectorAll(".premium-item")];
function selectTimelineItem(items,item){
 items.forEach(node=>node.classList.toggle("selected",node===item));
}
function activateWithKeyboard(items,item,event){
 if(event.key==="Enter"||event.key===" "){event.preventDefault();selectTimelineItem(items,item);}
}
basicItems.forEach(item=>{
 item.addEventListener("click",()=>selectTimelineItem(basicItems,item));
 item.addEventListener("keydown",event=>activateWithKeyboard(basicItems,item,event));
});
premiumItems.forEach(item=>{
 item.addEventListener("click",()=>selectTimelineItem(premiumItems,item));
 item.addEventListener("keydown",event=>activateWithKeyboard(premiumItems,item,event));
});
