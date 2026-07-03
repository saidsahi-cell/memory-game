

let emojis = [
'😀','😀',
'😎','😎',
'😂','😂',
'😍','😍',
'🥶','🥶',
'👻','👻',
'🐱','🐱',
'🍕','🍕',
'🌟' ,'🌟',
'✨','✨'
];
// هذه الدالة تخلط المصفوفة التي فوق
emojis.sort(()=>Math.random()- 0.5);



let game =document.getElementById("game");
for(let i = 0 ; i < emojis.length ; i++){
let dive = document.createElement('div');
let div1 = document.createElement('div');
div1.classList.add('said');
dive.appendChild(div1);
div1.dataset.emoji=emojis[i];
div1.innerHTML = emojis[i];
game.appendChild(dive);
div1.style.width='80px';
div1.style.height='80px';
div1.style.background='#333';
div1.style.color='white';
div1.style.display='flex';
div1.style.justifyContent='center';
div1.style.alignItems='center';
div1.style.fontSize='35px';
div1.style.cursor='pointer';
div1.style.border='none';
div1.style.borderRadius='20px';
}

let timer;
let isrestart= false;
function restart(){
    let cart = document.querySelectorAll('.said');
    let t =document.getElementById('restart');
    let time =document.getElementById('time');


    if(!isrestart){
        isrestart = true;
        cart.forEach(function(item){
            item.style.background = '#333';
            item.innerHTML = "?";
        });
        clearInterval(timer);
        let i =0 ; let j =0;
        timer=setInterval(function(){
            i++;
        if(i == 60){
            i = 0 ;
            j++;
        }
       time.innerHTML = String(j).padStart(2, '0') + ':' + String(i).padStart(2, '0');
    },1000);
    t.textContent = 'replay';
}else{
  isrestart =false;    
 clearInterval(timer);

 time.innerHTML = '00:00';

 emojis.sort(() => Math.random() - 0.5);

    cart.forEach(function(cart,i){
    cart.dataset.emoji = emojis[i];
    cart.innerHTML = emojis[i];
    cart1 = null;
    cart2 = null;

    cart.style.visibility = "visible";
    cart.style.background = "#333";
    cart.innerHTML = emojis[i];


   });
  t.textContent='start';

 r = 0;
  winner = 0;
  page.innerHTML ="";
 document.getElementById("moves").innerHTML = r;

 t.textContent = "restart";
}
}


let cart1 = null;
let cart2 = null;

let cards = document.querySelectorAll(".said");

cards.forEach(function(card){
    card.addEventListener("click", said);
   
});
let r = 0; let winner = 0;
function said(){
    if(!isrestart){return}

    if(cart1 == null){
     cart1 = this;
     this.innerHTML = this.dataset.emoji;
    }

    else if(cart2 == null && this != cart1 ){
        cart2 = this;
        this.innerHTML = this.dataset.emoji;
    }

    else{
        return;
    }
    
    
   if(cart1 && cart2){

        if(cart1.dataset.emoji === cart2.dataset.emoji){
         cart1.style.background = "green";
         cart2.style.background = "green";
        
           
          winner++;

            if(winner === emojis.length /2){

             clearInterval(timer);

             let page =document.getElementById('page');

             page.innerHTML = "🎉 You Win!";
             page.style.display = "block";
             page.style.textAlign = "center";
             page.style.color = 'white';
             page.style.fontSize ='100px';



             isrestart =false;    

            }
            

            setTimeout(function(){
             cart1.style.visibility = "hidden";
             cart2.style.visibility = "hidden";
             cart1.style.background = 'transparent';
             cart2.style.background = 'transparent';
             cart1 = null;
             cart2 = null;
            },1000);
      

        }else{

         cart1.style.background = "red";
         cart2.style.background = "red";

            setTimeout(function(){

             cart1.innerHTML = "?";
             cart2.innerHTML = "?";
 
             cart1.style.background = "#333";
             cart2.style.background = "#333";
 
             cart1 = null;
             cart2 = null;

            },1000);
        
         let y = document.getElementById('moves');
        
         r++;
         y.innerHTML = r;
        

        }

    }


}
