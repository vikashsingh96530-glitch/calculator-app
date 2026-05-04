 let inp = document.querySelector('input')
        let btncontainer  = document.querySelector('#btn-container')
        let arr = ['AC','DLT','/','*','7','8','9','-','4','5','6','+','1','2','3','%','00','0','.','=']


        function calc(event){

            if(arr.includes(event.target.innerText))
        {
            if(event.target.innerText=="AC"){
                inp.value = "";
                return;
            }
            if(event.target.innerText == '='){
                inp.value = eval(inp.value)
                return;
            }
            if(event.target.innertext == 'DLT'){

                inp.value = inp.value.slice(0,inp.value.length-1)
                return;
            }
        

            inp.value = inp.value + event.target.innerText;

        }


        
        }

        btncontainer.addEventListener('click',calc)